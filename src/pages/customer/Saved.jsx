import { Link } from 'react-router-dom'
import EmptyState from '../../components/EmptyState.jsx'
import { useSaved } from '../../context/SavedContext.jsx'
import events from '../../data/events.js'

function Saved() {
  const { savedEventIds, toggleEvent } = useSaved()
  const savedEvents = events.filter((e) => savedEventIds.has(e.id))

  return (
    <div className="page-inner">
      <div className="page-header">
        <h1>Saved Events</h1>
        <p>Events you've saved for your next visit.</p>
      </div>

      {savedEvents.length === 0 ? (
        <EmptyState
          icon="🎪"
          title="No saved events yet"
          message="Save an event and it will show up here."
          action={<Link className="btn btn-brass btn-sm" to="/customer/events">Browse Events</Link>}
        />
      ) : (
        <div className="grid-3">
          {savedEvents.map((e) => (
            <div className="card media-card" key={e.id}>
              <div className="body">
                <h4>{e.name}</h4>
                <p className="meta">{e.date} · {e.location}</p>
                <button className="btn btn-ghost btn-sm" onClick={() => toggleEvent(e.id)}>Remove</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Saved
