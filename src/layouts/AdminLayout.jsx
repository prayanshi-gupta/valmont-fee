import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import Logo from '../components/Logo.jsx'
import ThemeToggle from '../components/ThemeToggle.jsx'
import { useAuth } from '../context/AuthContext.jsx'

const NAV = [
  { to: '/admin', label: 'Overview', icon: '📊', end: true },
  { to: '/admin/applications', label: 'Tenant Applications', icon: '🏢' },
  { to: '/admin/lost-found', label: 'Lost & Found', icon: '🔎' },
  { to: '/admin/operations', label: 'Mall Operations', icon: '🛠' },
]

function AdminLayout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/')
  }

  return (
    <div className="dash-shell">
      <aside className="sidebar">
        <div className="sidebar-logo"><Logo />VALMONT</div>
        <p className="sidebar-section-label">Admin Console</p>
        <nav className="sidebar-nav">
          {NAV.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end} className={({ isActive }) => (isActive ? 'active' : '')}>
              <span>{item.icon}</span> {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-footer">
          <div className="sidebar-user" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            {user?.name || 'Mall Admin'}
            <ThemeToggle className="icon-btn" />
          </div>
          <button className="btn btn-ghost btn-sm btn-block" onClick={handleLogout}>Log out</button>
        </div>
      </aside>
      <main className="dash-main">
        <Outlet />
      </main>
    </div>
  )
}

export default AdminLayout
