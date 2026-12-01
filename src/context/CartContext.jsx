import { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import { BRAND } from '../data/site';

const CartContext = createContext(null);
const STORAGE_KEY = 'ci_india_cart_v1';

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [isOpen, setIsOpen] = useState(false);
  const [bumpKey, setBumpKey] = useState(0);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // ignore storage quota issues
    }
  }, [items]);

  const addItem = useCallback((product, quantity = 1, variant = '') => {
    setItems((prev) => {
      const key = `${product.id}::${variant}`;
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [
        ...prev,
        {
          key,
          id: product.id,
          slug: product.slug,
          name: product.name,
          price: product.price,
          weight: product.weight,
          image: product.image,
          isPackCutout: product.isPackCutout,
          variant,
          quantity,
        },
      ];
    });
    setBumpKey((k) => k + 1);
  }, []);

  const updateQuantity = useCallback((key, delta) => {
    setItems((prev) =>
      prev
        .map((item) =>
          item.key === key
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const removeItem = useCallback((key) => {
    setItems((prev) => prev.filter((item) => item.key !== key));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items]
  );

  const count = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const freeShippingRemaining = Math.max(0, BRAND.freeShippingThreshold - subtotal);
  const freeShippingProgress = Math.min(
    100,
    (subtotal / BRAND.freeShippingThreshold) * 100
  );

  const value = useMemo(
    () => ({
      items,
      isOpen,
      setIsOpen,
      openCart: () => setIsOpen(true),
      closeCart: () => setIsOpen(false),
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      subtotal,
      count,
      bumpKey,
      freeShippingRemaining,
      freeShippingProgress,
      freeShippingThreshold: BRAND.freeShippingThreshold,
    }),
    [
      items,
      isOpen,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      subtotal,
      count,
      bumpKey,
      freeShippingRemaining,
      freeShippingProgress,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
