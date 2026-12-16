import ImageWithFallback from './ImageWithFallback.jsx'

function EventCard({ event, onView, saved, onToggleSave }) {
  return (
    <div className="card media-card">
      <div className="media">
        <ImageWithFallback src={event.image} alt={event.name} fallbackText="🎪" />
      </div>
      <div className="body">
        <h4>{event.name}</h4>
        <p className="meta">{event.date} · {event.time} · {event.location}</p>
        <p className="desc">{event.description}</p>
        <div className="card-actions">
          <button className="btn btn-ghost btn-sm" onClick={() => onView(event)}>View Details</button>
          {onToggleSave && (
            <button className="btn btn-ghost btn-sm" onClick={() => onToggleSave(event.id)}>
              {saved ? '♥ Saved' : '♡ Save'}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export default EventCard
