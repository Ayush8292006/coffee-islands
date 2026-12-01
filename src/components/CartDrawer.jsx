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
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            onClick={closeCart}
            className="fixed inset-0 bg-espresso/55 backdrop-blur-[2px]"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
            data-lenis-prevent
            className="relative z-10 w-full max-w-[440px] h-full bg-white text-espresso flex flex-col border-l border-black/10 shadow-elevated"
          >
            {/* Header */}
            <div className="px-6 py-5 flex items-center justify-between border-b border-black/[0.08]">
              <div>
                <p className="label-editorial text-stone text-[10px]">
                  YOUR BAG
                </p>
                <h2 className="text-xl font-semibold tracking-[-0.02em] mt-0.5">
                  Cart <span className="text-stone font-normal">({count})</span>
                </h2>
              </div>
              <button
                type="button"
                onClick={closeCart}
                aria-label="Close cart"
                className="w-10 h-10 rounded-full hover:bg-paper flex items-center justify-center text-espresso transition-colors"
              >
                <X className="w-5 h-5" strokeWidth={1.6} />
              </button>
            </div>

            {/* Free Shipping Progress */}
            <div className="px-6 py-4 bg-paper border-b border-black/[0.06]">
              <div className="flex items-center justify-between text-xs mb-2">
                {freeShippingRemaining > 0 ? (
                  <p className="text-espresso/85">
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
                <span className="text-[11px] font-semibold text-stone">
                  {Math.round(freeShippingProgress)}%
                </span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-black/[0.08] overflow-hidden">
                <motion.div
                  className="h-full bg-ember rounded-full"
                  initial={false}
                  animate={{ width: `${freeShippingProgress}%` }}
                  transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
                />
              </div>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-6">
              {checkedOut ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <span className="px-3 py-1 rounded-full bg-paper label-editorial text-[10px] text-ember">
                    ORDER RECEIVED
                  </span>
                  <h3 className="text-2xl font-semibold tracking-[-0.03em] mt-3">
                    Roasted fresh,{' '}
                    <span className="font-serif italic font-normal text-ember">
                      just for you.
                    </span>
                  </h3>
                  <p className="text-sm text-stone mt-3 max-w-xs leading-relaxed">
                    Thank you for exploring the Coffee Island India redesign
                    prototype.
                  </p>
                  <EditorialButton
                    to="/shop"
                    onClick={closeCart}
                    variant="espresso"
                    className="mt-7"
                  >
                    Continue Shopping
                  </EditorialButton>
                </div>
              ) : items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <p className="label-editorial text-stone text-[10px]">
                    EMPTY BAG
                  </p>
                  <h3 className="text-2xl font-semibold tracking-[-0.02em] mt-2">
                    Your cup is waiting.
                  </h3>
                  <p className="text-sm text-stone mt-2 max-w-[260px]">
                    Explore 75g Single Estate Arabica packs, Global Blends, and
                    festive gift hampers.
                  </p>
                  <EditorialButton
                    to="/shop"
                    onClick={closeCart}
                    variant="espresso"
                    className="mt-7"
                  >
                    Explore Shop
                  </EditorialButton>
                </div>
              ) : (
                <ul className="divide-y divide-black/[0.07]">
                  {items.map((item) => (
                    <li key={item.key} className="py-5 first:pt-0 flex gap-4">
                      <Link
                        to={`/product/${item.slug}`}
                        onClick={closeCart}
                        className="w-20 h-24 shrink-0 bg-paper overflow-hidden flex items-center justify-center rounded-lg border border-black/[0.06]"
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
                            className="text-sm font-semibold leading-snug hover:text-ember transition-colors line-clamp-2"
                          >
                            {item.name}
                          </Link>
                          <button
                            type="button"
                            onClick={() => removeItem(item.key)}
                            aria-label={`Remove ${item.name}`}
                            className="p-1 text-stone hover:text-espresso transition-colors"
                          >
                            <Trash2 className="w-3.5 h-3.5" strokeWidth={1.6} />
                          </button>
                        </div>

                        <p className="text-xs text-stone mt-1">
                          {item.weight}
                          {item.variant ? ` · ${item.variant}` : ''}
                        </p>

                        <div className="mt-3 flex items-center justify-between">
                          <div className="inline-flex items-center border border-black/12 rounded-full overflow-hidden">
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.key, -1)}
                              aria-label="Decrease quantity"
                              className="w-8 h-8 flex items-center justify-center hover:bg-paper transition-colors"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="w-7 text-center text-xs font-semibold">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.key, 1)}
                              aria-label="Increase quantity"
                              className="w-8 h-8 flex items-center justify-center hover:bg-paper transition-colors"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <p className="text-sm font-semibold">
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
              <div className="px-6 py-5 bg-paper border-t border-black/[0.08]">
                <div className="flex items-baseline justify-between mb-1">
                  <span className="label-editorial text-stone text-[10px]">
                    SUBTOTAL
                  </span>
                  <span className="text-2xl font-semibold tracking-[-0.02em]">
                    {formatINR(subtotal)}
                  </span>
                </div>
                <p className="text-xs text-stone mb-4">
                  15% retail discount &amp; taxes applied at checkout.
                </p>
                <EditorialButton
                  onClick={handleCheckout}
                  variant="espresso"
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
