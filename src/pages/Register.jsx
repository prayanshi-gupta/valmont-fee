import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { isRequired, isValidEmail, minLength } from '../utils/validation.js'

function Register() {
  const { registerCustomer } = useAuth()
  const navigate = useNavigate()

  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [banner, setBanner] = useState(null)

  function update(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  function validate() {
    const next = {}
    if (!isRequired(form.name)) next.name = 'Full name is required.'
    if (!isRequired(form.email)) next.email = 'Email is required.'
    else if (!isValidEmail(form.email)) next.email = 'Enter a valid email address.'
    if (!isRequired(form.password)) next.password = 'Password is required.'
    else if (!minLength(form.password, 6)) next.password = 'Password must be at least 6 characters.'
    if (form.confirm !== form.password) next.confirm = 'Passwords do not match.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  function handleSubmit(e) {
    e.preventDefault()
    setBanner(null)
    if (!validate()) return
    setLoading(true)
    registerCustomer(form)
      .then(() => {
        setBanner({ type: 'success', text: 'Account created! Redirecting to your dashboard…' })
        setTimeout(() => navigate('/customer'), 700)
      })
      .catch((err) => setBanner({ type: 'error', text: err.message }))
      .finally(() => setLoading(false))
  }

  return (
    <div className="auth-wrap">
      <form className="auth-card" onSubmit={handleSubmit} noValidate>
        <h2>Create your account</h2>
        <p className="sub">Join Valmont as a customer to explore stores, dining, and mall events.</p>

        {banner && <div className={`form-banner ${banner.type}`}>{banner.text}</div>}

        <div className="form-field">
          <label htmlFor="name">Full Name</label>
          <input
            id="name"
            className={`tf-input ${errors.name ? 'has-error' : ''}`}
            value={form.name}
            onChange={(e) => update('name', e.target.value)}
            placeholder="Your full name"
          />
          {errors.name && <p className="field-error">⚠ {errors.name}</p>}
        </div>

        <div className="form-field">
          <label htmlFor="r-email">Email</label>
          <input
            id="r-email"
            type="email"
            className={`tf-input ${errors.email ? 'has-error' : ''}`}
            value={form.email}
            onChange={(e) => update('email', e.target.value)}
            placeholder="you@example.com"
          />
          {errors.email && <p className="field-error">⚠ {errors.email}</p>}
        </div>

        <div className="form-row-2">
          <div className="form-field">
            <label htmlFor="r-password">Password</label>
            <input
              id="r-password"
              type="password"
              className={`tf-input ${errors.password ? 'has-error' : ''}`}
              value={form.password}
              onChange={(e) => update('password', e.target.value)}
              placeholder="Min. 6 characters"
            />
            {errors.password && <p className="field-error">⚠ {errors.password}</p>}
          </div>
          <div className="form-field">
            <label htmlFor="r-confirm">Confirm Password</label>
            <input
              id="r-confirm"
              type="password"
              className={`tf-input ${errors.confirm ? 'has-error' : ''}`}
              value={form.confirm}
              onChange={(e) => update('confirm', e.target.value)}
              placeholder="Repeat password"
            />
            {errors.confirm && <p className="field-error">⚠ {errors.confirm}</p>}
          </div>
        </div>

        <button type="submit" className="btn btn-brass btn-block" disabled={loading}>
          {loading ? 'Creating account…' : 'Create Account'}
        </button>

        <p className="auth-switch">
          Already have an account? <Link to="/login">Log in</Link>
        </p>
      </form>
    </div>
  )
}

export default Register
