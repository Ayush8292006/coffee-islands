import { motion, useReducedMotion } from 'framer-motion';
import { EDITORIAL_EASE } from './SplitText';
import { useCursor } from '../context/CursorContext';

export function ImageReveal({
  src,
  alt,
  className = '',
  imgClassName = '',
  variant = 'wipe-up', // 'wipe-up' | 'inset' | 'wipe-left'
  delay = 0,
  grade = 'warm', // 'warm' | 'dark' | 'none'
  cursorLabel = '',
  loading = 'lazy',
}) {
  const prefersReduced = useReducedMotion();
  const { setCursorMode, resetCursor } = useCursor();

  const initialClip =
    variant === 'inset'
      ? 'inset(10% 8% 10% 8%)'
      : variant === 'wipe-left'
      ? 'inset(0% 100% 0% 0%)'
      : 'inset(100% 0% 0% 0%)';

  const gradeClass =
    grade === 'warm'
      ? 'photo-grade'
      : grade === 'dark'
      ? 'photo-grade-dark'
      : '';

  return (
    <motion.div
      className={`relative overflow-hidden bg-roast/10 ${className}`}
      initial={
        prefersReduced
          ? { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }
          : { clipPath: initialClip, opacity: 0.9 }
      }
      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{
        duration: prefersReduced ? 0.01 : 1.05,
        delay: prefersReduced ? 0 : delay,
        ease: EDITORIAL_EASE,
      }}
      onMouseEnter={() => {
        if (cursorLabel) setCursorMode('label', cursorLabel);
      }}
      onMouseLeave={() => {
        if (cursorLabel) resetCursor();
      }}
    >
      <motion.img
        src={src}
        alt={alt}
        loading={loading}
        decoding="async"
        className={`w-full h-full object-cover ${gradeClass} ${imgClassName}`}
        initial={prefersReduced ? { scale: 1 } : { scale: 1.09 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{
          duration: prefersReduced ? 0.01 : 1.25,
          delay: prefersReduced ? 0 : delay,
          ease: EDITORIAL_EASE,
        }}
      />
    </motion.div>
  );
}
