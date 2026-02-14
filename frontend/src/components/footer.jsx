import '../styles/footer.css';
import { HashLink } from 'react-router-hash-link';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-main">
        {/* Brand Column */}
        <div className="footer-brand">
          <h1 className="footer-logo">TripiGO.</h1>
        </div>

        {/* Column 1 */}
        <div className="footer-links">
          <ul>
            <li><HashLink smooth to="/#about">About</HashLink></li>
            <li><HashLink smooth to="/#contact">Contact</HashLink></li>
            <li><Link to="/signin">Sign in</Link></li>
            <li><Link to="/signup">Login</Link></li>
          </ul>
        </div>

        {/* Column 2 */}
        <div className="footer-links">
          <ul>
            <li><Link to="/attractions">Attractions</Link></li>
            <li><Link to="/destination">Destinations</Link></li>
            <li><Link to="/rental">Car rental</Link></li>
            <li><Link to="/booking">Booking</Link></li>
          </ul>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="footer-copyright">
        <p>2025 &copy; TripiGO</p>
      </div>
    </footer>
  );
};

export default Footer;