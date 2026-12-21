import { useState } from 'react'
import { PACKS, formatPrice } from '../data/packs.js'
import { WILAYAS } from '../data/wilayas.js'
import { formatPhone, isAlgerianMobile, normalizePhone, sendOrder } from './order.js'

const EMPTY = { pack: '', nom: '', telephone: '', wilaya: '', adresse: '' }

const CHECKS = {
  pack: (v) => (v ? '' : 'اختار التشكيلة قبل ما تكمّل.'),
  nom: (v) => (v.trim().length >= 3 ? '' : 'اكتب الاسم واللقب.'),
  telephone: (v) => (isAlgerianMobile(normalizePhone(v)) ? '' : 'الرقم لازم يبدا بـ 05 ولا 06 ولا 07 وفيه 10 أرقام.'),
  wilaya: (v) => (v ? '' : 'اختار الولاية.'),
  adresse: (v) => (v.trim().length >= 3 ? '' : 'اكتب البلدية والعنوان باش يوصلك الطلب.'),
}

export const FIELD_ORDER = ['pack', 'nom', 'telephone', 'wilaya', 'adresse']

export function useOrderForm() {
  const [values, setValues] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState({ state: 'idle' }) // idle | sending | sent | failed
  const [sentOrder, setSentOrder] = useState(null)

  const pack = PACKS.find((p) => p.id === values.pack) || null

  function update(name, value) {
    setValues((v) => ({ ...v, [name]: value }))
    // an error clears as soon as the field becomes valid, never appears while typing
    setErrors((e) => (e[name] && !CHECKS[name](value) ? { ...e, [name]: '' } : e))
    if (status.state === 'failed') setStatus({ state: 'idle' })
  }

  function blur(name) {
    if (name === 'pack' || !values[name]) return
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
      adresse: values.adresse.trim(),
      page: window.location.href,
    }

    setStatus({ state: 'sending' })
    const result = await sendOrder(order)
    if (result.ok) {
      // WhatsApp opens from a button in the confirmation (a direct tap), never as a pop-up after the request
      setSentOrder({ ...order, whatsappUrl: result.whatsappUrl, whatsappOnly: !!result.whatsappOnly })
      setStatus({ state: 'sent' })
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

  return { values, errors, status, pack, sentOrder, update, blur, submit, reset }
}
