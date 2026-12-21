import { forwardRef, useEffect, useRef } from 'react'
import { PACKS, formatPrice } from '../data/packs.js'
import { WILAYAS } from '../data/wilayas.js'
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
          بقات خطوة وحدة
        </h2>
        <p>اضغط على الزر وابعث الرسالة في واتساب، باش يوصلنا طلبك.</p>
        <a className="button button--green" href={order.whatsappUrl} target="_blank" rel="noopener">
          ابعث الطلب في واتساب
        </a>
        <Recap order={order} />
        <button type="button" className="link-button" onClick={() => onStartOver(true)}>
          بدّل الطلب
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
        يعطيك الصحة، طلبك وصلنا!
      </h2>
      <p>
        رح نعيطولك على <bdi className="phone">{formatPhone(order.telephone)}</bdi> باش نأكدو الطلب وسعر التوصيل. تخلّص كي يوصلك.
      </p>
      <Recap order={order} />
      {order.whatsappUrl && (
        <a className="button button--ghost" href={order.whatsappUrl} target="_blank" rel="noopener">
          ابعث نسخة في واتساب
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
        <dt>العنوان</dt>
        <dd>{order.adresse}</dd>
      </div>
    </dl>
  )
}

const OrderPanel = forwardRef(function OrderPanel({ form, onSubmit, onStartOver }, ref) {
  const { values, errors, status, pack, sentOrder, update, blur } = form
  const sending = status.state === 'sending'
  const described = (name) => (errors[name] ? `e-${name}` : undefined)

  return (
    <section className="order" id="commande" aria-labelledby="order-title" ref={ref}>
      <h2 className="order__head" id="order-title">
        {status.state === 'sent' ? 'تم الطلب' : 'كمّل الطلب'}
      </h2>

      {status.state === 'sent' && sentOrder ? (
        <Sent order={sentOrder} onStartOver={onStartOver} />
      ) : (
        <form className="order__form" noValidate onSubmit={onSubmit}>
          <fieldset className={`choice${errors.pack ? ' has-error' : ''}`} aria-describedby={described('pack')}>
            <legend className="field__label">التشكيلة</legend>
            <div className="choice__options">
              {PACKS.map((p) => {
                const on = values.pack === p.id
                return (
                  <label className={`option${on ? ' is-on' : ''}`} key={p.id}>
                    <input
                      className="sr-only"
                      type="radio"
                      name="pack"
                      id={p.id === PACKS[0].id ? 'f-pack' : undefined}
                      value={p.id}
                      checked={on}
                      onChange={() => update('pack', p.id)}
                    />
                    <span className="radio-seal" aria-hidden="true">{on && <Check />}</span>
                    <span className="option__text">
                      <span className="option__name">{p.name}</span>
                      <span className="option__price">{formatPrice(p.price)}</span>
                    </span>
                  </label>
                )
              })}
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
              <option value="">اختار الولاية</option>
              {WILAYAS.map((w) => (
                <option key={w.code} value={w.code}>
                  {w.label}
                </option>
              ))}
            </select>
          </Field>

          <Field name="adresse" label="البلدية والعنوان" error={errors.adresse}>
            <textarea
              id="f-adresse"
              name="adresse"
              rows={2}
              autoComplete="street-address"
              placeholder="البلدية، الحي، رقم الدار"
              value={values.adresse}
              onChange={(e) => update('adresse', e.target.value)}
              onBlur={() => blur('adresse')}
              aria-invalid={!!errors.adresse}
              aria-describedby={described('adresse')}
            />
          </Field>

          <dl className="summary">
            <div>
              <dt>التشكيلة</dt>
              <dd>{pack ? `${pack.name} · ${formatPrice(pack.price)}` : 'ما اخترتش مازال'}</dd>
            </div>
            <div>
              <dt>التوصيل</dt>
              <dd>سعره يتأكد معاك في الهاتف</dd>
            </div>
            <div>
              <dt>الدفع</dt>
              <dd>عند الاستلام</dd>
            </div>
          </dl>

          {status.state === 'failed' && (
            <div className="alert" role="alert">
              <Alert className="icon" />
              {status.reason === 'unconfigured' ? (
                <p>
                  الطلب ما تبعثش: استقبال الطلبات مازال ما تفعّلش في هاد الصفحة. ابعثلنا طلبك في إنستغرام{' '}
                  <a href={INSTAGRAM} target="_blank" rel="noopener" dir="ltr">
                    @magigoutalgerie
                  </a>
                  .
                </p>
              ) : (
                <p>
                  ما قدرناش نبعثو الطلب. شوف الأنترنت وعاود اضغط «اطلب الآن».
                  {status.whatsappUrl && (
                    <>
                      {' '}
                      <a href={status.whatsappUrl} target="_blank" rel="noopener">
                        ولا ابعثو في واتساب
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
                راهو يتبعث…
              </>
            ) : (
              <>
                اطلب الآن
                {pack && <span className="button__price">{formatPrice(pack.price)}</span>}
              </>
            )}
          </button>

          <p className="cod">
            <Truck className="icon" />
            ما تخلّص والو دركا: تخلّص كي يوصلك الطلب.
          </p>
        </form>
      )}
    </section>
  )
})

export default OrderPanel
