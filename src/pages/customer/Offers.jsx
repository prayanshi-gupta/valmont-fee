import { useMemo, useState } from 'react'
import OfferCard from '../../components/OfferCard.jsx'
import SearchBar from '../../components/SearchBar.jsx'
import CategoryFilter from '../../components/CategoryFilter.jsx'
import Modal from '../../components/Modal.jsx'
import EmptyState from '../../components/EmptyState.jsx'
import offers from '../../data/offers.js'

const categories = ['All', ...new Set(offers.map((o) => o.category))]

function Offers() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [activeOffer, setActiveOffer] = useState(null)

  const filteredOffers = useMemo(() => {
    return offers.filter((o) => {
      const matchesCategory = selectedCategory === 'All' || o.category === selectedCategory
      const matchesSearch =
        o.store.toLowerCase().includes(searchTerm.trim().toLowerCase()) ||
        o.title.toLowerCase().includes(searchTerm.trim().toLowerCase())
      return matchesCategory && matchesSearch
    })
  }, [searchTerm, selectedCategory])

  return (
    <div className="page-inner">
      <div className="page-header">
        <h1>Offers</h1>
        <p>{offers.length} live offers across Valmont Galleria right now.</p>
      </div>

      <div className="toolbar">
        <SearchBar value={searchTerm} onChange={setSearchTerm} placeholder="Search offers..." />
      </div>
      <CategoryFilter categories={categories} selected={selectedCategory} onSelect={setSelectedCategory} />

      {filteredOffers.length === 0 ? (
        <EmptyState icon="🎁" title="No offers match your search" message="Try a different category or search term." />
      ) : (
        <div className="directory-grid">
          {filteredOffers.map((o) => (
            <OfferCard key={o.id} offer={o} onOpen={setActiveOffer} />
          ))}
        </div>
      )}

      {activeOffer && (
        <Modal onClose={() => setActiveOffer(null)}>
          <h3>{activeOffer.title}</h3>
          <div className="discount-big">{activeOffer.discount}</div>
          <p>{activeOffer.details}</p>
          <p className="valid">{activeOffer.store} · {activeOffer.floor} · Valid {activeOffer.validFrom} – {activeOffer.validTo}</p>
          <button className="btn btn-brass btn-block" onClick={() => setActiveOffer(null)}>
            Close
          </button>
        </Modal>
      )}
    </div>
  )
}

export default Offers
