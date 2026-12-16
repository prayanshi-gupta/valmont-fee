import { useState } from 'react'
import StatusBadge from '../../components/StatusBadge.jsx'
import EmptyState from '../../components/EmptyState.jsx'
import Modal from '../../components/Modal.jsx'
import CategoryFilter from '../../components/CategoryFilter.jsx'
import { useTenantApplications } from '../../context/TenantContext.jsx'

const FILTERS = ['All', 'Submitted', 'Under Review', 'Additional Information Required', 'Approved', 'Rejected']

function AdminApplications() {
  const { applications, approveApplication, rejectApplication, requestMoreInfo } = useTenantApplications()
  const [filter, setFilter] = useState('All')
  const [active, setActive] = useState(null)
  const [reason, setReason] = useState('')
  const [busy, setBusy] = useState(false)

  const filtered = filter === 'All' ? applications : applications.filter((a) => a.status === filter)

  function runAction(fn) {
    setBusy(true)
    setTimeout(() => {
      fn()
      setBusy(false)
      setReason('')
      setActive(null)
    }, 500)
  }

  return (
    <div className="dash-content">
      <div className="page-header" style={{ marginBottom: 20 }}>
        <h1 style={{ fontSize: 22 }}>Tenant Applications</h1>
        <p style={{ color: 'var(--text-dim)', fontSize: 13.5 }}>Review business applications submitted through the public application form.</p>
      </div>

      <CategoryFilter categories={FILTERS} selected={filter} onSelect={setFilter} />

      {filtered.length === 0 ? (
        <EmptyState icon="🏢" title="No applications here" message="Applications submitted via the public form will appear in this list." />
      ) : (
        <div className="table-wrap" style={{ marginTop: 20 }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Reference</th><th>Business</th><th>Category</th><th>Space</th><th>Submitted</th><th>Status</th><th></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((a) => (
                <tr key={a.id}>
                  <td style={{ fontFamily: 'var(--font-mono)' }}>{a.reference}</td>
                  <td>{a.businessName}</td>
                  <td>{a.businessCategory}</td>
                  <td>{a.spaceType}</td>
                  <td>{new Date(a.submittedAt).toLocaleDateString()}</td>
                  <td><StatusBadge status={a.status} /></td>
                  <td><button className="btn btn-ghost btn-sm" onClick={() => setActive(a)}>Review</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {active && (
        <Modal onClose={() => setActive(null)}>
          <h3>{active.businessName}</h3>
          <p className="valid">{active.reference} · <StatusBadge status={active.status} /></p>
          <p style={{ fontSize: 13.5, lineHeight: 1.7 }}>
            <strong>Applicant:</strong> {active.applicantName} ({active.businessEmail})<br />
            <strong>Contact:</strong> {active.contactNumber}<br />
            <strong>Category:</strong> {active.businessCategory}<br />
            <strong>Description:</strong> {active.description}<br />
            <strong>Space requested:</strong> {active.spaceType}, {active.areaSqft} sq ft<br />
            {active.preferredFloor && <><strong>Preferred floor:</strong> {active.preferredFloor}<br /></>}
            <strong>Intended opening date:</strong> {active.openingDate}<br />
          </p>

          {active.notes.length > 0 && (
            <div style={{ marginBottom: 16 }}>
              <p style={{ fontWeight: 700, fontSize: 13 }}>Notes</p>
              {active.notes.map((n, i) => (
                <p key={i} style={{ fontSize: 12.5, color: 'var(--text-dim)' }}>{new Date(n.at).toLocaleDateString()} — {n.note}</p>
              ))}
            </div>
          )}

          {!['Approved', 'Rejected'].includes(active.status) && (
            <>
              <div className="form-field">
                <label htmlFor="reason">Note / Reason (used for request-info or rejection)</label>
                <textarea id="reason" className="tf-input" rows={3} value={reason} onChange={(e) => setReason(e.target.value)} />
              </div>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <button className="btn btn-brass btn-sm" disabled={busy} onClick={() => runAction(() => approveApplication(active.id))}>Approve</button>
                <button className="btn btn-ghost btn-sm" disabled={busy} onClick={() => runAction(() => requestMoreInfo(active.id, reason || 'Please provide more detail.'))}>Request Info</button>
                <button className="btn btn-danger-ghost btn-sm" disabled={busy} onClick={() => runAction(() => rejectApplication(active.id, reason || 'Does not meet current requirements.'))}>Reject</button>
              </div>
            </>
          )}
        </Modal>
      )}
    </div>
  )
}

export default AdminApplications
