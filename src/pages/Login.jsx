import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

const roles = [
  { key: 'customer', label: 'Customer' },
  { key: 'admin', label: 'Admin' },
  { key: 'tenant', label: 'Tenant' },
]


const DEMO_EMAILS = [
  { email: 'customer@valmont.com', role: 'customer' },
  { email: 'admin@valmont.com', role: 'admin' },
  { email: 'aurelia@valmont.com', role: 'tenant' },
]

function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState('customer')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    if (!email || !password) {
      setError('Enter both an email and a password.')
      return
    }
    setError('')
    setLoading(true)
    login(email, password, role)
      .then((user) => {
        navigate(user.role === 'customer' ? '/customer' : `/${user.role}`)
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }

  return (
    <div className="auth-wrap">
      <form className="auth-card" onSubmit={handleSubmit}>
        <h2>Welcome back</h2>
        <p className="sub">Log in to your Valmont dashboard.</p>

        {error && <div className="form-banner error">{error}</div>}

        <div className="role-picker">
          {roles.map((r) => (
            <button type="button" key={r.key} className={`role-btn ${role === r.key ? 'active' : ''}`} onClick={() => setRole(r.key)}>
              {r.label}
            </button>
          ))}
        </div>

        <div className="form-field">
          <label htmlFor="email">Email</label>
          <input id="email" type="email" className="tf-input" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@valmont.com" />
        </div>

        <div className="form-field">
          <label htmlFor="password">Password</label>
          <input id="password" type="password" className="tf-input" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />
        </div>

        <button type="submit" className="btn btn-brass btn-block" disabled={loading}>
          {loading ? 'Checking…' : 'Login'}
        </button>

        <p className="auth-switch">
          New customer? <Link to="/register">Create an account</Link>
        </p>
        <p className="auth-switch">
          Want to rent a shop? <Link to="/tenant/apply">Apply as a Tenant</Link>
        </p>

        <div className="demo-accounts-panel">
          <p className="label">Demo accounts (any password works)</p>
          {DEMO_EMAILS.map((d) => (
            <button type="button" key={d.email} className="demo-account-chip" onClick={() => { setEmail(d.email); setRole(d.role) }}>
              {d.email} — {d.role}
            </button>
          ))}
        </div>
      </form>
    </div>
  )
}

export default Login
