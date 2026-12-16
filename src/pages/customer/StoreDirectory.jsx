import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import StoreCard from '../../components/StoreCard.jsx'
import SearchBar from '../../components/SearchBar.jsx'
import CategoryFilter from '../../components/CategoryFilter.jsx'
import Modal from '../../components/Modal.jsx'
import EmptyState from '../../components/EmptyState.jsx'
import stores from '../../data/stores.js'
import offers from '../../data/offers.js'
import mallInfo from '../../data/mall.js'

const categories = ['All', ...new Set(stores.map((s) => s.category))]

function StoreDirectory() {
  const [searchParams] = useSearchParams()
  const [searchTerm, setSearchTerm] = useState(searchParams.get('q') || '')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selectedFloor, setSelectedFloor] = useState('All')
  const [activeStore, setActiveStore] = useState(null)

  const filteredStores = useMemo(() => {
    return stores.filter((s) => {
      const matchesCategory = selectedCategory === 'All' || s.category === selectedCategory
      const matchesFloor = selectedFloor === 'All' || s.floor === selectedFloor
      const matchesSearch = s.name.toLowerCase().includes(searchTerm.trim().toLowerCase())
      return matchesCategory && matchesFloor && matchesSearch
    })
  }, [searchTerm, selectedCategory, selectedFloor])

  const storeOffers = activeStore ? offers.filter((o) => o.store === activeStore.name) : []

  return (
    <div className="page-inner">
      <div className="page-header">
        <h1>Store Directory</h1>
        <p>{stores.length} flagship houses across {mallInfo.floors.length} floors at {mallInfo.name}.</p>
      </div>

      <div className="toolbar">
        <SearchBar value={searchTerm} onChange={setSearchTerm} placeholder="Search stores..." autoFocus />
      </div>
      <CategoryFilter categories={categories} selected={selectedCategory} onSelect={setSelectedCategory} />
      <div style={{ marginTop: 10 }}>
        <CategoryFilter categories={['All', ...mallInfo.floors]} selected={selectedFloor} onSelect={setSelectedFloor} />
      </div>

      {filteredStores.length === 0 ? (
        <EmptyState icon="🔍" title="No stores match your search" message={`Try a different category, floor or search term.`} />
      ) : (
        <div className="directory-grid">
          {filteredStores.map((s) => <StoreCard key={s.id} store={s} onSelect={setActiveStore} />)}
        </div>
      )}

      {activeStore && (
        <Modal onClose={() => setActiveStore(null)}>
          <h3>{activeStore.name}</h3>
          <p className="valid">{activeStore.category} · {activeStore.floor} · Unit {activeStore.unit}</p>
          <p>{activeStore.tagline}</p>
          <p className="valid">★ {activeStore.rating} rating · {activeStore.hours}</p>
          {storeOffers.length > 0 && (
            <div style={{ marginBottom: 18 }}>
              <p style={{ fontWeight: 700, fontSize: 13, marginBottom: 8 }}>Current offers</p>
              {storeOffers.map((o) => (
                <div className="offer-row" key={o.id}>
                  <span className="title">{o.title}</span>
                  <span className="discount">{o.discount}</span>
                </div>
              ))}
            </div>
          )}
          <button className="btn btn-brass btn-block" onClick={() => setActiveStore(null)}>Close</button>
        </Modal>
      )}
    </div>
  )
}

export default StoreDirectory
