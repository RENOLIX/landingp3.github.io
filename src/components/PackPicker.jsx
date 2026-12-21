import { PACKS, ROWS, formatPrice } from '../data/packs.js'
import Chip from './Chip.jsx'
import { Check, DrawnArrow } from './icons.jsx'

const base = import.meta.env.BASE_URL

const COUNT_WORD = { sachets30: 'علب', sachets15: 'علب', tubs: 'علب', tablets: 'طابلات', harira: 'كيس' }

const totalOf = (pack) => Object.values(pack.contents).reduce((n, c) => n + c.count, 0)

export default function PackPicker({ choice, onChoose }) {
  return (
    <section className="packs" aria-labelledby="packs-title" data-choice={choice || undefined}>
      <div className="intro">
        <h1 id="packs-title">اختار التشكيلة لي عجبتك</h1>
        <p>توصلك حتى لباب الدار، وتخلّص كي تستلم.</p>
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

      <div className="contents" aria-label="شنو كاين في كل تشكيلة">
        {ROWS.map((row) => (
          <div className="row" role="group" aria-label={row.unit ? `${row.item}، ${row.unit}` : row.item} key={row.key}>
            <p className="row__head">
              <span>{row.item}</span>
              {row.unit && <span className="row__unit">{row.unit}</span>}
            </p>
            {PACKS.map((p) => {
              const c = p.contents[row.key]
              return c ? (
                <div className="cell" data-pack={p.id} key={p.id}>
                  <p className="cell__count">
                    <b>{c.count}</b> {COUNT_WORD[row.key]}
                    <span className="sr-only"> في {p.name}</span>
                  </p>
                  <ul className="chips" aria-label="الأذواق">
                    {c.flavours.map((f) => (
                      <Chip key={f} name={f} />
                    ))}
                  </ul>
                </div>
              ) : (
                <div className="cell cell--empty" data-pack={p.id} key={p.id}>
                  <span>ما كاينش</span>
                  <span className="sr-only"> في {p.name}</span>
                </div>
              )
            })}
          </div>
        ))}
        <div className="row row--total" role="group" aria-label="في المجموع">
          <p className="row__head">
            <span>في المجموع</span>
          </p>
          {PACKS.map((p) => (
            <div className="cell cell--total" data-pack={p.id} key={p.id}>
              <p className="cell__count">
                <b>{totalOf(p)}</b> {totalOf(p) <= 10 ? 'منتوجات' : 'منتوج'}
              </p>
              <p className="cell__price">{formatPrice(p.price)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
