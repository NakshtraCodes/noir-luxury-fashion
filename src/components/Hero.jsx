export default function Hero({ onShopCollection, onViewLookbook }) {
  return (
    <section id="top" className="hero" aria-label="Hero banner">
      {/* Background image */}
      <img
        src="/hero.jpg"
        alt="NOIR luxury fashion editorial — flowing white silk dress"
        className="hero__bg"
        loading="eager"
        fetchPriority="high"
      />

      {/* Gradient overlay */}
      <div className="hero__overlay" aria-hidden="true" />

      {/* Content */}
      <div className="hero__content">
        <p className="hero__eyebrow">Autumn / Winter 2026</p>

        <h1 className="hero__title">
          Dressed <br />
          <em>in Silence</em>
        </h1>

        <p className="hero__subtitle">
          A collection for those who speak through the language of form.
          Luxury minimalism, sculpted from shadow and light.
        </p>

        <div className="hero__actions">
          <a
            href="#collections"
            id="shop-collection-btn"
            className="btn-primary"
            onClick={(e) => {
              e.preventDefault();
              onShopCollection();
            }}
          >
            Shop Collection
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
          <a
            href="#editorial"
            id="view-lookbook-btn"
            className="btn-ghost"
            onClick={(e) => {
              e.preventDefault();
              onViewLookbook();
            }}
          >
            View Lookbook
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#collections"
        className="hero__scroll-indicator"
        aria-label="Scroll to collections"
        onClick={(e) => {
          e.preventDefault();
          onShopCollection();
        }}
      >
        <div className="hero__scroll-line" />
        <span>Scroll</span>
      </a>
    </section>
  );
}
