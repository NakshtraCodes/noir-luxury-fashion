import ProductCard from './ProductCard';
import { products, categories, filterProducts } from '../data/products';

export default function ProductsSection({
  activeFilter,
  onFilterChange,
  onOpenProduct,
  onNavigatePage,
}) {
  const filtered = filterProducts(products, activeFilter);

  return (
    <section
      id="collections"
      className="products-section"
      aria-label="Our collections"
    >
      <div className="container">
        {/* Header */}
        <div className="section-header">
          <div className="section-header__text">
            <p className="section-eyebrow">
              {activeFilter === 'New Arrivals' ? 'Autumn / Winter 2026' : 'Curated for You'}
            </p>
            <h2 className="section-title">
              {activeFilter === 'New Arrivals' ? (
                <>New <em>Arrivals</em></>
              ) : (
                <>The <em>Collection</em></>
              )}
            </h2>
          </div>
          <button
            type="button"
            className="section-link"
            onClick={() => onNavigatePage('/collections')}
          >
            Full Catalogue ({products.length})
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Filter */}
        <div className="products-filter" role="tablist" aria-label="Filter products by category">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              id={`filter-${cat.toLowerCase().replace(/\s+/g, '-')}`}
              className={`filter-btn${activeFilter === cat ? ' active' : ''}`}
              onClick={() => onFilterChange(cat)}
              role="tab"
              aria-selected={activeFilter === cat}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="products-grid" role="list">
          {filtered.map((product) => (
            <div key={product.id} role="listitem">
              <ProductCard
                product={product}
                onOpenModal={onOpenProduct}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
