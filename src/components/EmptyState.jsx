function EmptyState({ icon = '📭', title, message, action }) {
  return (
    <div className="empty-state">
      <div className="glyph">{icon}</div>
      <h4>{title}</h4>
      {message && <p>{message}</p>}
      {action}
    </div>
  )
}

export default EmptyState
