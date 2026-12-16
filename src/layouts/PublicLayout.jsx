import { Outlet } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'

const LINKS = [
  { label: 'Home', to: '/', end: true },
  { label: 'Stores', to: '/customer/stores' },
  { label: 'Restaurants', to: '/customer/restaurants' },
  { label: 'Mall Map', to: '/customer/map' },
  { label: 'Lost & Found', to: '/customer/lost-found' },
  { label: 'Join as Tenant', to: '/tenant/apply' },
]

function PublicLayout() {
  return (
    <div className="app-shell">
      <Navbar links={LINKS} />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export default PublicLayout
