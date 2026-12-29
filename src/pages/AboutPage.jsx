import StatsBar from '../components/StatsBar';

const PILLARS = [
  {
    num: '01',
    title: 'Monochromatic Discipline',
    body: 'Since 2014, NOIR has worked exclusively within black, ivory, and slate. Removing seasonal colour noise places full focus on tailoring, drape, and fabric integrity.',
  },
  {
    num: '02',
    title: 'Certified Natural Fibres',
    body: 'Every garment is cut from traceable merino wool, double-faced virgin wool, and pure silk charmeuse sourced from audited mills committed to low-impact dyeing.',
  },
  {
    num: '03',
    title: 'Small-Batch Production',
    body: 'We release numbered capsules rather than mass seasonal drops, eliminating deadstock waste while preserving atelier-level finishing on every seam.',
  },
];

const ATELIERS = [
  { city: 'New Delhi', space: 'Mehrauli Atelier', address: 'One Style Mile, Kalka Das Marg · Tue–Sun, 11:00–20:00' },
  { city: 'Mumbai', space: 'Kala Ghoda Gallery', address: 'Rampart Row, Fort · Daily, 11:00–20:30' },
  { city: 'London', space: 'Mayfair Salon', address: 'Mount Street, W1K · By appointment & walk-in' },
];

export default function AboutPage({ onNavigatePage }) {
  return (
    <div className="subpage">
      <section className="page-hero">
        <div className="container">
          <p className="section-eyebrow">Maison NOIR · Est. 2014</p>
          <h1 className="page-hero__title">
            Architecture of <em>Restraint</em>
          </h1>
          <p className="page-hero__subtitle">
            Luxury minimalism sculpted from shadow and light — built for wardrobes that outlast trends by decades.
          </p>
        </div>
      </section>

      <section className="about-pillars">
        <div className="container">
          <div className="about-pillars__grid">
            {PILLARS.map((p) => (
              <div key={p.num} className="about-pillar-card">
                <span className="about-pillar-card__num">{p.num}</span>
                <h2 className="about-pillar-card__title">{p.title}</h2>
                <p className="about-pillar-card__body">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <StatsBar />

      <section className="about-ateliers">
        <div className="container">
          <div className="section-header">
            <div className="section-header__text">
              <p className="section-eyebrow">Flagships</p>
              <h2 className="section-title">
                Our <em>Ateliers</em>
              </h2>
            </div>
            <button
              type="button"
              className="btn-primary"
              onClick={() => onNavigatePage('/collections')}
            >
              Shop Collection
            </button>
          </div>

          <div className="about-ateliers__grid">
            {ATELIERS.map((a) => (
              <div key={a.city} className="atelier-card">
                <p className="product-card__category">{a.city}</p>
                <h3 className="atelier-card__title">{a.space}</h3>
                <p className="atelier-card__addr">{a.address}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
