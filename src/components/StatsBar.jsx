import { useEffect, useRef, useState } from 'react';

const STATS = [
  { target: 12, suffix: '+', label: 'Years of Craft', sub: 'Since 2014' },
  { target: 40, suffix: 'K+', label: 'Happy Clients', sub: 'Across 28 countries' },
  { target: 100, suffix: '%', label: 'Ethical Sourcing', sub: 'Certified materials' },
  { target: null, display: '∞', label: 'Returns Policy', sub: 'On all orders' },
];

export default function StatsBar({ onNavigatePage }) {
  const sectionRef = useRef(null);
  const [hasAnimated, setHasAnimated] = useState(false);
  const [counts, setCounts] = useState(() => STATS.map((s) => (s.target !== null ? 0 : s.display)));

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || hasAnimated) return;

    const startAnimation = () => {
      setHasAnimated(true);
      const duration = 1400;
      const startTime = performance.now();

      const tick = (now) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);

        setCounts(
          STATS.map((s) => {
            if (s.target === null) return s.display;
            return Math.round(s.target * eased);
          })
        );

        if (progress < 1) {
          requestAnimationFrame(tick);
        }
      };

      requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          startAnimation();
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [hasAnimated]);

  return (
    <section ref={sectionRef} id="about" className="stats-bar" aria-label="About NOIR">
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
          {STATS.map((s, idx) => {
            const valueText =
              s.target === null ? s.display : `${counts[idx]}${s.suffix}`;
            return (
              <div
                key={s.label}
                className={`stat-item${hasAnimated ? ' stat-item--visible' : ''}`}
                aria-label={`${s.target ?? s.display}${s.suffix ?? ''} ${s.label}`}
              >
                <p className="stat-item__number" aria-hidden="true">
                  {valueText}
                </p>
                <p className="stat-item__label">{s.label}</p>
                <p className="stat-item__sublabel">{s.sub}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
