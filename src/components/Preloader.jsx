import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { BRAND } from '../data/site';
import { EDITORIAL_EASE } from './SplitText';

/**
 * Cinema-grade animated opening curtain on fresh site load:
 * Logo reveal + wordmark stagger + live 0->100 counter + split top/bottom curtain exit.
 */
export function Preloader({ onComplete }) {
  const prefersReduced = useReducedMotion();
  const [phase, setPhase] = useState('loading'); // 'loading' | 'splitting' | 'done'
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    if (prefersReduced) {
      setPercent(100);
      setPhase('done');
      onComplete?.();
      return;
    }

    document.body.style.overflow = 'hidden';

    const duration = 1250;
    const start = performance.now();
    let rafId;

    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setPercent(Math.round(eased * 100));
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setPhase('splitting');
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      document.body.style.overflow = '';
    };
  }, [prefersReduced, onComplete]);

  useEffect(() => {
    if (phase !== 'splitting') return;
    const timer = setTimeout(() => {
      document.body.style.overflow = '';
      setPhase('done');
      onComplete?.();
    }, 820);
    return () => clearTimeout(timer);
  }, [phase, onComplete]);

  if (phase === 'done') return null;

  const isSplitting = phase === 'splitting';

  return (
    <AnimatePresence>
      <div
        aria-label="Opening Coffee Island India"
        className="fixed inset-0 z-[95] pointer-events-none"
      >
        {/* Top Split Curtain */}
        <motion.div
          initial={{ y: '0%' }}
          animate={{ y: isSplitting ? '-100%' : '0%' }}
          transition={{ duration: 0.8, ease: EDITORIAL_EASE }}
          className="fixed top-0 left-0 right-0 h-1/2 bg-roast pointer-events-auto"
        />

        {/* Bottom Split Curtain */}
        <motion.div
          initial={{ y: '0%' }}
          animate={{ y: isSplitting ? '100%' : '0%' }}
          transition={{ duration: 0.8, ease: EDITORIAL_EASE }}
          className="fixed bottom-0 left-0 right-0 h-1/2 bg-roast pointer-events-auto"
        />

        {/* Center Animated Emblem + Wordmark + Counter */}
        <motion.div
          animate={{
            opacity: isSplitting ? 0 : 1,
            scale: isSplitting ? 1.06 : 1,
          }}
          transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
          className="fixed inset-0 z-10 flex flex-col items-center justify-center px-6 text-white"
        >
          <div className="overflow-hidden">
            <motion.img
              src={BRAND.logoUrl}
              alt="Coffee Island"
              className="h-12 sm:h-14 w-auto object-contain brightness-0 invert"
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
            />
          </div>

          <div className="overflow-hidden mt-5">
            <motion.p
              initial={{ y: '100%', opacity: 0 }}
              animate={{ y: '0%', opacity: 1 }}
              transition={{ duration: 0.65, delay: 0.14, ease: EDITORIAL_EASE }}
              className="font-sans font-semibold text-xl sm:text-2xl tracking-[0.22em] uppercase text-white"
            >
              COFFEE ISLAND
            </motion.p>
          </div>

          <div className="overflow-hidden mt-2">
            <motion.p
              initial={{ y: '100%', opacity: 0 }}
              animate={{ y: '0%', opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.25, ease: EDITORIAL_EASE }}
              className="font-serif italic text-lg sm:text-xl text-gold"
            >
              A Tale of Two Traditions
            </motion.p>
          </div>

          {/* Progress Line + Live Counter */}
          <div className="mt-8 w-56 sm:w-64">
            <div className="w-full h-[1.5px] bg-white/15 rounded-full overflow-hidden">
              <div
                className="h-full bg-gold transition-[width] duration-75"
                style={{ width: `${percent}%` }}
              />
            </div>
            <div className="mt-3 flex items-center justify-between text-[10px] font-semibold tracking-[0.18em] uppercase text-white/60">
              <span>GREECE 1999 · INDIA</span>
              <span className="tabular-nums text-gold">
                {String(percent).padStart(2, '0')}%
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
