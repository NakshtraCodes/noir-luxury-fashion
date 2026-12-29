import { useCart } from '../context/useCart';
import { products } from '../data/products';

export default function WishlistPage({ onNavigatePage }) {
  const { wishlist, toggleWishlist, addItem } = useCart();
  const savedProducts = products.filter((p) => wishlist.includes(p.id));

  return (
    <div className="subpage">
      <section className="page-hero">
        <div className="container">
          <p className="section-eyebrow">Saved Pieces</p>
          <h1 className="page-hero__title">
            Your <em>Wishlist</em>
          </h1>
          <p className="page-hero__subtitle">
            {savedProducts.length === 0
              ? 'Pieces you save while browsing the collection will appear here.'
              : `${savedProducts.length} curated ${savedProducts.length === 1 ? 'piece' : 'pieces'} saved for later.`}
          </p>
        </div>
      </section>

      <section className="products-section" style={{ paddingTop: 'var(--space-2xl)' }}>
        <div className="container">
          {savedProducts.length === 0 ? (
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
              {savedProducts.map((product) => (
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
                    <h3 className="product-card__name">{product.name}</h3>
                    <p className="product-card__price" style={{ marginBottom: 'var(--space-md)' }}>
                      ₹{product.price}
                    </p>
                    <div className="wishlist-card-actions">
                      <button
                        type="button"
                        className="btn-primary"
                        style={{ flex: 1, justifyContent: 'center', padding: '0.75rem 1rem' }}
                        onClick={() => addItem(product, product.sizes.includes('M') ? 'M' : product.sizes[0])}
                      >
                        Add to Bag
                      </button>
                      <button
                        type="button"
                        className="btn-ghost"
                        style={{ padding: '0.75rem 1rem' }}
                        onClick={() => toggleWishlist(product.id)}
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
