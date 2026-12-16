import { Link, Outlet } from 'react-router-dom'
import Logo from '../components/Logo.jsx'
import ThemeToggle from '../components/ThemeToggle.jsx'

function AuthLayout() {
  return (
    <div className="app-shell">
      <header className="navbar">
        <Link className="navbar-logo" to="/">
          <Logo />
          <span className="navbar-brand-text">
            <span>VALMONT</span>
            <span className="navbar-brand-sub">Smart Mall Simulator</span>
          </span>
        </Link>
        <div className="navbar-right">
          <ThemeToggle />
          <Link className="btn btn-ghost btn-sm" to="/">Back to Home</Link>
        </div>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  )
}

export default AuthLayout
