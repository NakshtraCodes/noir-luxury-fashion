export default function EditorialSection({ onSelectCategory, onNavigatePage }) {
  const panels = [
    {
      id: 'panel-dresses',
      image: '/p5.jpg',
      eyebrow: 'Evening Wear',
      title: 'Dressed for the Night',
      cta: 'Explore Dresses',
      category: 'Dresses',
    },
    {
      id: 'panel-tailoring',
      image: '/p4.jpg',
      eyebrow: 'Power Dressing',
      title: 'The Art of Authority',
      cta: 'Shop Tailoring',
      category: 'Tailoring',
    },
    {
      id: 'panel-outerwear',
      image: '/p2.jpg',
      eyebrow: 'Outerwear',
      title: 'A Study in Stillness',
      cta: 'Shop Coats',
      category: 'Outerwear',
    },
  ];

  return (
    <section id="editorial" className="editorial-section" aria-label="Editorial collections">
      <div className="container">
        <div className="section-header">
          <div className="section-header__text">
            <p className="section-eyebrow">The Edit</p>
            <h2 className="section-title">
              Styled <em>Stories</em>
            </h2>
          </div>
          {onNavigatePage && (
            <button
              type="button"
              className="section-link"
              onClick={() => onNavigatePage('/lookbook')}
            >
              Full Lookbook
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </button>
          )}
        </div>

        <div className="editorial-grid">
          {panels.map((panel) => (
            <article
              key={panel.id}
              className="editorial-panel"
              id={panel.id}
              tabIndex={0}
              role="button"
              aria-label={`${panel.title} — ${panel.cta}`}
              onClick={() => onSelectCategory(panel.category)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectCategory(panel.category);
                }
              }}
            >
              <img
                src={panel.image}
                alt={panel.title}
                className="editorial-panel__img"
                loading="lazy"
              />
              <div className="editorial-panel__overlay" aria-hidden="true" />
              <div className="editorial-panel__content">
                <p className="editorial-panel__eyebrow">{panel.eyebrow}</p>
                <h3 className="editorial-panel__title">{panel.title}</h3>
                <span className="editorial-panel__cta">
                  {panel.cta}
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
