import { Link } from 'react-router-dom'

function FeatureCard({ icon, title, description, to, linkLabel }) {
  return (
    <div className="card feature-card">
      <div className="icon">{icon}</div>
      <h3>{title}</h3>
      <p>{description}</p>
      {to && <Link className="card-link" to={to}>{linkLabel || 'Explore →'}</Link>}
    </div>
  )
}

export default FeatureCard
