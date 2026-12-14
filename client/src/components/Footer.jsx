import { Link } from 'react-router-dom';
import { contactUrl } from '../lib/whatsapp.js';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <div className="brand brand-footer">
            <span className="brand-mark">MB</span>
            <span className="brand-text">
              <strong>M.B OPTICS</strong>
              <small>&amp; Eye Care</small>
            </span>
          </div>
          <p className="footer-text">
            Clear vision, honest advice and a little something extra for customers who share their
            genuine shopping experience with us.
          </p>
          <a className="footer-wa" href={contactUrl()} target="_blank" rel="noreferrer">
            WhatsApp: 83388 12219
          </a>
        </div>

        <div className="footer-col">
          <h4>Rewards</h4>
          <Link to="/">Rewards home</Link>
          <Link to="/submit">Submit an order</Link>
          <Link to="/submission-success">Find my reward</Link>
          <Link to="/terms">Rewards terms</Link>
        </div>

        <div className="footer-col">
          <h4>Company</h4>
          <Link to="/privacy">Privacy policy</Link>
          <Link to="/terms">Terms &amp; conditions</Link>
          <a href={contactUrl()} target="_blank" rel="noreferrer">
            Customer support
          </a>
          <Link to="/admin" className="footer-admin-link">
            Admin panel
          </Link>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>© {new Date().getFullYear()} M.B Optics &amp; Eye Care. All rights reserved.</p>
        <p className="footer-fine">
          This rewards programme is independently run by M.B Optics &amp; Eye Care. It is not
          sponsored, endorsed or administered by Amazon, Flipkart, Meesho or Myntra. Rewards are
          offered for verified participation, not for a specific star rating.
        </p>
      </div>
    </footer>
  );
}
