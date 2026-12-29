import { useState, useEffect } from 'react';
import { useCart } from '../context/useCart';

const NAV_ITEMS = [
  { id: 'collections', label: 'Collections', href: '#collections' },
  { id: 'new-arrivals', label: 'New Arrivals', href: '#collections' },
  { id: 'lookbook', label: 'Lookbook', href: '#editorial' },
  { id: 'about', label: 'About', href: '#about' },
];

export default function Navbar({
  activeSection,
  activeFilter,
  onNavigate,
  onOpenSearch,
}) {
  const { count, setIsOpen } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    if (!mobileOpen) return () => { document.body.style.overflow = ''; };

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const isNavActive = (itemId) => {
    if (itemId === 'new-arrivals') {
      return activeSection === 'collections' && activeFilter === 'New Arrivals';
    }
    if (itemId === 'collections') {
      return activeSection === 'collections' && activeFilter !== 'New Arrivals';
    }
    return activeSection === itemId;
  };

  const handleNavClick = (e, itemId) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(itemId);
  };

  return (
    <>
      <nav className={`navbar${scrolled ? ' scrolled' : ''}`} role="navigation" aria-label="Main navigation">
        {/* Logo */}
        <a
          href="#top"
          className="navbar__logo"
          aria-label="NOIR home"
          onClick={(e) => handleNavClick(e, 'top')}
        >
          NOIR
        </a>

        {/* Desktop nav */}
        <ul className="navbar__nav">
          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <a
                href={item.href}
                className={isNavActive(item.id) ? 'active' : ''}
                onClick={(e) => handleNavClick(e, item.id)}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Actions */}
        <div className="navbar__actions">
          {/* Search */}
          <button
            id="search-btn"
            type="button"
            className="navbar__icon-btn"
            aria-label="Search collection"
            onClick={onOpenSearch}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
          </button>

          {/* Cart */}
          <button
            id="cart-btn"
            type="button"
            className="navbar__icon-btn"
            aria-label={`Cart (${count} items)`}
            onClick={() => setIsOpen(true)}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
            {count > 0 && (
              <span className="navbar__cart-badge" aria-live="polite">{count}</span>
            )}
          </button>

          {/* Mobile hamburger */}
          <button
            id="mobile-menu-btn"
            type="button"
            className={`navbar__mobile-toggle${mobileOpen ? ' open' : ''}`}
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <ul className={`mobile-menu${mobileOpen ? ' open' : ''}`} role="menu">
        {NAV_ITEMS.map((item) => (
          <li key={item.id} role="none">
            <a
              href={item.href}
              role="menuitem"
              className={isNavActive(item.id) ? 'active' : ''}
              onClick={(e) => handleNavClick(e, item.id)}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}
