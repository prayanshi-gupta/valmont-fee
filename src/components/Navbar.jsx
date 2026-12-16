import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import Logo from './Logo.jsx'
import ThemeToggle from './ThemeToggle.jsx'
import { useAuth } from '../context/AuthContext.jsx'

function Navbar({ links = [] }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [quickQuery, setQuickQuery] = useState('')
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const logoTo = !user ? '/' : user.role === 'customer' ? '/customer' : `/${user.role}`

  function handleLogout() {
    logout()
    navigate('/')
  }

  function handleQuickSearch(e) {
    e.preventDefault()
    const trimmed = quickQuery.trim()
    navigate(trimmed ? `/customer/stores?q=${encodeURIComponent(trimmed)}` : '/customer/stores')
    setQuickQuery('')
    setMenuOpen(false)
  }

  function renderLink(link) {
    if (link.hash) {
      return (
        <a key={link.label} href={link.hash} onClick={() => setMenuOpen(false)}>
          {link.label}
        </a>
      )
    }
    return (
      <NavLink
        key={link.label}
        to={link.to}
        end={link.end}
        className={({ isActive }) => (isActive ? 'active' : '')}
        onClick={() => setMenuOpen(false)}
      >
        {link.label}
      </NavLink>
    )
  }

  return (
    <>
      <header className="navbar">
        <Link className="navbar-logo" to={logoTo}>
          <Logo />
          <span className="navbar-brand-text">
            <span>VALMONT</span>
            <span className="navbar-brand-sub">Smart Mall Simulator</span>
          </span>
        </Link>

        <nav aria-label="Primary navigation">
          <ul className="navbar-links">
            {links.map((l) => (
              <li key={l.label}>{renderLink(l)}</li>
            ))}
          </ul>
        </nav>

        <div className="navbar-right">
          <form className="navbar-search" onSubmit={handleQuickSearch} role="search">
            <span className="search-icon" aria-hidden="true">🔍</span>
            <input
              type="text"
              value={quickQuery}
              onChange={(e) => setQuickQuery(e.target.value)}
              placeholder="Search at Valmont..."
              aria-label="Search stores at Valmont"
            />
          </form>

          <ThemeToggle />

          {user ? (
            <>
              <Link className="icon-btn" to="/customer/notifications" title="Notifications" aria-label="Notifications">
                🔔
              </Link>
              <button className="btn btn-ghost btn-sm" onClick={handleLogout}>Log out</button>
            </>
          ) : (
            <Link className="btn btn-brass btn-sm" to="/login">Login</Link>
          )}

          <button
            className="navbar-burger"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            ☰
          </button>
        </div>
      </header>

      {menuOpen && (
        <nav className="navbar-mobile-menu" aria-label="Mobile navigation">
          {links.map((l) => renderLink(l))}
        </nav>
      )}
    </>
  )
}

export default Navbar
