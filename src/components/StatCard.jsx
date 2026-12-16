function StatCard({ icon, label, value, delta }) {
  return (
    <div className="card stat-card">
      <div className="top"><span className="icon">{icon}</span></div>
      <div className="value">{value}</div>
      <div className="label">{label}</div>
      {delta && <div className="delta">↑ {delta}</div>}
    </div>
  )
}

export default StatCard
