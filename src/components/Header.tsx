import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Logo } from './Logo';
import { Icon } from './Icon';

const links = [
  { label: 'How it works', to: '/#how-it-works' },
  { label: 'Features', to: '/#features' },
  { label: 'Safety', to: '/safety' },
  { label: 'Premium', to: '/#premium' },
  { label: 'Help', to: '/support' },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen);
    return () => document.body.classList.remove('menu-open');
  }, [menuOpen]);

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container site-header__inner">
        <Logo onClick={() => setMenuOpen(false)} />

        <nav className="site-nav" aria-label="Main navigation">
          {links.map((link) => (
            <Link key={link.to} to={link.to} className="site-nav__link">
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="site-header__actions">
          <NavLink to="/sign-in" className="btn btn--ghost btn--sm">
            Sign in
          </NavLink>
          <Link to="/sign-up" className="btn btn--primary btn--sm">
            Join free
            <Icon name="arrow-right" size={16} />
          </Link>
          <button
            type="button"
            className="menu-toggle"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <Icon name={menuOpen ? 'close' : 'menu'} size={22} />
          </button>
        </div>
      </div>

      <div id="mobile-menu" className={`mobile-menu ${menuOpen ? 'is-open' : ''}`}>
        <nav className="container mobile-menu__inner" aria-label="Mobile navigation">
          {links.map((link) => (
            <Link key={link.to} to={link.to} className="mobile-menu__link">
              {link.label}
              <Icon name="arrow-up-right" size={18} />
            </Link>
          ))}
          <div className="mobile-menu__actions">
            <Link to="/sign-in" className="btn btn--outline btn--full">
              Sign in
            </Link>
            <Link to="/sign-up" className="btn btn--primary btn--full">
              Create free account
              <Icon name="arrow-right" size={17} />
            </Link>
          </div>
          <p className="mobile-menu__note">Free to join · 18+ only · Made in Kenya</p>
        </nav>
      </div>
    </header>
  );
}
