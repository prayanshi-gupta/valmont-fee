import { useState } from 'react'
import StatusBadge from '../../components/StatusBadge.jsx'
import EmptyState from '../../components/EmptyState.jsx'
import Modal from '../../components/Modal.jsx'
import CategoryFilter from '../../components/CategoryFilter.jsx'
import { useLostFound } from '../../context/LostFoundContext.jsx'

const FILTERS = ['All', 'Submitted', 'Under Review', 'Additional Information Required', 'Approved', 'Ready for Collection', 'Completed', 'Rejected']

function AdminLostFound() {
  const { reports, requestMoreInfo, approveReport, rejectReport, markReadyForCollection, markDelivered, completeCase } = useLostFound()
  const [filter, setFilter] = useState('All')
  const [active, setActive] = useState(null)
  const [reason, setReason] = useState('')
  const [busy, setBusy] = useState(false)
  const [confirmReject, setConfirmReject] = useState(false)

  const filtered = filter === 'All' ? reports : reports.filter((r) => r.status === filter)

  function runAction(fn) {
    setBusy(true)
    setTimeout(() => {
      fn()
      setBusy(false)
      setReason('')
      setConfirmReject(false)
      setActive(null)
    }, 500)
  }

  return (
    <div className="dash-content">
      <div className="page-header" style={{ marginBottom: 20 }}>
        <h1 style={{ fontSize: 22 }}>Lost &amp; Found Management</h1>
        <p style={{ color: 'var(--text-dim)', fontSize: 13.5 }}>Review reports, verify evidence, and manage collection or delivery.</p>
      </div>

      <div className="stat-grid" style={{ marginBottom: 24 }}>
        <div className="card stat-card"><div className="value">{reports.length}</div><div className="label">Total Reports</div></div>
        <div className="card stat-card"><div className="value">{reports.filter((r) => r.status === 'Submitted').length}</div><div className="label">Pending Review</div></div>
        <div className="card stat-card"><div className="value">{reports.filter((r) => r.status === 'Approved').length}</div><div className="label">Approved</div></div>
        <div className="card stat-card"><div className="value">{reports.filter((r) => r.status === 'Ready for Collection').length}</div><div className="label">Ready for Collection</div></div>
        <div className="card stat-card"><div className="value">{reports.filter((r) => r.status === 'Completed').length}</div><div className="label">Completed</div></div>
      </div>

      <CategoryFilter categories={FILTERS} selected={filter} onSelect={setFilter} />

      {filtered.length === 0 ? (
        <EmptyState icon="🔎" title="No reports here" message="Reports submitted by customers will appear in this list." />
      ) : (
        <div style={{ marginTop: 20 }}>
          {filtered.map((r) => (
            <div className="card request-card" key={r.id}>
              <div className="request-card-top">
                <div>
                  <h4>{r.itemName}</h4>
                  <span className="ref">{r.reference} · {r.contactName}</span>
                </div>
                <StatusBadge status={r.status} />
              </div>
              <div className="meta-row">
                <span>📍 {r.location}</span>
                <span>📅 {r.dateLost}</span>
                <span>{r.photoName ? `📎 ${r.photoName}` : 'No photo provided'}</span>
              </div>
              <button className="btn btn-ghost btn-sm" onClick={() => setActive(r)}>Open Record →</button>
            </div>
          ))}
        </div>
      )}

      {active && (
        <Modal onClose={() => setActive(null)}>
          <h3>{active.itemName}</h3>
          <p className="valid">{active.reference} · <StatusBadge status={active.status} /></p>
          <p style={{ fontSize: 13.5, lineHeight: 1.7 }}>
            <strong>Reported by:</strong> {active.contactName} ({active.email}, {active.phone})<br />
            <strong>Category:</strong> {active.category} · <strong>Colour:</strong> {active.colour}<br />
            {active.brand && <><strong>Brand/Model:</strong> {active.brand} {active.model}<br /></>}
            <strong>Location:</strong> {active.location}<br />
            <strong>Date/time lost:</strong> {active.dateLost} {active.timeLost}<br />
            <strong>Description:</strong> {active.description}<br />
            <strong>Evidence:</strong> {active.photoName ? `📎 ${active.photoName}` : 'None provided — review against description only'}
          </p>

          <p style={{ fontSize: 12, color: 'var(--text-faint)', marginBottom: 14 }}>
            This case is managed entirely by mall management — the customer is contacted directly
            with updates and does not see this status in the app.
          </p>

          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 14 }}>
            {['Submitted', 'Under Review', 'Additional Information Required'].includes(active.status) && (
              <>
                <div className="form-field" style={{ width: '100%' }}>
                  <label htmlFor="lf-reason">Note / Reason</label>
                  <textarea id="lf-reason" className="tf-input" rows={2} value={reason} onChange={(e) => setReason(e.target.value)} />
                </div>
                <button className="btn btn-brass btn-sm" disabled={busy} onClick={() => runAction(() => approveReport(active.id, reason))}>Approve</button>
                <button className="btn btn-ghost btn-sm" disabled={busy} onClick={() => runAction(() => requestMoreInfo(active.id, reason || 'Please provide more detail to verify ownership.'))}>Request Info</button>
                {!confirmReject ? (
                  <button className="btn btn-danger-ghost btn-sm" onClick={() => setConfirmReject(true)}>Reject</button>
                ) : (
                  <button className="btn btn-danger-ghost btn-sm" disabled={busy} onClick={() => runAction(() => rejectReport(active.id, reason || 'Unable to verify ownership.'))}>Confirm Reject</button>
                )}
              </>
            )}

            {active.status === 'Approved' && (
              <>
                <button className="btn btn-brass btn-sm" disabled={busy} onClick={() => runAction(() => markReadyForCollection(active.id))}>Mark Ready for Collection</button>
                <button className="btn btn-ghost btn-sm" disabled={busy} onClick={() => runAction(() => markDelivered(active.id))}>Mark as Delivered</button>
              </>
            )}

            {active.status === 'Ready for Collection' && (
              <button className="btn btn-brass btn-sm" disabled={busy} onClick={() => runAction(() => completeCase(active.id))}>Mark Case Completed</button>
            )}
          </div>

          <p style={{ fontWeight: 700, fontSize: 13, marginBottom: 6 }}>Timeline</p>
          <ul className="timeline">
            {active.history.map((h, i) => (
              <li key={i}>
                <div className="t-status">{h.status}</div>
                <div className="t-note">{h.note}</div>
                <div className="t-date">{new Date(h.at).toLocaleString()}</div>
              </li>
            ))}
          </ul>
        </Modal>
      )}
    </div>
  )
}

export default AdminLostFound
