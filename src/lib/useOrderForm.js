import { useState } from 'react'
import { PACKS, formatPrice } from '../data/packs.js'
import { WILAYAS } from '../data/wilayas.js'
import { MODES, deliveryQuote } from '../data/delivery.js'
import { formatPhone, isAlgerianMobile, normalizePhone, sendOrder } from './order.js'
import { trackPurchase } from './pixel.js'

const EMPTY = { pack: '', nom: '', telephone: '', wilaya: '', commune: '', mode: 'domicile', adresse: '' }

const BY_PHONE = 'يُؤكَّد عبر الهاتف'

const CHECKS = {
  pack: (v) => (v ? '' : 'اختر التشكيلة أولًا.'),
  nom: (v) => (v.trim().length >= 3 ? '' : 'أدخل الاسم واللقب.'),
  telephone: (v) => (isAlgerianMobile(normalizePhone(v)) ? '' : 'يجب أن يبدأ الرقم بـ 05 أو 06 أو 07 وأن يتكوّن من 10 أرقام.'),
  wilaya: (v) => (v ? '' : 'اختر الولاية.'),
  commune: (v) => (v ? '' : 'اختر البلدية.'),
}

export const FIELD_ORDER = ['pack', 'nom', 'telephone', 'wilaya', 'commune']

export function useOrderForm() {
  const [values, setValues] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState({ state: 'idle' }) // idle | sending | sent | failed
  const [sentOrder, setSentOrder] = useState(null)

  const pack = PACKS.find((p) => p.id === values.pack) || null
  const { fee } = deliveryQuote(values.wilaya, values.mode)
  const total = pack ? pack.price + (fee ?? 0) : null

  function update(name, value) {
    setValues((v) => {
      const next = { ...v, [name]: value }
      if (name === 'wilaya') {
        next.commune = ''
        if (!deliveryQuote(value, v.mode).available) next.mode = 'domicile'
      }
      return next
    })
    // an error clears as soon as the field becomes valid, never appears while typing
    setErrors((e) => (e[name] && !CHECKS[name]?.(value) ? { ...e, [name]: '' } : e))
    if (status.state === 'failed') setStatus({ state: 'idle' })
  }

  function blur(name) {
    if (!CHECKS[name] || !values[name]) return
    const message = CHECKS[name](values[name])
    setErrors((e) => ({ ...e, [name]: message }))
    // a valid number is rewritten in Latin digits, grouped like it is read aloud
    if (name === 'telephone' && !message) setValues((v) => ({ ...v, telephone: formatPhone(normalizePhone(v.telephone)) }))
  }

  function validate() {
    const next = {}
    for (const k of FIELD_ORDER) next[k] = CHECKS[k](values[k])
    setErrors(next)
    return FIELD_ORDER.find((k) => next[k]) || null
  }

  async function submit() {
    if (status.state === 'sending') return { firstError: null }
    const firstError = validate()
    if (firstError) return { firstError }

    const wilaya = WILAYAS.find((w) => w.code === values.wilaya)
    const telephone = normalizePhone(values.telephone)
    const order = {
      date: new Date().toLocaleString('fr-FR', { timeZone: 'Africa/Algiers', dateStyle: 'short', timeStyle: 'short' }),
      pack: pack.name,
      prix: formatPrice(pack.price),
      nom: values.nom.trim(),
      telephone,
      wilaya: wilaya ? wilaya.label : values.wilaya,
      commune: values.commune,
      livraison: MODES.find((m) => m.id === values.mode).full,
      prix_livraison: fee === null ? BY_PHONE : formatPrice(fee),
      total: fee === null ? `${formatPrice(pack.price)} + التوصيل` : formatPrice(total),
      adresse: values.mode === 'domicile' ? values.adresse.trim() : '',
      page: window.location.href,
    }

    setStatus({ state: 'sending' })
    const result = await sendOrder(order)
    if (result.ok) {
      // WhatsApp opens from a button in the confirmation (a direct tap), never as a pop-up after the request
      setSentOrder({ ...order, whatsappUrl: result.whatsappUrl, whatsappOnly: !!result.whatsappOnly })
      setStatus({ state: 'sent' })
      // on WhatsApp the customer still has to press send, so nothing is counted yet
      if (!result.whatsappOnly) trackPurchase(pack)
    } else {
      setStatus({ state: 'failed', reason: result.reason, whatsappUrl: result.whatsappUrl })
    }
    return { firstError: null }
  }

  // the contact details stay filled; a new order starts with no pack picked
  function reset(keepPack = false) {
    setValues((v) => ({ ...v, pack: keepPack ? v.pack : EMPTY.pack }))
    setErrors({})
    setSentOrder(null)
    setStatus({ state: 'idle' })
  }

  return { values, errors, status, pack, fee, total, sentOrder, update, blur, submit, reset }
}
