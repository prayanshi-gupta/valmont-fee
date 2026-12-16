import { useState } from 'react'
import StatCard from '../../components/StatCard.jsx'
import BarChart from '../../components/BarChart.jsx'
import Modal from '../../components/Modal.jsx'
import { tenantStats, tenantWeeklyVisitors } from '../../data/stats.js'
import offersSeed from '../../data/offers.js'

const initialTenantOffers = offersSeed.filter((o) => o.store === tenantStats.storeName)

function TenantDashboard() {
  const [isOpen, setIsOpen] = useState(true)
  const [tenantOffers, setTenantOffers] = useState(initialTenantOffers)
  const [showAddOffer, setShowAddOffer] = useState(false)
  const [profile] = useState({ ...tenantStats })
  const [form, setForm] = useState({ title: '', discount: '', validTo: '' })

  function handleAddOffer(e) {
    e.preventDefault()
    if (!form.title || !form.discount) return
    setTenantOffers((prev) => [
      { id: Date.now(), store: profile.storeName, category: profile.category, floor: profile.floor, title: form.title, discount: form.discount, details: form.title, validFrom: 'Today', validTo: form.validTo || 'TBD' },
      ...prev,
    ])
    setForm({ title: '', discount: '', validTo: '' })
    setShowAddOffer(false)
  }

  return (
    <div className="dash-content">
      <div className="page-header" style={{ marginBottom: 20 }}>
        <h1 style={{ fontSize: 22 }}>Tenant Workspace</h1>
        <p style={{ color: 'var(--text-dim)', fontSize: 13.5 }}>Manage {profile.storeName}'s presence on Valmont.</p>
      </div>

      <div className="card tenant-header-card">
        <div className="tenant-id">
          <span className="eyebrow">{profile.category}</span>
          <h2>{profile.storeName}</h2>
          <p className="sub">{profile.floor} · Unit {profile.unit} · ★ {profile.rating}</p>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'flex-end' }}>
          <span className={`status-pill ${isOpen ? 'open' : 'closed'}`}><span className="status-dot" /> {isOpen ? 'OPEN' : 'CLOSED'}</span>
          <button className="btn btn-brass btn-sm" onClick={() => setIsOpen((v) => !v)}>{isOpen ? 'Close Store' : 'Open Store'}</button>
        </div>
      </div>

      <div className="stat-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)', marginTop: 20 }}>
        <StatCard icon="👥" label="Visitors Today" value={profile.visitorsToday.toLocaleString()} />
        <StatCard icon="📅" label="This Week" value={profile.visitorsWeek.toLocaleString()} />
        <StatCard icon="🗓" label="This Month" value={profile.visitorsMonth.toLocaleString()} />
      </div>

      <div className="dash-grid">
        <div className="panel">
          <h3>Store Visitors — this week</h3>
          <BarChart data={tenantWeeklyVisitors} />
        </div>
        <div className="panel">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
            <h3 style={{ marginBottom: 0 }}>Current Offers</h3>
            <button className="btn btn-brass btn-sm" onClick={() => setShowAddOffer(true)}>+ Add Offer</button>
          </div>
          {tenantOffers.length === 0 && <p style={{ color: 'var(--text-dim)', fontSize: 13.5 }}>No offers live right now.</p>}
          {tenantOffers.map((o) => (
            <div className="offer-row" key={o.id}><span className="title">{o.title}</span><span className="discount">{o.discount}</span></div>
          ))}
        </div>
      </div>

      {showAddOffer && (
        <Modal onClose={() => setShowAddOffer(false)}>
          <h3>Create Offer</h3>
          <form onSubmit={handleAddOffer}>
            <div className="form-field">
              <label htmlFor="offer-title">Offer Title</label>
              <input id="offer-title" className="tf-input" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="e.g. Weekend Flash Sale" />
            </div>
            <div className="form-field">
              <label htmlFor="offer-discount">Discount</label>
              <input id="offer-discount" className="tf-input" value={form.discount} onChange={(e) => setForm({ ...form, discount: e.target.value })} placeholder="e.g. 25% OFF" />
            </div>
            <div className="form-field">
              <label htmlFor="offer-valid">Valid Until</label>
              <input id="offer-valid" className="tf-input" value={form.validTo} onChange={(e) => setForm({ ...form, validTo: e.target.value })} placeholder="e.g. 30 Aug" />
            </div>
            <button type="submit" className="btn btn-brass btn-block">Create Offer</button>
          </form>
        </Modal>
      )}
    </div>
  )
}

export default TenantDashboard
