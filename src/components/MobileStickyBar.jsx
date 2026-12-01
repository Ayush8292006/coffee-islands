import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../context/CartContext';

export function MobileStickyBar() {
  const [visible, setVisible] = useState(false);
  const { pathname } = useLocation();
  const { count, openCart } = useCart();

  useEffect(() => {
    const onScroll = () => {
      const threshold = pathname === '/' ? window.innerHeight * 0.72 : 240;
      setVisible(window.scrollY > threshold);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: '100%' }}
          animate={{ y: 0 }}
          exit={{ y: '100%' }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md text-espresso border-t border-black/10 px-4 py-2.5 flex items-center justify-between gap-3"
        >
          <Link
            to="/shop"
            className="flex-1 min-h-[44px] flex items-center justify-center bg-roast text-white rounded-full text-xs font-semibold tracking-wide"
          >
            Shop Coffee
          </Link>
          <button
            type="button"
            onClick={openCart}
            aria-label="Open Cart"
            className="min-h-[44px] px-4 bg-paper border border-black/10 rounded-full flex items-center gap-2 text-espresso text-xs font-semibold"
          >
            <ShoppingBag className="w-4 h-4" strokeWidth={1.6} />
            <span>{count}</span>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
