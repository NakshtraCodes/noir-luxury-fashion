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
import CollectionsPage from './pages/CollectionsPage';
import ProductDetailPage from './pages/ProductDetailPage';
import LookbookPage from './pages/LookbookPage';
import AboutPage from './pages/AboutPage';
import WishlistPage from './pages/WishlistPage';
import CheckoutPage from './pages/CheckoutPage';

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
  const [currentPath, setCurrentPath] = useState(() => window.location.pathname || '/');
  const [activeFilter, setActiveFilter] = useState('All');
  const [activeSection, setActiveSection] = useState('top');
  const [modalProduct, setModalProduct] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [infoPageKey, setInfoPageKey] = useState(null);

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(window.location.pathname || '/');
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigatePage = useCallback((path) => {
    if (path !== window.location.pathname) {
      window.history.pushState({}, '', path);
    }
    setCurrentPath(path);
    if (path === '/new-arrivals') {
      setActiveFilter('New Arrivals');
    } else if (path === '/collections') {
      setActiveFilter((prev) => (prev === 'New Arrivals' ? 'All' : prev));
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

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
      if (currentPath === '/') {
        scrollToElement('collections');
      } else {
        navigatePage(category === 'New Arrivals' ? '/new-arrivals' : '/collections');
      }
    },
    [currentPath, navigatePage, scrollToElement]
  );

  const handleNavigate = useCallback(
    (target) => {
      if (target === 'top') {
        if (currentPath !== '/') {
          navigatePage('/');
        } else {
          scrollToElement('top');
        }
        return;
      }

      if (currentPath === '/') {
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
          default:
            scrollToElement('top');
            break;
        }
      } else {
        switch (target) {
          case 'collections':
            setActiveFilter('All');
            navigatePage('/collections');
            break;
          case 'new-arrivals':
            setActiveFilter('New Arrivals');
            navigatePage('/new-arrivals');
            break;
          case 'lookbook':
            navigatePage('/lookbook');
            break;
          case 'about':
            navigatePage('/about');
            break;
          default:
            navigatePage('/');
            break;
        }
      }
    },
    [currentPath, navigatePage, scrollToElement]
  );

  // Scroll-spy on home page to highlight the active header link
  useEffect(() => {
    if (currentPath !== '/') return;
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
  }, [currentPath]);

  const renderMain = () => {
    if (currentPath === '/collections' || currentPath === '/new-arrivals') {
      return (
        <CollectionsPage
          initialFilter={currentPath === '/new-arrivals' ? 'New Arrivals' : activeFilter}
          onFilterChange={(cat) => {
            setActiveFilter(cat);
            if (currentPath === '/new-arrivals' && cat !== 'New Arrivals') {
              window.history.replaceState({}, '', '/collections');
              setCurrentPath('/collections');
            }
          }}
          onOpenProduct={setModalProduct}
          onOpenPage={navigatePage}
        />
      );
    }

    if (currentPath.startsWith('/product/')) {
      const productId = currentPath.replace('/product/', '');
      return (
        <ProductDetailPage
          key={productId}
          productId={productId}
          onNavigatePage={navigatePage}
          onOpenInfo={setInfoPageKey}
        />
      );
    }

    if (currentPath === '/lookbook') {
      return <LookbookPage onNavigatePage={navigatePage} />;
    }

    if (currentPath === '/about') {
      return <AboutPage onNavigatePage={navigatePage} />;
    }

    if (currentPath === '/wishlist') {
      return <WishlistPage onNavigatePage={navigatePage} />;
    }

    if (currentPath === '/checkout') {
      return <CheckoutPage onNavigatePage={navigatePage} />;
    }

    return (
      <>
        <Hero
          onShopCollection={() => handleNavigate('collections')}
          onViewLookbook={() => handleNavigate('lookbook')}
        />
        <Ticker />
        <ProductsSection
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
          onOpenProduct={setModalProduct}
          onNavigatePage={navigatePage}
        />
        <EditorialSection
          onSelectCategory={handleSelectCategory}
          onNavigatePage={navigatePage}
        />
        <StatsBar onNavigatePage={navigatePage} />
        <Newsletter />
      </>
    );
  };

  return (
    <>
      <div className="page-enter">
        <Navbar
          currentPath={currentPath}
          activeSection={activeSection}
          activeFilter={activeFilter}
          onNavigate={handleNavigate}
          onNavigatePage={navigatePage}
          onOpenSearch={() => setSearchOpen(true)}
        />
        <main>{renderMain()}</main>
        <Footer
          onSelectCategory={handleSelectCategory}
          onNavigate={handleNavigate}
          onOpenInfo={setInfoPageKey}
        />
      </div>
      <CartDrawer onOpenCheckoutPage={() => navigatePage('/checkout')} />
      {modalProduct && (
        <ProductModal
          product={modalProduct}
          onClose={() => setModalProduct(null)}
          onViewFullPage={navigatePage}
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
    </>
  );
}

export default function App() {
  return (
    <CartProvider>
      <AppContent />
    </CartProvider>
  );
}
