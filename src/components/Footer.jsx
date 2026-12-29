export default function Footer({ onSelectCategory, onNavigate, onOpenInfo }) {
  const shopLinks = [
    { label: 'New Arrivals', category: 'New Arrivals' },
    { label: 'Tops & Knitwear', category: 'Tops' },
    { label: 'Tailoring', category: 'Tailoring' },
    { label: 'Dresses', category: 'Dresses' },
    { label: 'Outerwear', category: 'Outerwear' },
    { label: 'Sale', category: 'Sale' },
  ];

  const infoLinks = [
    { label: 'Our Story', action: () => onNavigate('about') },
    { label: 'Sustainability', action: () => onNavigate('about') },
    { label: 'Craftsmanship', action: () => onNavigate('lookbook') },
    { label: 'Stockists', action: () => onOpenInfo('stockists') },
    { label: 'Press', action: () => onOpenInfo('press') },
  ];

  const supportLinks = [
    { label: 'Shipping & Returns', key: 'shipping-returns' },
    { label: 'Size Guide', key: 'size-guide' },
    { label: 'Care Guide', key: 'care-guide' },
    { label: 'Contact Us', key: 'contact' },
    { label: 'FAQ', key: 'faq' },
  ];

  return (
    <footer className="footer" role="contentinfo">
      <div className="container">
        <div className="footer__grid">
          {/* Brand */}
          <div className="footer__brand">
            <p className="footer__brand-name">NOIR</p>
            <p className="footer__brand-desc">
              Luxury minimalist fashion crafted for those who find beauty in restraint.
              Timeless pieces, enduring quality, zero compromise.
            </p>
            <div className="footer__socials" aria-label="Social media links">
              {[
                { label: 'IG', name: 'Instagram', href: 'https://instagram.com', id: 'social-instagram' },
                { label: 'X', name: 'X (Twitter)', href: 'https://x.com', id: 'social-twitter' },
                { label: 'FB', name: 'Facebook', href: 'https://facebook.com', id: 'social-facebook' },
                { label: 'PI', name: 'Pinterest', href: 'https://pinterest.com', id: 'social-pinterest' },
              ].map(({ label, name, href, id }) => (
                <a
                  key={id}
                  id={id}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer__social-link"
                  aria-label={name}
                >
                  {label}
                </a>
              ))}
            </div>
          </div>

          {/* Shop */}
          <div>
            <p className="footer__col-title">Shop</p>
            <ul className="footer__links">
              {shopLinks.map(({ label, category }) => (
                <li key={label}>
                  <a
                    href="#collections"
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectCategory(category);
                    }}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Info */}
          <div>
            <p className="footer__col-title">About</p>
            <ul className="footer__links">
              {infoLinks.map(({ label, action }) => (
                <li key={label}>
                  <a
                    href="#about"
                    onClick={(e) => {
                      e.preventDefault();
                      action();
                    }}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <p className="footer__col-title">Support</p>
            <ul className="footer__links">
              {supportLinks.map(({ label, key }) => (
                <li key={label}>
                  <a
                    href={`#${key}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onOpenInfo(key);
                    }}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="footer__bottom">
          <p className="footer__copyright">
            © 2026 NOIR. All rights reserved.
          </p>
          <nav className="footer__legal" aria-label="Legal links">
            <a href="#privacy" onClick={(e) => { e.preventDefault(); onOpenInfo('privacy'); }}>Privacy Policy</a>
            <a href="#terms" onClick={(e) => { e.preventDefault(); onOpenInfo('terms'); }}>Terms of Service</a>
            <a href="#cookies" onClick={(e) => { e.preventDefault(); onOpenInfo('cookies'); }}>Cookie Policy</a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
