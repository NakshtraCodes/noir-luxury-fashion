import { useState } from 'react';
import { useCart } from '../context/useCart';

export default function ProductCard({ product, onOpenModal }) {
  const { addItem, isWishlisted, getWishlistSize, toggleWishlist, updateWishlistSize } = useCart();
  const savedSize = getWishlistSize(product.id);
  const [quickSize, setQuickSize] = useState(
    savedSize || (product.sizes.includes('M') ? 'M' : product.sizes[0])
  );

  const wishlisted = isWishlisted(product.id);
  const activeSize = wishlisted && savedSize ? savedSize : quickSize;

  const handleQuickAdd = (e) => {
    e.stopPropagation();
    addItem(product, activeSize);
  };

  const handleWishlist = (e) => {
    e.stopPropagation();
    toggleWishlist(product.id, activeSize);
  };

  const handleSizeSelect = (e, size) => {
    e.stopPropagation();
    setQuickSize(size);
    if (wishlisted) {
      updateWishlistSize(product.id, size);
    }
  };

  return (
    <article
      className="product-card"
      onClick={() => onOpenModal(product)}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpenModal(product);
        }
      }}
      aria-label={`${product.name} — ₹${product.price}`}
      role="button"
    >
      {/* Image */}
      <div className="product-card__image-wrap">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
        />

        {/* Badge */}
        {product.badge && (
          <span className="product-card__badge">{product.badge}</span>
        )}

        {/* Wishlist */}
        <button
          type="button"
          className={`product-card__wishlist${wishlisted ? ' active' : ''}`}
          onClick={handleWishlist}
          aria-label={wishlisted ? 'Remove from wishlist' : `Save ${product.name} size ${activeSize} to wishlist`}
          aria-pressed={wishlisted}
          id={`wishlist-${product.id}`}
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill={wishlisted ? 'currentColor' : 'none'}
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </button>

        {/* Quick add */}
        <button
          type="button"
          className="product-card__quick-add"
          onClick={handleQuickAdd}
          id={`quick-add-${product.id}`}
          aria-label={`Quick add ${product.name} size ${activeSize} to cart`}
        >
          + Add to Cart ({activeSize})
        </button>
      </div>

      {/* Info */}
      <div className="product-card__info">
        <p className="product-card__category">{product.category}</p>
        <h3 className="product-card__name">{product.name}</h3>
        <div className="product-card__meta">
          <p className="product-card__price">
            {product.originalPrice && (
              <span className="original">₹{product.originalPrice}</span>
            )}
            ₹{product.price}
          </p>
          <div className="product-card__sizes" aria-label="Available sizes">
            {product.sizes.map((s) => (
              <button
                key={s}
                type="button"
                className={`size-dot${activeSize === s ? ' active' : ''}`}
                aria-label={`Select size ${s}`}
                aria-pressed={activeSize === s}
                onClick={(e) => handleSizeSelect(e, s)}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
