import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, Trash2, Check } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatINR } from '../data/products';
import { EditorialButton } from './EditorialButton';
import { EDITORIAL_EASE } from './SplitText';

export function CartDrawer() {
  const {
    items,
    isOpen,
    closeCart,
    updateQuantity,
    removeItem,
    clearCart,
    subtotal,
    count,
    freeShippingRemaining,
    freeShippingProgress,
  } = useCart();

  const [checkedOut, setCheckedOut] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setCheckedOut(false);
      return;
    }
    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeCart();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, closeCart]);

  const handleCheckout = () => {
    setCheckedOut(true);
    setTimeout(() => {
      clearCart();
    }, 500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[80] flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Shopping cart"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            onClick={closeCart}
            className="fixed inset-0 bg-espresso/60"
          />

          {/* Panel */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
            data-lenis-prevent
            className="relative z-10 w-full max-w-[440px] h-full bg-paper text-espresso flex flex-col hairline-l"
          >
            {/* Header */}
            <div className="px-6 py-5 flex items-center justify-between hairline-b">
              <div>
                <p className="label-editorial text-stone text-[10px]">
                  YOUR SELECTION
                </p>
                <h2 className="font-serif text-2xl font-normal mt-0.5">
                  Cart <span className="text-stone text-lg">({count})</span>
                </h2>
              </div>
              <button
                type="button"
                onClick={closeCart}
                aria-label="Close cart"
                className="w-11 h-11 flex items-center justify-center text-espresso hover:text-ember transition-colors"
              >
                <X className="w-5 h-5" strokeWidth={1.4} />
              </button>
            </div>

            {/* Free Shipping Progress */}
            <div className="px-6 py-4 bg-crema/75 hairline-b">
              <div className="flex items-center justify-between text-xs mb-2">
                {freeShippingRemaining > 0 ? (
                  <p className="text-espresso/90">
                    Add{' '}
                    <span className="font-semibold text-ember">
                      {formatINR(freeShippingRemaining)}
                    </span>{' '}
                    more for free shipping
                  </p>
                ) : (
                  <p className="text-espresso font-medium flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5 text-ember" />
                    Free shipping unlocked across India
                  </p>
                )}
                <span className="label-editorial text-[10px] text-stone">
                  {Math.round(freeShippingProgress)}%
                </span>
              </div>
              <div className="w-full h-[2px] bg-stone/25 overflow-hidden">
                <motion.div
                  className="h-full bg-ember"
                  initial={false}
                  animate={{ width: `${freeShippingProgress}%` }}
                  transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
                />
              </div>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-6">
              {checkedOut ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <p className="label-editorial text-ember">ORDER RECEIVED</p>
                  <h3 className="font-serif text-3xl mt-3">
                    Roasted fresh, <span className="italic">just for you.</span>
                  </h3>
                  <p className="text-sm text-espresso/75 mt-3 max-w-xs leading-relaxed">
                    Thank you for exploring our prototype checkout. In production,
                    your order would route directly to our Indian roastery.
                  </p>
                  <EditorialButton
                    to="/shop"
                    onClick={closeCart}
                    variant="espresso"
                    className="mt-8"
                  >
                    Continue Exploring
                  </EditorialButton>
                </div>
              ) : items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <p className="label-editorial text-stone">EMPTY ROAST BAG</p>
                  <h3 className="font-serif text-2xl mt-2">
                    Your cup is waiting.
                  </h3>
                  <p className="text-sm text-espresso/70 mt-2 max-w-[260px]">
                    Explore our 75g Single Estate Arabica packs, Global Blends,
                    and festive gift hampers.
                  </p>
                  <EditorialButton
                    to="/shop"
                    onClick={closeCart}
                    variant="ember"
                    className="mt-7"
                  >
                    Explore Shop
                  </EditorialButton>
                </div>
              ) : (
                <ul className="divide-y divide-stone/25">
                  {items.map((item) => (
                    <li key={item.key} className="py-5 first:pt-0 flex gap-4">
                      <Link
                        to={`/product/${item.slug}`}
                        onClick={closeCart}
                        className="w-20 h-24 shrink-0 bg-crema overflow-hidden flex items-center justify-center rounded-[3px]"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          loading="lazy"
                          className={`w-full h-full ${
                            item.isPackCutout
                              ? 'object-contain p-2'
                              : 'object-cover photo-grade'
                          }`}
                        />
                      </Link>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <Link
                            to={`/product/${item.slug}`}
                            onClick={closeCart}
                            className="font-serif text-base leading-snug hover:text-ember transition-colors line-clamp-2"
                          >
                            {item.name}
                          </Link>
                          <button
                            type="button"
                            onClick={() => removeItem(item.key)}
                            aria-label={`Remove ${item.name}`}
                            className="p-1 text-stone hover:text-espresso transition-colors"
                          >
                            <Trash2 className="w-3.5 h-3.5" strokeWidth={1.5} />
                          </button>
                        </div>

                        <p className="text-xs text-stone mt-1">
                          {item.weight}
                          {item.variant ? ` · ${item.variant}` : ''}
                        </p>

                        <div className="mt-3 flex items-center justify-between">
                          <div className="inline-flex items-center border border-stone/35 rounded-[2px]">
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.key, -1)}
                              aria-label="Decrease quantity"
                              className="w-8 h-8 flex items-center justify-center hover:bg-crema transition-colors"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="w-8 text-center text-xs font-medium">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.key, 1)}
                              aria-label="Increase quantity"
                              className="w-8 h-8 flex items-center justify-center hover:bg-crema transition-colors"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <p className="text-sm font-medium">
                            {formatINR(item.price * item.quantity)}
                          </p>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && !checkedOut && (
              <div className="px-6 py-5 bg-crema/70 hairline-t">
                <div className="flex items-baseline justify-between mb-1">
                  <span className="label-editorial text-stone text-[11px]">
                    SUBTOTAL
                  </span>
                  <span className="font-serif text-2xl">
                    {formatINR(subtotal)}
                  </span>
                </div>
                <p className="text-xs text-stone mb-4">
                  Taxes calculated at checkout. 15% off applied on eligible retail
                  at checkout.
                </p>
                <EditorialButton
                  onClick={handleCheckout}
                  variant="ember"
                  size="lg"
                  className="w-full"
                >
                  Proceed to Checkout
                </EditorialButton>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
