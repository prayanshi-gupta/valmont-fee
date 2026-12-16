import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import StatCard from '../../components/StatCard.jsx'
import BarChart from '../../components/BarChart.jsx'
import ProgressBar from '../../components/ProgressBar.jsx'
import { adminStats, weeklyFootfall } from '../../data/stats.js'
import { useTenantApplications } from '../../context/TenantContext.jsx'
import { useLostFound } from '../../context/LostFoundContext.jsx'

function AdminDashboard() {
  const [loading, setLoading] = useState(true)
  const { applications } = useTenantApplications()
  const { reports } = useLostFound()

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 500)
    return () => clearTimeout(t)
  }, [])

  const pendingApplications = applications.filter((a) => a.status === 'Submitted' || a.status === 'Under Review').length
  const pendingLostFound = reports.filter((r) => !['Completed', 'Rejected'].includes(r.status)).length
  const parkingPercent = Math.round((adminStats.parkingOccupied / adminStats.parkingTotal) * 100)

  return (
    <div className="dash-content">
      <div className="dash-topbar" style={{ padding: 0, border: 'none', marginBottom: 26 }}>
        <div>
          <h1 style={{ fontSize: 24 }}>Mall Operations Overview</h1>
          <p style={{ color: 'var(--text-dim)', fontSize: 13.5, marginTop: 4 }}>Illustrative demo statistics — not live analytics.</p>
        </div>
      </div>

      {loading ? (
        <div className="stat-grid">{[1, 2, 3, 4, 5].map((n) => <div key={n} className="skeleton" style={{ height: 118 }} />)}</div>
      ) : (
        <div className="stat-grid">
          <StatCard icon="👥" label="Visitors Today" value={adminStats.visitorsToday.toLocaleString()} delta={`${adminStats.visitorsChange}%`} />
          <StatCard icon="🏪" label="Active Stores" value={adminStats.totalStores} />
          <StatCard icon="🏢" label="Pending Applications" value={pendingApplications} />
          <StatCard icon="🔎" label="Open Lost & Found" value={pendingLostFound} />
          <StatCard icon="🅿" label="Parking" value={`${parkingPercent}%`} />
        </div>
      )}

      <div className="dash-grid">
        <div className="panel">
          <h3>Visitor Footfall — this week</h3>
          <BarChart data={weeklyFootfall} />
        </div>
        <div className="panel">
          <h3>Parking Availability</h3>
          <p style={{ fontSize: 13.5, color: 'var(--text-dim)', marginTop: -10, marginBottom: 4 }}>
            {adminStats.parkingOccupied} / {adminStats.parkingTotal} spaces occupied
          </p>
          <ProgressBar percent={parkingPercent} />

          <h3 style={{ marginTop: 26 }}>Quick Links</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <Link className="btn btn-ghost btn-sm" to="/admin/applications">Review Tenant Applications →</Link>
            <Link className="btn btn-ghost btn-sm" to="/admin/lost-found">Manage Lost &amp; Found →</Link>
            <Link className="btn btn-ghost btn-sm" to="/admin/operations">Mall Operations →</Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard
