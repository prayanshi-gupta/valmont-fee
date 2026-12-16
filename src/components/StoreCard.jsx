import { memo } from 'react'

function initials(name) {
  return name.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase()
}

const StoreCard = memo(function StoreCard({ store, onSelect }) {
  return (
    <div
      className="card store-card"
      onClick={() => onSelect?.(store)}
      role={onSelect ? 'button' : undefined}
      tabIndex={onSelect ? 0 : undefined}
    >
      <div className="thumb">{initials(store.name)}</div>
      <h4>{store.name}</h4>
      <p className="meta">{store.category} · {store.floor}</p>
      <span className="badge">★ {store.rating}</span>
    </div>
  )
})

export default StoreCard
