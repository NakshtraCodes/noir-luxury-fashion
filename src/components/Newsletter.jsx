import { useState } from 'react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
      setEmail('');
    }
  };

  return (
    <section className="newsletter-section" aria-label="Newsletter signup">
      <div className="container">
        <p className="section-eyebrow" style={{ justifyContent: 'center', marginBottom: '1rem' }}>
          Stay in the Loop
        </p>

        <h2 className="newsletter-title">
          Join the <em style={{ fontStyle: 'italic', color: 'var(--silver)' }}>Inner Circle</em>
        </h2>

        <p className="newsletter-subtitle">
          Be first to know about new collections, private sales, and exclusive editorial content.
        </p>

        {submitted ? (
          <p
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1.2rem',
              color: 'var(--silver)',
              letterSpacing: '0.05em',
            }}
            aria-live="polite"
          >
            Welcome to NOIR. ✦
          </p>
        ) : (
          <form className="newsletter-form" onSubmit={handleSubmit} noValidate>
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              className="newsletter-input"
              placeholder="Your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
            />
            <button
              type="submit"
              id="newsletter-submit-btn"
              className="newsletter-btn"
            >
              Subscribe
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
