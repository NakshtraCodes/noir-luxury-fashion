export default function StatsBar({ onNavigatePage }) {
  const stats = [
    { number: '12+', label: 'Years of Craft', sub: 'Since 2014' },
    { number: '40K+', label: 'Happy Clients', sub: 'Across 28 countries' },
    { number: '100%', label: 'Ethical Sourcing', sub: 'Certified materials' },
    { number: '∞', label: 'Returns Policy', sub: 'On all orders' },
  ];

  return (
    <section id="about" className="stats-bar" aria-label="About NOIR">
      <div className="container">
        <div className="about-intro">
          <p className="section-eyebrow">The Maison</p>
          <h2 className="section-title">
            Quiet <em>Permanence</em>
          </h2>
          <p className="about-intro__copy">
            Founded in 2014, NOIR is dedicated to monochromatic restraint — garments sculpted in small runs from certified merino, double-faced wool, and liquid silk.
          </p>
          {onNavigatePage && (
            <button
              type="button"
              className="btn-ghost"
              style={{ marginTop: 'var(--space-lg)' }}
              onClick={() => onNavigatePage('/about')}
            >
              Read Our Story
            </button>
          )}
        </div>

        <div className="stats-grid">
          {stats.map((s) => (
            <div key={s.label} className="stat-item" aria-label={`${s.number} ${s.label}`}>
              <p className="stat-item__number" aria-hidden="true">{s.number}</p>
              <p className="stat-item__label">{s.label}</p>
              <p className="stat-item__sublabel">{s.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
