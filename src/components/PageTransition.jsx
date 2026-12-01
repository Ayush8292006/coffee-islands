import { motion, useReducedMotion } from 'framer-motion';
import { EDITORIAL_EASE } from './SplitText';

export function PageTransition({ children }) {
  const prefersReduced = useReducedMotion();

  return (
    <>
      {!prefersReduced && (
        <motion.div
          aria-hidden="true"
          className="fixed inset-0 z-[70] bg-espresso pointer-events-none origin-top"
          initial={{ scaleY: 1 }}
          animate={{ scaleY: 0 }}
          exit={{ scaleY: 1, originY: 1 }}
          transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
        />
      )}
      <motion.div
        initial={{ opacity: prefersReduced ? 1 : 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: prefersReduced ? 1 : 0 }}
        transition={{ duration: prefersReduced ? 0.01 : 0.35, ease: EDITORIAL_EASE }}
      >
        {children}
      </motion.div>
    </>
  );
}
