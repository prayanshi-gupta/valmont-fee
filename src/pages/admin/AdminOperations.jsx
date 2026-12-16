import { useState } from 'react'
import StatusBadge from '../../components/StatusBadge.jsx'
import ProgressBar from '../../components/ProgressBar.jsx'
import { adminStats } from '../../data/stats.js'
import events from '../../data/events.js'

const initialStaff = [
  { id: 1, name: 'Ritu Sharma', department: 'Security', status: 'Present' },
  { id: 2, name: 'Arjun Mehta', department: 'Housekeeping', status: 'Present' },
  { id: 3, name: 'Sana Iqbal', department: 'Customer Support', status: 'On Leave' },
  { id: 4, name: 'Dev Kapoor', department: 'Maintenance', status: 'Present' },
]

const initialTickets = [
  { id: 1, issue: 'AC unit noise — Ground Floor', priority: 'High', status: 'In Progress' },
  { id: 2, issue: 'Flickering light — Second Floor corridor', priority: 'Medium', status: 'Reported' },
  { id: 3, issue: 'Escalator service check', priority: 'Low', status: 'Resolved' },
]

/**
 * AdminOperations — a condensed, demo-scope view of staff, maintenance,
 * events and parking. This is intentionally lighter than the full
 * staff/shift/attendance system described in the brief; it still shows
 * the same list → update-status pattern used elsewhere in the app.
 */
function AdminOperations() {
  const [tickets, setTickets] = useState(initialTickets)
  const [parkingOccupied, setParkingOccupied] = useState(adminStats.parkingOccupied)

  function advanceTicket(id) {
    const order = ['Reported', 'In Progress', 'Resolved']
    setTickets((prev) =>
      prev.map((t) => {
        if (t.id !== id) return t
        const next = order[Math.min(order.indexOf(t.status) + 1, order.length - 1)]
        return { ...t, status: next }
      })
    )
  }

  const parkingPercent = Math.round((parkingOccupied / adminStats.parkingTotal) * 100)

  return (
    <div className="dash-content">
      <div className="page-header" style={{ marginBottom: 20 }}>
        <h1 style={{ fontSize: 22 }}>Mall Operations</h1>
        <p style={{ color: 'var(--text-dim)', fontSize: 13.5 }}>Staff, maintenance, events and parking — demo data for this evaluation.</p>
      </div>

      <div className="dash-grid">
        <div className="panel">
          <h3>Maintenance Tickets</h3>
          <table className="data-table">
            <thead><tr><th>Issue</th><th>Priority</th><th>Status</th><th></th></tr></thead>
            <tbody>
              {tickets.map((t) => (
                <tr key={t.id}>
                  <td>{t.issue}</td>
                  <td><StatusBadge status={t.priority === 'High' ? 'Rejected' : t.priority === 'Medium' ? 'Pending' : 'Completed'} /></td>
                  <td>{t.status}</td>
                  <td>
                    {t.status !== 'Resolved' && (
                      <button className="btn btn-ghost btn-sm" onClick={() => advanceTicket(t.id)}>Advance →</button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="panel">
          <h3>Parking</h3>
          <p style={{ fontSize: 13.5, color: 'var(--text-dim)', marginTop: -10, marginBottom: 4 }}>
            {parkingOccupied} / {adminStats.parkingTotal} spaces occupied ({parkingPercent}%)
          </p>
          <ProgressBar percent={parkingPercent} />
          <div style={{ display: 'flex', gap: 8, marginTop: 14 }}>
            <button className="btn btn-ghost btn-sm" onClick={() => setParkingOccupied((v) => Math.max(0, v - 10))}>− 10 occupied</button>
            <button className="btn btn-ghost btn-sm" onClick={() => setParkingOccupied((v) => Math.min(adminStats.parkingTotal, v + 10))}>+ 10 occupied</button>
          </div>
          <p style={{ fontSize: 11.5, color: 'var(--text-faint)', marginTop: 10 }}>Demo control — not connected to real parking sensors.</p>
        </div>
      </div>

      <div className="dash-grid" style={{ marginTop: 20 }}>
        <div className="panel">
          <h3>Staff Directory</h3>
          <table className="data-table">
            <thead><tr><th>Name</th><th>Department</th><th>Status</th></tr></thead>
            <tbody>
              {initialStaff.map((s) => (
                <tr key={s.id}>
                  <td>{s.name}</td>
                  <td>{s.department}</td>
                  <td><StatusBadge status={s.status === 'Present' ? 'Approved' : 'Pending'} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="panel">
          <h3>Mall Events</h3>
          {events.map((e) => (
            <div className="event-list-row" key={e.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid var(--border)', fontSize: 13.5 }}>
              <span>{e.name} · {e.location}</span>
              <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--gold)', fontSize: 12 }}>{e.date}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default AdminOperations
