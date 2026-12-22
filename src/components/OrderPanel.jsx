import { forwardRef, useEffect, useRef } from 'react'
import { PACKS, formatPrice } from '../data/packs.js'
import { WILAYAS } from '../data/wilayas.js'
import { COMMUNES } from '../data/communes.js'
import { MODES, deliveryQuote } from '../data/delivery.js'
import { formatPhone } from '../lib/order.js'
import { Alert, Check, Spinner, Truck } from './icons.jsx'

const INSTAGRAM = 'https://www.instagram.com/magigoutalgerie/'

function FieldError({ id, message }) {
  if (!message) return null
  return (
    <p className="field__error" id={id}>
      <Alert className="icon" />
      {message}
    </p>
  )
}

function Field({ name, label, hint, error, children }) {
  return (
    <div className={`field${error ? ' has-error' : ''}`}>
      <label className="field__label" htmlFor={`f-${name}`}>
        {label}
        {hint && <span className="field__hint">{hint}</span>}
      </label>
      {children}
      <FieldError id={`e-${name}`} message={error} />
    </div>
  )
}

function Option({ id, name, value, checked, disabled, title, price, onChoose }) {
  return (
    <label className={`option${checked ? ' is-on' : ''}${disabled ? ' is-off' : ''}`}>
      <input
        className="sr-only"
        type="radio"
        name={name}
        id={id}
        value={value}
        checked={checked}
        disabled={disabled}
        onChange={onChoose}
      />
      <span className="radio-seal" aria-hidden="true">{checked && <Check />}</span>
      <span className="option__text">
        <span className="option__name">{title}</span>
        <span className="option__price">{price}</span>
      </span>
    </label>
  )
}

function deliveryPrice(wilaya, mode) {
  if (!wilaya) return 'حسب الولاية'
  const { available, fee } = deliveryQuote(wilaya, mode)
  if (!available) return 'غير متوفر'
  return fee === null ? 'يُؤكَّد عبر الهاتف' : formatPrice(fee)
}

function Sent({ order, onStartOver }) {
  const titleRef = useRef(null)
  useEffect(() => {
    const title = titleRef.current
    if (!title) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    title.closest('.order')?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
    title.focus({ preventScroll: true })
  }, [])

  if (order.whatsappOnly) {
    return (
      <div className="sent" role="status">
        <h2 className="sent__title" tabIndex={-1} ref={titleRef}>
          بقيت خطوة واحدة
        </h2>
        <p>اضغط على الزر وأرسل الرسالة عبر واتساب ليصلنا طلبك.</p>
        <a className="button button--green" href={order.whatsappUrl} target="_blank" rel="noopener">
          أرسل الطلب عبر واتساب
        </a>
        <Recap order={order} />
        <button type="button" className="link-button" onClick={() => onStartOver(true)}>
          تعديل الطلب
        </button>
      </div>
    )
  }
  return (
    <div className="sent" role="status">
      <span className="sent__stamp" aria-hidden="true">
        <Check />
      </span>
      <h2 className="sent__title" tabIndex={-1} ref={titleRef}>
        شكرًا لك، وصلنا طلبك
      </h2>
      <p>
        سنتصل بك على الرقم <bdi className="phone">{formatPhone(order.telephone)}</bdi> لتأكيد الطلب. الدفع عند الاستلام.
      </p>
      <Recap order={order} />
      {order.whatsappUrl && (
        <a className="button button--ghost" href={order.whatsappUrl} target="_blank" rel="noopener">
          أرسل نسخة عبر واتساب
        </a>
      )}
      <button type="button" className="link-button" onClick={() => onStartOver(false)}>
        طلب آخر
      </button>
    </div>
  )
}

function Recap({ order }) {
  return (
    <dl className="recap">
      <div>
        <dt>التشكيلة</dt>
        <dd>
          {order.pack} · {order.prix}
        </dd>
      </div>
      <div>
        <dt>الاسم</dt>
        <dd>{order.nom}</dd>
      </div>
      <div>
        <dt>الولاية</dt>
        <dd>{order.wilaya}</dd>
      </div>
      <div>
        <dt>البلدية</dt>
        <dd>{order.commune}</dd>
      </div>
      {order.adresse && (
        <div>
          <dt>العنوان</dt>
          <dd>{order.adresse}</dd>
        </div>
      )}
      <div>
        <dt>{order.livraison}</dt>
        <dd>{order.prix_livraison}</dd>
      </div>
      <div className="is-total">
        <dt>المجموع</dt>
        <dd>{order.total}</dd>
      </div>
    </dl>
  )
}

const OrderPanel = forwardRef(function OrderPanel({ form, onSubmit, onStartOver }, ref) {
  const { values, errors, status, pack, fee, total, sentOrder, update, blur } = form
  const sending = status.state === 'sending'
  const described = (name) => (errors[name] ? `e-${name}` : undefined)

  return (
    <section className="order" id="commande" aria-labelledby="order-title" ref={ref}>
      <h2 className="order__head" id="order-title">
        {status.state === 'sent' ? 'تم إرسال الطلب' : 'أكمل طلبك'}
      </h2>

      {status.state === 'sent' && sentOrder ? (
        <Sent order={sentOrder} onStartOver={onStartOver} />
      ) : (
        <form className="order__form" noValidate onSubmit={onSubmit}>
          <fieldset className={`choice${errors.pack ? ' has-error' : ''}`} aria-describedby={described('pack')}>
            <legend className="field__label">التشكيلة</legend>
            <div className="choice__options">
              {PACKS.map((p, i) => (
                <Option
                  key={p.id}
                  id={i === 0 ? 'f-pack' : undefined}
                  name="pack"
                  value={p.id}
                  checked={values.pack === p.id}
                  title={p.name}
                  price={formatPrice(p.price)}
                  onChoose={() => update('pack', p.id)}
                />
              ))}
            </div>
            <FieldError id="e-pack" message={errors.pack} />
          </fieldset>

          <Field name="nom" label="الاسم واللقب" error={errors.nom}>
            <input
              id="f-nom"
              name="nom"
              type="text"
              autoComplete="name"
              enterKeyHint="next"
              placeholder="الاسم الكامل"
              value={values.nom}
              onChange={(e) => update('nom', e.target.value)}
              onBlur={() => blur('nom')}
              aria-invalid={!!errors.nom}
              aria-describedby={described('nom')}
            />
          </Field>

          <Field name="telephone" label="رقم الهاتف" error={errors.telephone}>
            <input
              id="f-telephone"
              name="telephone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              enterKeyHint="next"
              dir="ltr"
              placeholder="05 / 06 / 07 ..."
              value={values.telephone}
              onChange={(e) => update('telephone', e.target.value)}
              onBlur={() => blur('telephone')}
              aria-invalid={!!errors.telephone}
              aria-describedby={described('telephone')}
            />
          </Field>

          <Field name="wilaya" label="الولاية" error={errors.wilaya}>
            <select
              id="f-wilaya"
              name="wilaya"
              autoComplete="address-level1"
              value={values.wilaya}
              onChange={(e) => update('wilaya', e.target.value)}
              aria-invalid={!!errors.wilaya}
              aria-describedby={described('wilaya')}
            >
              <option value="">اختر الولاية</option>
              {WILAYAS.map((w) => (
                <option key={w.code} value={w.code}>
                  {w.label}
                </option>
              ))}
            </select>
          </Field>

          <Field name="commune" label="البلدية" error={errors.commune}>
            <select
              id="f-commune"
              name="commune"
              autoComplete="address-level2"
              disabled={!values.wilaya}
              value={values.commune}
              onChange={(e) => update('commune', e.target.value)}
              aria-invalid={!!errors.commune}
              aria-describedby={described('commune')}
            >
              <option value="">{values.wilaya ? 'اختر البلدية' : 'اختر الولاية أولًا'}</option>
              {(COMMUNES[values.wilaya] || []).map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </Field>

          <fieldset className="choice">
            <legend className="field__label">طريقة التوصيل</legend>
            <div className="choice__options">
              {MODES.map((m) => (
                <Option
                  key={m.id}
                  name="mode"
                  value={m.id}
                  checked={values.mode === m.id}
                  disabled={!deliveryQuote(values.wilaya, m.id).available}
                  title={m.name}
                  price={deliveryPrice(values.wilaya, m.id)}
                  onChoose={() => update('mode', m.id)}
                />
              ))}
            </div>
          </fieldset>

          {values.mode === 'domicile' && (
            <Field name="adresse" label="العنوان" hint="(اختياري)">
              <textarea
                id="f-adresse"
                name="adresse"
                rows={2}
                autoComplete="street-address"
                placeholder="الحي، الشارع، رقم المنزل"
                value={values.adresse}
                onChange={(e) => update('adresse', e.target.value)}
              />
            </Field>
          )}

          <dl className="summary">
            <div>
              <dt>التشكيلة</dt>
              <dd>{pack ? `${pack.name} · ${formatPrice(pack.price)}` : 'لم تُختر بعد'}</dd>
            </div>
            <div>
              <dt>التوصيل</dt>
              <dd>{deliveryPrice(values.wilaya, values.mode)}</dd>
            </div>
            {pack && (
              <div className="is-total">
                <dt>المجموع</dt>
                <dd>{fee === null ? `${formatPrice(pack.price)} + التوصيل` : formatPrice(total)}</dd>
              </div>
            )}
          </dl>

          {status.state === 'failed' && (
            <div className="alert" role="alert">
              <Alert className="icon" />
              {status.reason === 'unconfigured' ? (
                <p>
                  لم يُرسل الطلب: استقبال الطلبات غير مفعّل بعد في هذه الصفحة. راسلنا على إنستغرام{' '}
                  <a href={INSTAGRAM} target="_blank" rel="noopener" dir="ltr">
                    @magigoutalgerie
                  </a>
                  .
                </p>
              ) : (
                <p>
                  تعذّر إرسال الطلب. تحقّق من اتصالك بالإنترنت ثم اضغط «اطلب الآن» مرة أخرى.
                  {status.whatsappUrl && (
                    <>
                      {' '}
                      <a href={status.whatsappUrl} target="_blank" rel="noopener">
                        أو أرسله عبر واتساب
                      </a>
                      .
                    </>
                  )}
                </p>
              )}
            </div>
          )}

          <button className="button button--order" type="submit" disabled={sending} aria-busy={sending}>
            {sending ? (
              <>
                <Spinner className="icon spin" />
                جارٍ الإرسال…
              </>
            ) : (
              <>
                اطلب الآن
                {pack && <span className="button__price">{formatPrice(total)}</span>}
              </>
            )}
          </button>

          <p className="cod">
            <Truck className="icon" />
            لا تدفع شيئًا الآن، الدفع عند الاستلام.
          </p>
        </form>
      )}
    </section>
  )
})

export default OrderPanel
