import { Link } from 'react-router-dom'
import Logo from './Logo.jsx'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div className="footer-col">
          <div className="footer-brand"><Logo />VALMONT</div>
          <p>The smart mall operating platform connecting customers, stores, dining, and mall management in one cohesive experience.</p>
        </div>
        <div className="footer-col">
          <h4>Explore</h4>
          <ul>
            <li><Link to="/customer">Customer Home</Link></li>
            <li><Link to="/customer/stores">Store Directory</Link></li>
            <li><Link to="/customer/restaurants">Restaurants &amp; Menus</Link></li>
            <li><Link to="/customer/offers">Exclusive Offers</Link></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Mall Services</h4>
          <ul>
            <li><Link to="/customer/map">Mall Map</Link></li>
            <li><Link to="/customer/lost-found">Lost &amp; Found</Link></li>
            <li><Link to="/customer/events">Events</Link></li>
            <li><Link to="/tenant/apply">Join as a Tenant</Link></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Valmont Galleria</h4>
          <p>Main Atrium, Demo Plaza<br />Open Daily: 10:00 AM – 10:00 PM<br />hello@valmontgalleria.example</p>
          <div className="footer-social">
            <a href="#top" aria-label="Instagram">IG</a>
            <a href="#top" aria-label="Facebook">FB</a>
            <a href="#top" aria-label="X / Twitter">X</a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        © {new Date().getFullYear()} VALMONT — Smart Mall Simulator
      </div>
    </footer>
  )
}

export default Footer
