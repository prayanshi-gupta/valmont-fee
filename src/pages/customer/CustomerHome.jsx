import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import StoreCard from '../../components/StoreCard.jsx'
import OfferCard from '../../components/OfferCard.jsx'
import Modal from '../../components/Modal.jsx'
import MallSection from '../../components/MallSection.jsx'
import ImageWithFallback from '../../components/ImageWithFallback.jsx'
import CategoryFilter from '../../components/CategoryFilter.jsx'
import { useAuth } from '../../context/AuthContext.jsx'
import { useSaved } from '../../context/SavedContext.jsx'
import stores from '../../data/stores.js'
import offers from '../../data/offers.js'
import events from '../../data/events.js'
import restaurants from '../../data/restaurants.js'
import mallInfo from '../../data/mall.js'

function timeGreeting() {
  const h = new Date().getHours()
  if (h < 12) return 'Good morning'
  if (h < 17) return 'Good afternoon'
  return 'Good evening'
}

function CustomerHome() {
  const { user } = useAuth()
  const { savedEventIds } = useSaved()
  const navigate = useNavigate()

  const [loading, setLoading] = useState(true)
  const [activeOffer, setActiveOffer] = useState(null)
  const [activeRestaurant, setActiveRestaurant] = useState(null)
  const [menuCategory, setMenuCategory] = useState('All')
  const [mallQuery, setMallQuery] = useState('')

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 350)
    return () => clearTimeout(t)
  }, [])

  function handleMallSearch(e) {
    e.preventDefault()
    navigate(`/customer/stores?q=${encodeURIComponent(mallQuery)}`)
  }

  function openMenuModal(restaurant) {
    setActiveRestaurant(restaurant)
    setMenuCategory('All')
  }

  const featuredStores = stores.slice(0, 6)
  const menuCategories = activeRestaurant
    ? ['All', ...new Set(activeRestaurant.menu.map((item) => item.category))]
    : ['All']
  const visibleMenu = activeRestaurant
    ? menuCategory === 'All'
      ? activeRestaurant.menu
      : activeRestaurant.menu.filter((item) => item.category === menuCategory)
    : []

  return (
    <div className="page-inner">
      <MallSection mall={mallInfo} storeCount={stores.length} />

      <div className="page-header">
        <h2>{timeGreeting()}, {user?.name || 'shopper'} 👋</h2>
        <p>Here's what's happening at {mallInfo.name} today.</p>
      </div>

      <form className="toolbar" onSubmit={handleMallSearch}>
        <div className="search-bar">
          <span className="icon">🔍</span>
          <input
            type="text"
            value={mallQuery}
            onChange={(e) => setMallQuery(e.target.value)}
            placeholder="Search stores, offers, restaurants..."
          />
        </div>
        <button className="btn btn-brass" type="submit">Search</button>
      </form>

      <div className="grid-3" style={{ marginTop: 10 }}>
        <Link to="/customer/lost-found" className="card feature-card">
          <div className="icon">🔎</div>
          <h3>Lost &amp; Found</h3>
          <p>Lost something at the mall? Report it to mall management here.</p>
        </Link>
        <Link to="/customer/map" className="card feature-card">
          <div className="icon">🗺</div>
          <h3>Mall Map</h3>
          <p>View the Valmont Galleria floor plan and facility directory.</p>
        </Link>
        <Link to="/customer/saved" className="card feature-card">
          <div className="icon">♡</div>
          <h3>Saved Events</h3>
          <p>{savedEventIds.size} event{savedEventIds.size === 1 ? '' : 's'} saved for your next visit.</p>
        </Link>
      </div>

      <div className="row-head">
        <h3>Featured Stores</h3>
        <Link className="see-all" to="/customer/stores">See all →</Link>
      </div>
      {loading ? (
        <div className="hscroll">{[1, 2, 3].map((n) => <div key={n} className="skeleton" style={{ minWidth: 190, height: 150 }} />)}</div>
      ) : (
        <div className="hscroll">
          {featuredStores.map((s) => <StoreCard key={s.id} store={s} />)}
        </div>
      )}

      <div className="row-head">
        <h3>Featured Restaurants</h3>
        <Link className="see-all" to="/customer/restaurants">See all →</Link>
      </div>
      <div className="hscroll">
        {restaurants.slice(0, 4).map((r) => (
          <div
            className="card media-card"
            key={r.id}
            style={{ minWidth: 230, cursor: 'pointer' }}
            onClick={() => openMenuModal(r)}
          >
            <div className="media"><ImageWithFallback src={r.image} alt={r.name} fallbackText="🍽" /></div>
            <div className="body">
              <h4>{r.name}</h4>
              <p className="meta">{r.cuisine}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="row-head">
        <h3>Today's Offers</h3>
        <Link className="see-all" to="/customer/offers">See all →</Link>
      </div>
      <div className="hscroll">
        {offers.slice(0, 4).map((o) => (
          <OfferCard key={o.id} offer={o} onOpen={setActiveOffer} />
        ))}
      </div>

      <div className="row-head">
        <h3>Upcoming Events</h3>
        <Link className="see-all" to="/customer/events">See all →</Link>
      </div>
      <div className="hscroll">
        {events.slice(0, 3).map((e) => (
          <div className="card media-card" key={e.id} style={{ minWidth: 240 }}>
            <div className="media"><ImageWithFallback src={e.image} alt={e.name} fallbackText="🎪" /></div>
            <div className="body">
              <h4>{e.name}</h4>
              <p className="meta">{e.date} · {e.location}</p>
            </div>
          </div>
        ))}
      </div>

      {activeOffer && (
        <Modal onClose={() => setActiveOffer(null)}>
          <h3>{activeOffer.title}</h3>
          <div className="discount-big">{activeOffer.discount}</div>
          <p>{activeOffer.details}</p>
          <p className="valid">Valid {activeOffer.validFrom} – {activeOffer.validTo}</p>
          <button className="btn btn-brass btn-block" onClick={() => setActiveOffer(null)}>
            Close
          </button>
        </Modal>
      )}

      {activeRestaurant && (
        <Modal wide onClose={() => setActiveRestaurant(null)}>
          <span className="eyebrow">{activeRestaurant.cuisine}</span>
          <h3 style={{ fontSize: 24, marginTop: 4 }}>{activeRestaurant.name} — Menu</h3>
          <p className="valid" style={{ margin: '6px 0 14px' }}>
            {activeRestaurant.floor} · {activeRestaurant.hours} · ★ {activeRestaurant.rating}
          </p>
          <CategoryFilter categories={menuCategories} selected={menuCategory} onSelect={setMenuCategory} />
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

export default CustomerHome
