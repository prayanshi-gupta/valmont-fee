import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <div className="not-found-wrap">
      <p className="code">404</p>
      <h1 style={{ fontSize: 28, marginBottom: 10 }}>This corridor doesn't lead anywhere</h1>
      <p style={{ color: 'var(--text-dim)', marginBottom: 24 }}>The page you're looking for isn't part of Valmont Galleria.</p>
      <Link className="btn btn-brass" to="/">Back to Home</Link>
    </div>
  )
}

export default NotFound
