import { PACKS, ROWS, formatPrice } from '../data/packs.js'
import { Check, DrawnArrow } from './icons.jsx'

const base = import.meta.env.BASE_URL


export default function PackPicker({ choice, onChoose }) {
  return (
    <section className="packs" aria-labelledby="packs-title" data-choice={choice || undefined}>
      <div className="intro">
        <h1 id="packs-title">اختر التشكيلة التي تناسبك</h1>
        <p>التوصيل إلى المنزل أو إلى المكتب، والدفع عند الاستلام.</p>
      </div>

      <div className="packs__grid" role="radiogroup" aria-labelledby="packs-title">
        {PACKS.map((p, i) => {
          const selected = choice === p.id
          return (
            <label key={p.id} className={`pack${selected ? ' is-selected' : ''}`} data-pack={p.id}>
              <input
                className="sr-only"
                type="radio"
                name="pack-visual"
                aria-label={`${p.name}، ${formatPrice(p.price)}`}
                value={p.id}
                checked={selected}
                onChange={() => onChoose(p.id)}
              />
              <span className="pack__shot">
                <img
                  src={base + p.image.src}
                  width={p.image.width}
                  height={p.image.height}
                  alt={p.alt}
                  fetchPriority={i === 0 ? 'high' : undefined}
                  decoding="async"
                />
              </span>
              <span className="pack__meta">
                <span className="radio-seal" aria-hidden="true">{selected && <Check />}</span>
                <span className="pack__name">{p.name}</span>
              </span>
              <span className="pack__price">
                <b>{p.price}</b>
                <small>دج</small>
              </span>
            </label>
          )
        })}
      </div>

      <div className="arrows" aria-hidden="true">
        <DrawnArrow />
        <DrawnArrow flip />
      </div>

      <div className="contents">
        {PACKS.map((p) => (
          <ul className="list" data-pack={p.id} aria-label={`محتوى ${p.name}`} key={p.id}>
            {ROWS.filter((row) => p.contents[row.key]).map((row) => {
              const c = p.contents[row.key]
              const flavours = c.flavours.join('، ')
              return (
                <li className="list__item" key={row.key}>
                  <p className="list__what">
                    <b>{c.count}</b> × {row.item}
                  </p>
                  {row.unit && <p className="list__unit">{row.unit}</p>}
                  {flavours !== row.item.replace('كيس ', '') && <p className="list__flavours">{flavours}</p>}
                </li>
              )
            })}
          </ul>
        ))}
      </div>
    </section>
  )
}
