import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { contactUrl } from '../lib/whatsapp.js';

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/submit', label: 'Submit Order' },
  { to: '/submission-success', label: 'Find My Reward' },
  { to: '/terms', label: 'Terms' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="brand" aria-label="M.B Optics & Eye Care home">
          <span className="brand-mark">MB</span>
          <span className="brand-text">
            <strong>M.B OPTICS</strong>
            <small>&amp; Eye Care · Rewards</small>
          </span>
        </Link>

        <nav className={`main-nav ${open ? 'is-open' : ''}`} aria-label="Main navigation">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
            >
              {link.label}
            </NavLink>
          ))}
          <a href={contactUrl()} target="_blank" rel="noreferrer" className="nav-link nav-link-wa">
            WhatsApp
          </a>
        </nav>

        <div className="header-actions">
          <Link to="/admin" className="btn btn-outline btn-sm hide-mobile admin-header-btn">
            Admin
          </Link>
          <Link to="/submit" className="btn btn-primary btn-sm hide-mobile">
            Submit your order
          </Link>
          <button
            type="button"
            className="nav-toggle"
            aria-expanded={open}
            aria-label="Toggle navigation menu"
            onClick={() => setOpen((value) => !value)}
          >
            <span className={`nav-toggle-bar ${open ? 'open' : ''}`} />
            <span className={`nav-toggle-bar ${open ? 'open' : ''}`} />
          </button>
        </div>
      </div>
    </header>
  );
}
