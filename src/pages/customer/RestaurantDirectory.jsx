import { useMemo, useState } from 'react'
import SearchBar from '../../components/SearchBar.jsx'
import CategoryFilter from '../../components/CategoryFilter.jsx'
import ImageWithFallback from '../../components/ImageWithFallback.jsx'
import Modal from '../../components/Modal.jsx'
import EmptyState from '../../components/EmptyState.jsx'
import restaurants from '../../data/restaurants.js'

const cuisineOf = (r) => r.cuisine.split('·')[0].trim()
const categories = ['All', ...new Set(restaurants.map(cuisineOf))]

function RestaurantDirectory() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [activeRestaurant, setActiveRestaurant] = useState(null)
  const [menuCategory, setMenuCategory] = useState('All')

  const filtered = useMemo(() => {
    return restaurants.filter((r) => {
      const matchesCategory = selectedCategory === 'All' || cuisineOf(r) === selectedCategory
      const matchesSearch =
        r.name.toLowerCase().includes(searchTerm.trim().toLowerCase()) ||
        r.cuisine.toLowerCase().includes(searchTerm.trim().toLowerCase())
      return matchesCategory && matchesSearch
    })
  }, [searchTerm, selectedCategory])

  const menuCategories = useMemo(() => {
    if (!activeRestaurant) return ['All']
    return ['All', ...new Set(activeRestaurant.menu.map((item) => item.category))]
  }, [activeRestaurant])

  const visibleMenu = useMemo(() => {
    if (!activeRestaurant) return []
    if (menuCategory === 'All') return activeRestaurant.menu
    return activeRestaurant.menu.filter((item) => item.category === menuCategory)
  }, [activeRestaurant, menuCategory])

  function openMenuModal(restaurant) {
    setActiveRestaurant(restaurant)
    setMenuCategory('All')
  }

  return (
    <div className="page-inner">
      <div className="page-header">
        <h1>Restaurants &amp; Cafés</h1>
        <p>Click any restaurant to view its pop-up menu and dining details.</p>
      </div>

      <div className="toolbar">
        <SearchBar value={searchTerm} onChange={setSearchTerm} placeholder="Search restaurants or cuisines..." autoFocus />
      </div>
      <CategoryFilter categories={categories} selected={selectedCategory} onSelect={setSelectedCategory} />

      {filtered.length === 0 ? (
        <EmptyState icon="🍽" title="No restaurants match your search" message="Try a different cuisine or search term." />
      ) : (
        <div className="grid-3" style={{ marginTop: 22 }}>
          {filtered.map((r) => (
            <article
              className="card media-card"
              key={r.id}
              onClick={() => openMenuModal(r)}
              style={{ cursor: 'pointer' }}
            >
              <div className="media">
                <ImageWithFallback src={r.image} alt={r.name} fallbackText="🍽" />
              </div>
              <div className="body">
                <h4>{r.name}</h4>
                <p className="meta">{r.cuisine} · {r.floor}</p>
                <p className="desc">{r.shortDescription}</p>
                <div className="card-actions">
                  <span className="status-badge tone-neutral">★ {r.rating}</span>
                  <button
                    type="button"
                    className="btn btn-brass btn-sm"
                    onClick={(e) => {
                      e.stopPropagation()
                      openMenuModal(r)
                    }}
                  >
                    View Menu
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {activeRestaurant && (
        <Modal wide onClose={() => setActiveRestaurant(null)}>
          <span className="eyebrow">{activeRestaurant.cuisine}</span>
          <h3 style={{ fontSize: 24, marginTop: 4 }}>{activeRestaurant.name} — Menu</h3>
          <p className="valid" style={{ margin: '6px 0 14px' }}>
            {activeRestaurant.floor} · {activeRestaurant.hours} · ★ {activeRestaurant.rating}
          </p>
          <p style={{ marginBottom: 16 }}>{activeRestaurant.description}</p>

          <CategoryFilter
            categories={menuCategories}
            selected={menuCategory}
            onSelect={setMenuCategory}
          />

          <div className="menu-popup-list">
            {visibleMenu.map((item) => (
              <div className="menu-popup-item" key={item.id}>
                <div>
                  <span className="product-card-cat">{item.category}</span>
                  <h4>{item.name}</h4>
                  <p>{item.description}</p>
                </div>
                <span className="menu-popup-price">${Number(item.price).toFixed(2)}</span>
              </div>
            ))}
          </div>

          <button type="button" className="btn btn-brass btn-block" onClick={() => setActiveRestaurant(null)}>
            Close Menu
          </button>
        </Modal>
      )}
    </div>
  )
}

export default RestaurantDirectory
