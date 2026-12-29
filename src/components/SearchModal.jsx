import { useState, useEffect, useRef } from 'react';
import { products, categories, filterProducts } from '../data/products';

export default function SearchModal({ isOpen, onClose, onSelectProduct, onSelectCategory }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    const timer = setTimeout(() => inputRef.current?.focus(), 60);
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const trimmed = query.trim().toLowerCase();
  const matches = trimmed
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(trimmed) ||
          p.category.toLowerCase().includes(trimmed) ||
          p.description.toLowerCase().includes(trimmed)
      )
    : filterProducts(products, 'New Arrivals');

  return (
    <div
      className="search-overlay open"
      onClick={(e) => e.target === e.currentTarget && onClose()}
      role="dialog"
      aria-modal="true"
      aria-label="Search collection"
    >
      <div className="search-modal">
        <div className="search-modal__header">
          <div className="search-modal__input-wrap">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
            <input
              ref={inputRef}
              id="search-input"
              type="search"
              className="search-modal__input"
              placeholder="Search coats, tailoring, silk dress..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search products"
            />
          </div>
          <button
            type="button"
            className="search-modal__close"
            onClick={onClose}
            aria-label="Close search"
            id="search-close-btn"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="search-modal__chips" aria-label="Quick category shortcuts">
          {categories.filter((c) => c !== 'All').map((cat) => (
            <button
              key={cat}
              type="button"
              className="search-chip"
              onClick={() => {
                onSelectCategory(cat);
                onClose();
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="search-modal__body">
          <p className="search-modal__label">
            {trimmed ? `${matches.length} Result${matches.length === 1 ? '' : 's'}` : 'New Arrivals & Highlights'}
          </p>

          {matches.length === 0 ? (
            <p className="search-modal__empty">
              No pieces matched “{query}”. Try searching for wool, blazer, silk, or trousers.
            </p>
          ) : (
            <div className="search-results">
              {matches.map((product) => (
                <button
                  key={product.id}
                  type="button"
                  className="search-result"
                  onClick={() => {
                    onClose();
                    onSelectProduct(product);
                  }}
                >
                  <img src={product.image} alt={product.name} className="search-result__img" />
                  <div className="search-result__info">
                    <span className="search-result__cat">{product.category}</span>
                    <span className="search-result__name">{product.name}</span>
                    <span className="search-result__price">₹{product.price}</span>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
