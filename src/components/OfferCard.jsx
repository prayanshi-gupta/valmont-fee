import { memo } from 'react'

const OfferCard = memo(function OfferCard({ offer, onOpen }) {
  return (
    <div className="card offer-card" onClick={() => onOpen(offer)}>
      <div className="discount">{offer.discount}</div>
      <h4>{offer.title}</h4>
      <p className="meta">{offer.store} · till {offer.validTo}</p>
    </div>
  )
})

export default OfferCard
