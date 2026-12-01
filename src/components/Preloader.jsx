import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { BRAND } from '../data/site';
import { EDITORIAL_EASE } from './SplitText';

const SEEN_KEY = 'ci_preloader_seen_v1';

export function Preloader({ onComplete }) {
  const prefersReduced = useReducedMotion();
  const [show, setShow] = useState(() => {
    try {
      return !sessionStorage.getItem(SEEN_KEY);
    } catch {
      return true;
    }
  });

  useEffect(() => {
    if (!show) {
      onComplete?.();
      return;
    }

    const duration = prefersReduced ? 200 : 1450;
    const timer = setTimeout(() => {
      try {
        sessionStorage.setItem(SEEN_KEY, '1');
      } catch {
        // ignore
      }
      setShow(false);
      onComplete?.();
    }, duration);

    return () => clearTimeout(timer);
  }, [show, prefersReduced, onComplete]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="preloader"
          aria-label="Loading Coffee Island India"
          className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-espresso text-crema film-grain overflow-hidden"
          initial={{ y: 0 }}
          exit={{
            y: '-100%',
            transition: {
              duration: prefersReduced ? 0.01 : 0.8,
              ease: EDITORIAL_EASE,
            },
          }}
        >
          <div className="relative z-10 flex flex-col items-center px-6">
            <motion.img
              src={BRAND.logoUrl}
              alt="Coffee Island"
              className="h-10 sm:h-12 w-auto object-contain brightness-0 invert"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
            />

            <div className="mt-8 w-52 sm:w-64 h-[1px] bg-stone/25 overflow-hidden">
              <motion.div
                className="h-full bg-ember origin-left"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{
                  duration: prefersReduced ? 0.1 : 1.15,
                  ease: EDITORIAL_EASE,
                }}
              />
            </div>

            <motion.p
              className="mt-4 label-editorial text-stone text-[10px] sm:text-[11px]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.25 }}
            >
              {BRAND.established}
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
