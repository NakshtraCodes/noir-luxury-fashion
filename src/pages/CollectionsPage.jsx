import { useState, useMemo } from 'react';
import ProductCard from '../components/ProductCard';
import { products, categories, filterProducts } from '../data/products';

const SIZES = ['All Sizes', 'XS', 'S', 'M', 'L', 'XL'];

export default function CollectionsPage({
  initialFilter = 'All',
  onFilterChange,
  onOpenProduct,
  onOpenPage,
}) {
  const [selectedSize, setSelectedSize] = useState('All Sizes');
  const [sortBy, setSortBy] = useState('featured');

  const isNewArrivalsView = initialFilter === 'New Arrivals';

  const displayedProducts = useMemo(() => {
    let list = filterProducts(products, initialFilter);

    if (selectedSize !== 'All Sizes') {
      list = list.filter((p) => p.sizes.includes(selectedSize));
    }

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    if (sortBy === 'newest') {
      return [...list].sort((a, b) => Number(b.isNew) - Number(a.isNew));
    }
    return list;
  }, [initialFilter, selectedSize, sortBy]);

  return (
    <div className="subpage">
      <section className="page-hero">
        <div className="container">
          <p className="section-eyebrow">
            {isNewArrivalsView ? 'Autumn / Winter 2026' : 'Complete Archive'}
          </p>
          <h1 className="page-hero__title">
            {isNewArrivalsView ? (
              <>New <em>Arrivals</em></>
            ) : (
              <>The <em>Collection</em></>
            )}
          </h1>
          <p className="page-hero__subtitle">
            {isNewArrivalsView
              ? 'Just arrived from the studio — architectural tailoring, liquid silk, and winter-weight wool.'
              : 'Every silhouette in the current capsule, designed in strict monochrome for enduring wear.'}
          </p>
        </div>
      </section>

      <section className="products-section" style={{ paddingTop: 'var(--space-2xl)' }}>
        <div className="container">
          <div className="collections-toolbar">
            <div className="products-filter" style={{ marginBottom: 0 }} role="tablist" aria-label="Filter by category">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`filter-btn${initialFilter === cat ? ' active' : ''}`}
                  onClick={() => onFilterChange(cat)}
                  role="tab"
                  aria-selected={initialFilter === cat}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="collections-controls">
              <div className="size-filter-group" aria-label="Filter by size">
                {SIZES.map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    className={`size-filter-pill${selectedSize === sz ? ' active' : ''}`}
                    onClick={() => setSelectedSize(sz)}
                  >
                    {sz}
                  </button>
                ))}
              </div>

              <label className="sort-select-wrap">
                <span className="sr-only">Sort products</span>
                <select
                  className="sort-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  aria-label="Sort products"
                >
                  <option value="featured">Sort: Featured</option>
                  <option value="newest">Sort: Newest</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </label>
            </div>
          </div>

          <div className="collections-meta">
            <span>
              Showing {displayedProducts.length} of {products.length} pieces
            </span>
            {(initialFilter !== 'All' || selectedSize !== 'All Sizes') && (
              <button
                type="button"
                className="collections-reset-btn"
                onClick={() => {
                  onFilterChange('All');
                  setSelectedSize('All Sizes');
                  setSortBy('featured');
                }}
              >
                Reset Filters
              </button>
            )}
          </div>

          {displayedProducts.length === 0 ? (
            <div className="collections-empty">
              <p>No pieces match the current filter combination.</p>
              <button
                type="button"
                className="btn-ghost"
                onClick={() => {
                  onFilterChange('All');
                  setSelectedSize('All Sizes');
                }}
              >
                View All Pieces
              </button>
            </div>
          ) : (
            <div className="products-grid" role="list">
              {displayedProducts.map((product) => (
                <div key={product.id} role="listitem">
                  <ProductCard
                    product={product}
                    onOpenModal={(p) => onOpenPage ? onOpenPage(`/product/${p.id}`) : onOpenProduct(p)}
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
