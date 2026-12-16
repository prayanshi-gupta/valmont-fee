import EmptyState from '../../components/EmptyState.jsx'
import { useState } from 'react'
import { loadFromStorage, saveToStorage } from '../../utils/storage.js'

// Generic, illustrative demo notifications. Lost & Found and Tenant
// Application progress are intentionally NOT surfaced here — those are
// reviewed privately by mall management; the customer submits a report
// and is contacted directly, rather than watching its status change live.
const DEMO_NOTIFICATIONS = [
  { id: 'n1', title: 'New offer available', text: 'Aurelia just added a new 25% off eveningwear offer.', at: '2026-08-20T09:00:00Z' },
  { id: 'n2', title: 'Event reminder', text: 'Grand Atrium Fashion Showcase is happening this week.', at: '2026-08-19T09:00:00Z' },
  { id: 'n3', title: 'Welcome to Valmont', text: 'Explore the Store Directory and save your favourite offers.', at: '2026-08-15T09:00:00Z' },
]

function Notifications() {
  const [readIds, setReadIds] = useState(() => loadFromStorage('valmont_notifications_read', []))

  function markRead(id) {
    const next = [...new Set([...readIds, id])]
    setReadIds(next)
    saveToStorage('valmont_notifications_read', next)
  }

  return (
    <div className="page-inner">
      <div className="page-header">
        <h1>Notifications</h1>
        <p>Updates from Valmont Galleria. Lost &amp; Found and tenant application reviews are handled privately by mall management and are not shown here.</p>
      </div>

      {DEMO_NOTIFICATIONS.length === 0 ? (
        <EmptyState icon="🔔" title="No notifications yet" />
      ) : (
        <div>
          {DEMO_NOTIFICATIONS.map((n) => {
            const unread = !readIds.includes(n.id)
            return (
              <div
                key={n.id}
                className="card request-card"
                onClick={() => markRead(n.id)}
                style={{ cursor: 'pointer', borderLeft: unread ? '3px solid var(--gold)' : '1px solid var(--border)' }}
              >
                <div className="request-card-top">
                  <div>
                    <h4 style={{ fontSize: 14.5 }}>{unread ? '● ' : ''}{n.title}</h4>
                    <p style={{ fontSize: 13, color: 'var(--text-dim)', margin: '4px 0 0' }}>{n.text}</p>
                  </div>
                  <span style={{ fontSize: 11, color: 'var(--text-faint)', fontFamily: 'var(--font-mono)' }}>
                    {new Date(n.at).toLocaleDateString()}
                  </span>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default Notifications
