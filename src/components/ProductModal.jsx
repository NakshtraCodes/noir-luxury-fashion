import { useState, useEffect } from 'react';
import { useCart } from '../context/useCart';

export default function ProductModal({ product, onClose, onViewFullPage }) {
  const { addItem, isWishlisted, getWishlistSize, toggleWishlist, updateWishlistSize } = useCart();
  const savedSize = getWishlistSize(product.id);
  const [selectedSize, setSelectedSize] = useState(
    savedSize || (product.sizes.includes('M') ? 'M' : product.sizes[0])
  );
  const wishlisted = isWishlisted(product.id);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const handleSelectSize = (size) => {
    setSelectedSize(size);
    if (wishlisted) {
      updateWishlistSize(product.id, size);
    }
  };

  const handleAdd = () => {
    addItem(product, selectedSize);
    onClose();
  };

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <div
      className="product-modal-overlay open"
      onClick={handleOverlayClick}
      role="dialog"
      aria-modal="true"
      aria-label={`Product details: ${product.name}`}
    >
      <div className="product-modal">
        {/* Product Image */}
        <img
          src={product.image}
          alt={product.name}
          className="product-modal__img"
        />

        {/* Content */}
        <div className="product-modal__content">
          {/* Close */}
          <button
            type="button"
            className="product-modal__close"
            onClick={onClose}
            aria-label="Close product modal"
            id="modal-close-btn"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>

          <div>
            <p className="product-modal__category">{product.category}</p>
            <h2 className="product-modal__name">{product.name}</h2>
          </div>

          <p className="product-modal__price">
            {product.originalPrice && (
              <span style={{ textDecoration: 'line-through', color: 'var(--mid-gray)', marginRight: '0.5rem', fontSize: '0.9rem' }}>
                ₹{product.originalPrice}
              </span>
            )}
            ₹{product.price}
          </p>

          <p className="product-modal__desc">{product.description}</p>

          {/* Size Select */}
          <div>
            <p className="size-select-label">Select Size — <span style={{ color: 'var(--white)' }}>{selectedSize}</span></p>
            <div className="size-options" role="group" aria-label="Size selection">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  className={`size-option${selectedSize === size ? ' active' : ''}`}
                  onClick={() => handleSelectSize(size)}
                  id={`size-${product.id}-${size}`}
                  aria-pressed={selectedSize === size}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Add to Cart + Wishlist + Full Page */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)', marginTop: 'auto' }}>
            <button
              type="button"
              className="modal-add-btn"
              onClick={handleAdd}
              id={`modal-add-${product.id}`}
            >
              Add to Cart ({selectedSize}) — ₹{product.price}
            </button>
            <button
              type="button"
              className={`pdp-wishlist-btn${wishlisted ? ' active' : ''}`}
              onClick={() => toggleWishlist(product.id, selectedSize)}
            >
              {wishlisted ? `Saved in Wishlist (${selectedSize}) ♥` : `Save to Wishlist (${selectedSize}) ♡`}
            </button>
            {onViewFullPage && (
              <button
                type="button"
                className="modal-fullpage-btn"
                onClick={() => {
                  onClose();
                  onViewFullPage(`/product/${product.id}`);
                }}
              >
                View Full Product Details →
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
