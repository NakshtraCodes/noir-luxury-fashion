import { useCallback, useEffect, useRef, useState } from 'react';
import { CartProvider } from './context/CartContext';
import { useCart } from './context/useCart';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Ticker from './components/Ticker';
import ProductsSection from './components/ProductsSection';
import EditorialSection from './components/EditorialSection';
import StatsBar from './components/StatsBar';
import Newsletter from './components/Newsletter';
import CartDrawer from './components/CartDrawer';
import Footer from './components/Footer';
import ProductModal from './components/ProductModal';
import SearchModal from './components/SearchModal';
import InfoModal from './components/InfoModal';

// Toast notification system
function ToastManager() {
  const { items } = useCart();
  const [toasts, setToasts] = useState([]);
  const prevCount = useRef(items.reduce((s, i) => s + i.qty, 0));

  useEffect(() => {
    const count = items.reduce((s, i) => s + i.qty, 0);
    if (count > prevCount.current) {
      const id = Date.now() + Math.random();
      setToasts((t) => [...t, { id, message: 'Added to Cart ✦' }]);
      setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 2200);
    }
    prevCount.current = count;
  }, [items]);

  return (
    <div className="toast-container" aria-live="polite" aria-atomic="true">
      {toasts.map((t) => (
        <div key={t.id} className="toast" role="status">
          {t.message}
        </div>
      ))}
    </div>
  );
}

function AppContent() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [activeSection, setActiveSection] = useState('top');
  const [modalProduct, setModalProduct] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [infoPageKey, setInfoPageKey] = useState(null);

  const scrollToElement = useCallback((id) => {
    if (id === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleSelectCategory = useCallback(
    (category) => {
      setActiveFilter(category);
      scrollToElement('collections');
    },
    [scrollToElement]
  );

  const handleNavigate = useCallback(
    (target) => {
      switch (target) {
        case 'collections':
          setActiveFilter('All');
          scrollToElement('collections');
          break;
        case 'new-arrivals':
          setActiveFilter('New Arrivals');
          scrollToElement('collections');
          break;
        case 'lookbook':
          scrollToElement('editorial');
          break;
        case 'about':
          scrollToElement('about');
          break;
        case 'top':
        default:
          scrollToElement('top');
          break;
      }
    },
    [scrollToElement]
  );

  // Scroll-spy to highlight the active header link
  useEffect(() => {
    const sections = [
      { id: 'about', nav: 'about' },
      { id: 'editorial', nav: 'lookbook' },
      { id: 'collections', nav: 'collections' },
      { id: 'top', nav: 'top' },
    ];

    const onScroll = () => {
      const offset = 180;
      for (const s of sections) {
        const el = document.getElementById(s.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= offset && rect.bottom > offset) {
          setActiveSection(s.nav);
          return;
        }
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="page-enter">
      <Navbar
        activeSection={activeSection}
        activeFilter={activeFilter}
        onNavigate={handleNavigate}
        onOpenSearch={() => setSearchOpen(true)}
      />
      <main>
        <Hero
          onShopCollection={() => handleNavigate('collections')}
          onViewLookbook={() => handleNavigate('lookbook')}
        />
        <Ticker />
        <ProductsSection
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
          onOpenProduct={setModalProduct}
        />
        <EditorialSection onSelectCategory={handleSelectCategory} />
        <StatsBar />
        <Newsletter />
      </main>
      <Footer
        onSelectCategory={handleSelectCategory}
        onNavigate={handleNavigate}
        onOpenInfo={setInfoPageKey}
      />
      <CartDrawer />
      {modalProduct && (
        <ProductModal
          product={modalProduct}
          onClose={() => setModalProduct(null)}
        />
      )}
      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectProduct={setModalProduct}
        onSelectCategory={handleSelectCategory}
      />
      <InfoModal
        pageKey={infoPageKey}
        onClose={() => setInfoPageKey(null)}
      />
      <ToastManager />
    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <AppContent />
    </CartProvider>
  );
}
