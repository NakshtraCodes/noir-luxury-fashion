import { useState } from 'react';
import { products } from '../data/products';
import { useCart } from '../context/useCart';
import ProductCard from '../components/ProductCard';

export default function ProductDetailPage({
  productId,
  onNavigatePage,
  onOpenInfo,
}) {
  const product = products.find((p) => p.id === Number(productId)) || products[0];
  const { addItem, isWishlisted, getWishlistSize, toggleWishlist, updateWishlistSize } = useCart();
  const savedSize = getWishlistSize(product.id);
  const [selectedSize, setSelectedSize] = useState(
    savedSize || (product.sizes.includes('M') ? 'M' : product.sizes[0])
  );
  const [activeTab, setActiveTab] = useState('fabric');

  const wishlisted = isWishlisted(product.id);
  const related = products.filter((p) => p.id !== product.id).slice(0, 3);

  const handleSelectSize = (size) => {
    setSelectedSize(size);
    if (wishlisted) {
      updateWishlistSize(product.id, size);
    }
  };

  return (
    <div className="subpage">
      <div className="container">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigatePage('/');
            }}
          >
            Home
          </a>
          <span aria-hidden="true">/</span>
          <a
            href="/collections"
            onClick={(e) => {
              e.preventDefault();
              onNavigatePage('/collections');
            }}
          >
            Collections
          </a>
          <span aria-hidden="true">/</span>
          <span>{product.name}</span>
        </nav>

        <div className="pdp-grid">
          <div className="pdp-media">
            <img src={product.image} alt={product.name} className="pdp-media__img" />
            {product.badge && <span className="product-card__badge">{product.badge}</span>}
          </div>

          <div className="pdp-info">
            <p className="product-modal__category">
              {product.category} · {product.sku || `NR-0${product.id}`}
            </p>
            <h1 className="pdp-title">{product.name}</h1>

            <p className="pdp-price">
              {product.originalPrice && (
                <span className="original">₹{product.originalPrice}</span>
              )}
              ₹{product.price}
            </p>

            <p className="pdp-desc">{product.description}</p>

            <div className="pdp-size-block">
              <div className="pdp-size-header">
                <p className="size-select-label" style={{ marginBottom: 0 }}>
                  Select Size — <span style={{ color: 'var(--white)' }}>{selectedSize}</span>
                </p>
                <button
                  type="button"
                  className="pdp-size-guide-btn"
                  onClick={() => onOpenInfo('size-guide')}
                >
                  Size Guide
                </button>
              </div>
              <div className="size-options" role="group" aria-label="Size selection">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    className={`size-option${selectedSize === size ? ' active' : ''}`}
                    onClick={() => handleSelectSize(size)}
                    aria-pressed={selectedSize === size}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className="pdp-actions">
              <button
                type="button"
                className="modal-add-btn"
                onClick={() => addItem(product, selectedSize)}
              >
                Add to Bag ({selectedSize}) — ₹{product.price}
              </button>
              <button
                type="button"
                className={`pdp-wishlist-btn${wishlisted ? ' active' : ''}`}
                onClick={() => toggleWishlist(product.id, selectedSize)}
              >
                {wishlisted ? `Saved in Wishlist (${selectedSize}) ♥` : `Save to Wishlist (${selectedSize}) ♡`}
              </button>
            </div>

            <div className="pdp-tabs">
              <div className="pdp-tab-buttons" role="tablist">
                {[
                  { id: 'fabric', label: 'Composition' },
                  { id: 'fit', label: 'Fit & Drape' },
                  { id: 'care', label: 'Care & Shipping' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={activeTab === tab.id}
                    className={`pdp-tab-btn${activeTab === tab.id ? ' active' : ''}`}
                    onClick={() => setActiveTab(tab.id)}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
              <div className="pdp-tab-panel">
                {activeTab === 'fabric' && (
                  <p>{product.fabric || '100% certified natural luxury fibres woven in small studio batches.'}</p>
                )}
                {activeTab === 'fit' && (
                  <p>{product.fit || 'Architectural tailored silhouette. Take your normal size for intended drape.'}</p>
                )}
                {activeTab === 'care' && (
                  <p>{product.care || 'Specialist dry clean or cold gentle hand wash. Complimentary shipping on orders over ₹5,000.'}</p>
                )}
              </div>
            </div>
          </div>
        </div>

        <section className="pdp-related" aria-label="Related pieces">
          <div className="section-header">
            <div className="section-header__text">
              <p className="section-eyebrow">Complete the Silhouette</p>
              <h2 className="section-title">
                Pair <em>With</em>
              </h2>
            </div>
          </div>
          <div className="products-grid">
            {related.map((item) => (
              <ProductCard
                key={item.id}
                product={item}
                onOpenModal={(p) => onNavigatePage(`/product/${p.id}`)}
              />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
