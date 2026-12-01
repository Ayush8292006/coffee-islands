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
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-espresso text-crema hairline-t px-4 py-2.5 flex items-center justify-between gap-3"
        >
          <Link
            to="/shop"
            className="flex-1 min-h-[44px] flex items-center justify-center bg-ember text-paper rounded-[3px] label-editorial text-[11px] font-medium"
          >
            Shop Coffee
          </Link>
          <button
            type="button"
            onClick={openCart}
            aria-label="Open Cart"
            className="min-h-[44px] px-4 border border-stone/35 rounded-[3px] flex items-center gap-2 text-crema text-xs uppercase tracking-[0.16em]"
          >
            <ShoppingBag className="w-4 h-4" strokeWidth={1.5} />
            <span>{count}</span>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
