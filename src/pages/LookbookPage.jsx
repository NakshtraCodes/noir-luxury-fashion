import { products } from '../data/products';

const CHAPTERS = [
  {
    number: '01',
    season: 'Evening Wear',
    title: 'Dressed in Silence',
    quote: 'When colour steps aside, proportion becomes the entire language.',
    copy: 'Floor-length liquid silk and sculptural monochrome tailoring photographed under directional studio light.',
    image: '/hero.jpg',
    productId: 5,
    cta: 'Shop Silk Slip Dress',
  },
  {
    number: '02',
    season: 'Power Dressing',
    title: 'The Art of Authority',
    quote: 'Precision seams, sharp shoulders, and deliberate negative space.',
    copy: 'Heavyweight wool-blend suiting cut to hold its architectural line from morning studio meetings to evening openings.',
    image: '/p4.jpg',
    productId: 4,
    cta: 'Shop Power Blazer',
  },
  {
    number: '03',
    season: 'Outerwear',
    title: 'A Study in Stillness',
    quote: 'Winter armour sculpted from double-faced virgin wool.',
    copy: 'Clean mandarin collars and hidden plackets remove every unnecessary detail, leaving pure silhouette.',
    image: '/p2.jpg',
    productId: 2,
    cta: 'Shop Structured Wool Coat',
  },
  {
    number: '04',
    season: 'Movement',
    title: 'Fluid Geometry',
    quote: 'Weightless crepe and ultra-fine merino built for motion.',
    copy: 'High-waisted wide-leg trousers paired with foundational knitwear for effortless everyday composure.',
    image: '/p3.jpg',
    productId: 3,
    cta: 'Shop Wide-Leg Trousers',
  },
];

export default function LookbookPage({ onNavigatePage }) {
  return (
    <div className="subpage">
      <section className="page-hero">
        <div className="container">
          <p className="section-eyebrow">Editorial Archive · AW26</p>
          <h1 className="page-hero__title">
            The <em>Lookbook</em>
          </h1>
          <p className="page-hero__subtitle">
            Four visual chapters exploring shadow, texture, and monochromatic form across our Autumn / Winter 2026 collection.
          </p>
        </div>
      </section>

      <section className="lookbook-chapters">
        <div className="container">
          {CHAPTERS.map((ch, idx) => {
            const product = products.find((p) => p.id === ch.productId);
            return (
              <article
                key={ch.number}
                className={`lookbook-chapter${idx % 2 === 1 ? ' reverse' : ''}`}
              >
                <div className="lookbook-chapter__media">
                  <img src={ch.image} alt={ch.title} loading="lazy" />
                </div>
                <div className="lookbook-chapter__content">
                  <p className="section-eyebrow">
                    Chapter {ch.number} · {ch.season}
                  </p>
                  <h2 className="lookbook-chapter__title">{ch.title}</h2>
                  <blockquote className="lookbook-chapter__quote">“{ch.quote}”</blockquote>
                  <p className="lookbook-chapter__copy">{ch.copy}</p>
                  {product && (
                    <div className="lookbook-chapter__piece">
                      <span>Featured Piece: {product.name} — ₹{product.price}</span>
                    </div>
                  )}
                  <div className="lookbook-chapter__actions">
                    <button
                      type="button"
                      className="btn-primary"
                      onClick={() => onNavigatePage(`/product/${ch.productId}`)}
                    >
                      {ch.cta}
                    </button>
                    <button
                      type="button"
                      className="btn-ghost"
                      onClick={() => onNavigatePage('/collections')}
                    >
                      Full Collection
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
