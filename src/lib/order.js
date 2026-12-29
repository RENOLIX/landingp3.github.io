// Envoi des commandes : hébergement cPanel, Google Sheets, Web3Forms et/ou WhatsApp selon public/config.js.

const EASTERN_DIGITS = /[\u0660-\u0669\u06F0-\u06F9]/g

export function toLatinDigits(value) {
  return value.replace(EASTERN_DIGITS, (d) => String(d.charCodeAt(0) & 0xf))
}

// 0550 12 34 56, +213 550…, 00213 550…, ٠٥٥٠… -> 0550123456
export function normalizePhone(raw) {
  let v = toLatinDigits(raw).replace(/[^\d+]/g, '')
  if (v.startsWith('+213')) v = '0' + v.slice(4)
  else if (v.startsWith('00213')) v = '0' + v.slice(5)
  else if (v.startsWith('213') && v.length === 12) v = '0' + v.slice(3)
  v = v.replace(/\D/g, '')
  if (/^[567]\d{8}$/.test(v)) v = '0' + v
  return v
}

export const isAlgerianMobile = (phone) => /^0[567]\d{8}$/.test(phone)

// 0550123456 -> 0550 12 34 56
export const formatPhone = (p) => (p.length === 10 ? `${p.slice(0, 4)} ${p.slice(4, 6)} ${p.slice(6, 8)} ${p.slice(8)}` : p)

export function receptionChannels(cfg = window.MAGIGOUT_CONFIG || {}) {
  return {
    endpoint: String(cfg.orderEndpoint || '').trim(),
    sheet: String(cfg.googleSheetUrl || '').trim(),
    web3forms: String(cfg.web3formsAccessKey || '').trim(),
    whatsapp: String(cfg.whatsappNumber || '').replace(/\D/g, ''),
  }
}

export function orderMessage(order) {
  return [
    'طلب جديد - ماجيقو',
    `التشكيلة: ${order.pack} (${order.prix})`,
    `الاسم: ${order.nom}`,
    `الهاتف: ${order.telephone}`,
    `الولاية: ${order.wilaya}`,
    `البلدية: ${order.commune}`,
    `التوصيل: ${order.livraison} (${order.prix_livraison})`,
    order.adresse && `العنوان: ${order.adresse}`,
    `المجموع: ${order.total}`,
  ].filter(Boolean).join('\n')
}

const whatsappLink = (number, order) => `https://wa.me/${number}?text=${encodeURIComponent(orderMessage(order))}`

async function fetchWithTimeout(url, options, ms = 15000) {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), ms)
  try {
    return await fetch(url, { ...options, signal: controller.signal })
  } finally {
    clearTimeout(timer)
  }
}

async function postEndpoint(url, order) {
  const res = await fetchWithTimeout(url, { method: 'POST', body: new URLSearchParams(order) })
  const data = await res.json().catch(() => ({}))
  return res.ok && data.ok === true
}

async function postSheet(url, order) {
  // Apps Script ne renvoie pas d'en-têtes CORS : réponse opaque, on sait seulement que la requête est arrivée chez Google.
  await fetchWithTimeout(url, { method: 'POST', mode: 'no-cors', body: new URLSearchParams(order) })
  return true
}

async function postWeb3Forms(accessKey, order) {
  const res = await fetchWithTimeout('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      access_key: accessKey,
      subject: `Nouvelle commande Magigoût - ${order.pack} - ${order.total}`,
      from_name: 'Landing Magigoût',
      ...order,
    }),
  })
  const data = await res.json().catch(() => ({}))
  return res.ok && data.success !== false
}

// -> { ok: true, whatsappUrl? } | { ok: false, reason: 'unconfigured' | 'network' }
export async function sendOrder(order) {
  const ch = receptionChannels()
  const jobs = []
  if (ch.endpoint) jobs.push(postEndpoint(ch.endpoint, order))
  if (ch.sheet) jobs.push(postSheet(ch.sheet, order))
  if (ch.web3forms) jobs.push(postWeb3Forms(ch.web3forms, order))
  const whatsappUrl = ch.whatsapp ? whatsappLink(ch.whatsapp, order) : null

  if (!jobs.length) return whatsappUrl ? { ok: true, whatsappOnly: true, whatsappUrl } : { ok: false, reason: 'unconfigured' }

  const results = await Promise.allSettled(jobs)
  const ok = results.some((r) => r.status === 'fulfilled' && r.value === true)
  return ok ? { ok: true, whatsappUrl } : { ok: false, reason: 'network', whatsappUrl }
}
