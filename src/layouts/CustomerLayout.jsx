import { Outlet } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'

const LINKS = [
  { label: 'Home', to: '/customer', end: true },
  { label: 'Stores', to: '/customer/stores' },
  { label: 'Restaurants', to: '/customer/restaurants' },
  { label: 'Mall Map', to: '/customer/map' },
  { label: 'Offers', to: '/customer/offers' },
  { label: 'Lost & Found', to: '/customer/lost-found' },
  { label: 'Saved', to: '/customer/saved' },
]

function CustomerLayout() {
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

export default CustomerLayout
