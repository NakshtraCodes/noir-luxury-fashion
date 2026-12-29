import { useCart } from '../context/useCart';
import { products } from '../data/products';

export default function WishlistPage({ onNavigatePage }) {
  const { wishlist, toggleWishlist, updateWishlistSize, addItem } = useCart();

  const savedEntries = wishlist
    .map((entry) => {
      const product = products.find((p) => p.id === entry.id);
      return product ? { product, size: entry.size } : null;
    })
    .filter(Boolean);

  return (
    <div className="subpage">
      <section className="page-hero">
        <div className="container">
          <p className="section-eyebrow">Saved Pieces</p>
          <h1 className="page-hero__title">
            Your <em>Wishlist</em>
          </h1>
          <p className="page-hero__subtitle">
            {savedEntries.length === 0
              ? 'Pieces you save while browsing the collection will appear here.'
              : `${savedEntries.length} curated ${savedEntries.length === 1 ? 'piece' : 'pieces'} saved — adjust size anytime before moving to bag.`}
          </p>
        </div>
      </section>

      <section className="products-section" style={{ paddingTop: 'var(--space-2xl)' }}>
        <div className="container">
          {savedEntries.length === 0 ? (
            <div className="collections-empty">
              <p>Your wishlist is currently empty.</p>
              <button
                type="button"
                className="btn-primary"
                onClick={() => onNavigatePage('/collections')}
              >
                Explore Collection
              </button>
            </div>
          ) : (
            <div className="products-grid">
              {savedEntries.map(({ product, size }) => (
                <article key={product.id} className="product-card">
                  <div
                    className="product-card__image-wrap"
                    onClick={() => onNavigatePage(`/product/${product.id}`)}
                  >
                    <img src={product.image} alt={product.name} loading="lazy" />
                    {product.badge && (
                      <span className="product-card__badge">{product.badge}</span>
                    )}
                  </div>
                  <div className="product-card__info">
                    <p className="product-card__category">{product.category}</p>
                    <h3
                      className="product-card__name"
                      onClick={() => onNavigatePage(`/product/${product.id}`)}
                    >
                      {product.name}
                    </h3>
                    <p className="product-card__price" style={{ marginBottom: 'var(--space-md)' }}>
                      {product.originalPrice && (
                        <span className="original">₹{product.originalPrice}</span>
                      )}
                      ₹{product.price}
                    </p>

                    <div className="wishlist-size-picker">
                      <span className="wishlist-size-label">
                        Size: <strong>{size}</strong>
                      </span>
                      <div className="wishlist-size-pills" role="group" aria-label={`Select size for ${product.name}`}>
                        {product.sizes.map((s) => (
                          <button
                            key={s}
                            type="button"
                            className={`size-dot${size === s ? ' active' : ''}`}
                            aria-label={`Select size ${s}`}
                            aria-pressed={size === s}
                            onClick={() => updateWishlistSize(product.id, s)}
                          >
                            {s}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="wishlist-card-actions">
                      <button
                        type="button"
                        className="btn-primary"
                        style={{ flex: 1, justifyContent: 'center', padding: '0.75rem 1rem' }}
                        onClick={() => addItem(product, size)}
                      >
                        Add to Bag ({size})
                      </button>
                      <button
                        type="button"
                        className="btn-ghost"
                        style={{ padding: '0.75rem 1rem' }}
                        onClick={() => toggleWishlist(product.id, size)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
