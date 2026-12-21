import { formatPrice } from '../data/packs.js'

export default function StickyBar({ visible, pack, onOrder }) {
  return (
    <div className={`sticky${visible ? ' is-visible' : ''}`} inert={!visible} aria-hidden={!visible}>
      <p className="sticky__text">
        <span>{pack ? pack.name : ''}</span>
        <b>{pack ? formatPrice(pack.price) : ''}</b>
      </p>
      <button type="button" className="button button--order button--small" onClick={onOrder}>
        اطلب الآن
      </button>
    </div>
  )
}
