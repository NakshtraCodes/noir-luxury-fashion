import { useState, useCallback, useEffect } from 'react';
import { CartContext } from './cartContextValue';
import { products } from '../data/products';

const CART_STORAGE_KEY = 'noir_cart_items';
const WISHLIST_STORAGE_KEY = 'noir_wishlist_ids';

function readStorage(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function getDefaultSize(productId) {
  const product = products.find((p) => p.id === productId);
  if (!product) return 'M';
  return product.sizes.includes('M') ? 'M' : product.sizes[0];
}

function normalizeWishlist(raw) {
  if (!Array.isArray(raw)) return [];
  return raw
    .map((entry) => {
      if (typeof entry === 'number') {
        return { id: entry, size: getDefaultSize(entry) };
      }
      if (entry && typeof entry === 'object' && typeof entry.id === 'number') {
        return {
          id: entry.id,
          size: entry.size || getDefaultSize(entry.id),
        };
      }
      return null;
    })
    .filter(Boolean);
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => readStorage(CART_STORAGE_KEY, []));
  const [wishlist, setWishlist] = useState(() =>
    normalizeWishlist(readStorage(WISHLIST_STORAGE_KEY, []))
  );
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors
    }
  }, [items]);

  useEffect(() => {
    try {
      window.localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
    } catch {
      // Ignore storage quota errors
    }
  }, [wishlist]);

  const addItem = useCallback((product, size = 'M') => {
    setItems((prev) => {
      const existing = prev.find(
        (i) => i.id === product.id && i.size === size
      );
      if (existing) {
        return prev.map((i) =>
          i.id === product.id && i.size === size
            ? { ...i, qty: i.qty + 1 }
            : i
        );
      }
      return [...prev, { ...product, size, qty: 1 }];
    });
  }, []);

  const removeItem = useCallback((id, size) => {
    setItems((prev) => prev.filter((i) => !(i.id === id && i.size === size)));
  }, []);

  const updateQty = useCallback((id, size, delta) => {
    setItems((prev) =>
      prev
        .map((i) =>
          i.id === id && i.size === size
            ? { ...i, qty: i.qty + delta }
            : i
        )
        .filter((i) => i.qty > 0)
    );
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const isWishlisted = useCallback(
    (productId) => wishlist.some((entry) => entry.id === productId),
    [wishlist]
  );

  const getWishlistSize = useCallback(
    (productId) => wishlist.find((entry) => entry.id === productId)?.size,
    [wishlist]
  );

  const toggleWishlist = useCallback((productId, size) => {
    setWishlist((prev) => {
      const exists = prev.some((entry) => entry.id === productId);
      if (exists) {
        return prev.filter((entry) => entry.id !== productId);
      }
      return [...prev, { id: productId, size: size || getDefaultSize(productId) }];
    });
  }, []);

  const updateWishlistSize = useCallback((productId, size) => {
    setWishlist((prev) =>
      prev.map((entry) =>
        entry.id === productId ? { ...entry, size } : entry
      )
    );
  }, []);

  const total = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  const count = items.reduce((sum, i) => sum + i.qty, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        updateQty,
        clearCart,
        wishlist,
        isWishlisted,
        getWishlistSize,
        toggleWishlist,
        updateWishlistSize,
        total,
        count,
        isOpen,
        setIsOpen,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
