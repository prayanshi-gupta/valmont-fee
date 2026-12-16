function BarChart({ data }) {
  const max = Math.max(...data.map((d) => d.visitors))
  return (
    <div className="bar-chart">
      {data.map((d) => (
        <div className="bar-col" key={d.day}>
          <div className="bar" style={{ height: `${(d.visitors / max) * 100}%` }} title={`${d.visitors} visitors`} />
          <span className="day-label">{d.day}</span>
        </div>
      ))}
    </div>
  )
}

export default BarChart
