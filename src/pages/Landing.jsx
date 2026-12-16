import { Link } from 'react-router-dom'
import FeatureCard from '../components/FeatureCard.jsx'
import ImageWithFallback from '../components/ImageWithFallback.jsx'
import mallInfo from '../data/mall.js'
import stores from '../data/stores.js'
import events from '../data/events.js'
import restaurants from '../data/restaurants.js'
import shoppingCardImg from '../assets/shopping-card.jpg'
import restaurantsCardImg from '../assets/restaurants-card.jpg'
import lostFoundCardImg from '../assets/lostfound-card.jpg'

const heroHighlights = [
  { icon: '🛍', label: 'Premium Brands', to: '/customer/stores' },
  { icon: '🍽', label: 'Delicious Restaurants', to: '/customer/restaurants' },
  { icon: '⭐', label: 'Exciting Offers', to: '/customer/offers' },
  { icon: '🔎', label: 'Lost & Found', to: '/customer/lost-found' },
]

const quickCategoryCards = [
  {
    title: 'Shopping',
    subtitle: 'Discover top brands',
    image: shoppingCardImg,
    to: '/customer/stores',
  },
  {
    title: 'Restaurants',
    subtitle: 'Savor great food',
    image: restaurantsCardImg,
    to: '/customer/restaurants',
  },
  {
    title: 'Mall Map',
    subtitle: 'Explore the mall',
    image: mallInfo.mapImage,
    to: '/customer/map',
  },
  {
    title: 'Lost & Found',
    subtitle: 'Report or find items',
    image: lostFoundCardImg,
    to: '/customer/lost-found',
  },
]

const features = [
  { icon: '🏬', title: 'Store Directory', description: 'Explore flagship houses by floor and category across Valmont Galleria.', to: '/customer/stores', linkLabel: 'Browse stores →' },
  { icon: '🍽', title: 'Restaurant Menus', description: 'Open any Galleria restaurant to view its pop-up menu and dining hours.', to: '/customer/restaurants', linkLabel: 'View restaurants →' },
  { icon: '🎁', title: 'Exclusive Offers', description: 'Browse and save discounts from your favourite mall stores.', to: '/customer/offers', linkLabel: 'See offers →' },
  { icon: '🗺', title: 'Mall Floor Map', description: 'View the complete floor plan and facility layout for every mall level.', to: '/customer/map', linkLabel: 'Open map →' },
  { icon: '🔎', title: 'Lost & Found', description: 'Report a lost item online and let mall management coordinate recovery.', to: '/customer/lost-found', linkLabel: 'Open Lost & Found →' },
  { icon: '🏢', title: 'Tenant Applications', description: 'Apply for retail space online through a guided business application.', to: '/tenant/apply', linkLabel: 'Apply for space →' },
]

function Landing() {
  return (
    <div id="top">
      <section className="hero" id="home">
        <div className="hero-bg" style={{ backgroundImage: `url(${mallInfo.heroImage})` }} />
        <div className="hero-content">
          <div className="hero-text-box">
            <div className="hero-kicker">{mallInfo.poweredBy}</div>
            <h1>
              Experience the
              <em>Ultimate Mall Lifestyle</em>
            </h1>
            <p className="lede">{mallInfo.tagline}</p>
            <div className="hero-actions">
              <Link className="btn btn-brass" to="/customer/stores">Explore Stores →</Link>
              <Link className="btn btn-outline-light" to="/customer/map">📍 View Mall Map</Link>
            </div>
          </div>
        </div>

        <div className="hero-strip">
          <div className="hero-strip-inner">
            {heroHighlights.map((item) => (
              <Link className="hero-strip-item" key={item.label} to={item.to}>
                <span aria-hidden="true">{item.icon}</span>
                <span>{item.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="quick-cards-section">
        <div className="container">
          <div className="grid-4">
            {quickCategoryCards.map((card) => (
              <Link className="quick-photo-card" key={card.title} to={card.to}>
                <img src={card.image} alt={card.title} />
                <div className="quick-card-content">
                  <div>
                    <h3>{card.title}</h3>
                    <p>{card.subtitle}</p>
                  </div>
                  <span className="quick-photo-arrow" aria-hidden="true">→</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head-row">
            <div className="section-head" style={{ marginBottom: 0 }}>
              <span className="eyebrow">Shopping</span>
              <h2>Featured Stores</h2>
            </div>
            <Link className="btn btn-ghost btn-sm" to="/customer/stores">Explore All Stores →</Link>
          </div>
          <div className="featured-brands-grid">
            {stores.slice(0, 6).map((s) => (
              <Link className="featured-brand-tile" key={s.id} to="/customer/stores">
                <span className="brand-name">{s.name}</span>
                <span className="brand-meta">{s.category} · {s.floor}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt" id="about">
        <div className="container">
          <div className="mall-overview">
            <div className="media">
              <ImageWithFallback src={mallInfo.heroImage} alt={mallInfo.heroImageAlt} fallbackText="🏛" />
            </div>
            <div className="info">
              <span className="eyebrow" style={{ marginBottom: 8 }}>Smart Mall Platform</span>
              <h2>{mallInfo.name}</h2>
              <p style={{ color: 'var(--text-dim)', fontSize: 14.5, lineHeight: 1.65 }}>{mallInfo.description}</p>
              <div className="stat-row">
                <div><div className="num">{mallInfo.floors.length}</div><div className="label">Mall Levels</div></div>
                <div><div className="num">{stores.length}</div><div className="label">Flagship Stores</div></div>
                <div><div className="num">{restaurants.length}</div><div className="label">Dining Spots</div></div>
              </div>
              <Link className="btn btn-brass" to="/customer" style={{ alignSelf: 'flex-start' }}>Open Customer Portal →</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="features">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Features</span>
            <h2>Everything a smart mall needs, in one place.</h2>
          </div>
          <div className="grid-3">
            {features.map((f) => <FeatureCard key={f.title} {...f} />)}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-head-row">
            <div className="section-head" style={{ marginBottom: 0 }}>
              <span className="eyebrow">Dining</span>
              <h2>Featured Restaurants</h2>
            </div>
            <Link className="btn btn-ghost btn-sm" to="/customer/restaurants">View all →</Link>
          </div>
          <div className="grid-3">
            {restaurants.slice(0, 3).map((r) => (
              <article className="card media-card" key={r.id}>
                <div className="media"><ImageWithFallback src={r.image} alt={r.name} fallbackText="🍽" /></div>
                <div className="body">
                  <h4>{r.name}</h4>
                  <p className="meta">{r.cuisine} · {r.floor}</p>
                  <p className="desc">{r.shortDescription}</p>
                  <div className="card-actions">
                    <Link className="btn btn-brass btn-sm" to="/customer/restaurants">View Menu →</Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head-row">
            <div className="section-head" style={{ marginBottom: 0 }}>
              <span className="eyebrow">What's on</span>
              <h2>Upcoming Events</h2>
            </div>
            <Link className="btn btn-ghost btn-sm" to="/customer/events">View all →</Link>
          </div>
          <div className="grid-3">
            {events.slice(0, 3).map((e) => (
              <article className="card media-card" key={e.id}>
                <div className="media"><ImageWithFallback src={e.image} alt={e.name} fallbackText="🎪" /></div>
                <div className="body">
                  <h4>{e.name}</h4>
                  <p className="meta">{e.date} · {e.location}</p>
                  <p className="desc">{e.description}</p>
                  <div className="card-actions">
                    <Link className="btn btn-ghost btn-sm" to="/customer/events">View Details →</Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 12 }}>
        <div className="container">
          <div className="cta-panel">
            <div>
              <h2>Interested in renting space at Valmont Galleria?</h2>
              <p>Apply through a guided business application and track your review with mall management.</p>
            </div>
            <div className="actions">
              <Link className="btn btn-brass" to="/tenant/apply">Join as a Tenant</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Landing
