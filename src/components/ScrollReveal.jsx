import { useRef } from 'react';
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
} from 'framer-motion';
import { EDITORIAL_EASE } from './SplitText';

/**
 * Top hairline scroll-progress indicator pinned beneath the header.
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[2.5px] bg-gold origin-left z-[65] pointer-events-none"
    />
  );
}

/**
 * Smooth scroll-triggered slide-up reveal for headings, paragraphs, and blocks.
 */
export function RevealUp({
  children,
  className = '',
  delay = 0,
  y = 36,
  duration = 0.85,
}) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{
        duration: prefersReduced ? 0.01 : duration,
        delay: prefersReduced ? 0 : delay,
        ease: EDITORIAL_EASE,
      }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Scroll-triggered stagger container for grids and horizontal card rails.
 */
export function StaggerReveal({
  children,
  className = '',
  stagger = 0.08,
  delay = 0.04,
}) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 'some' }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            delayChildren: prefersReduced ? 0 : delay,
            staggerChildren: prefersReduced ? 0 : stagger,
          },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerCard({ children, className = '' }) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      className={className}
      variants={{
        hidden: prefersReduced
          ? { opacity: 1, y: 0, scale: 1 }
          : { opacity: 0, y: 34, scale: 0.97 },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: {
            duration: prefersReduced ? 0.01 : 0.78,
            ease: EDITORIAL_EASE,
          },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Continuous scroll-scrubbed subtle scale-in container for flagship feature cards.
 */
export function ScrollScaleFrame({ children, className = '' }) {
  const ref = useRef(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'center center'],
  });

  const scale = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReduced ? [1, 1] : [0.95, 1]
  );
  const opacity = useTransform(
    scrollYProgress,
    [0, 0.35],
    prefersReduced ? [1, 1] : [0.6, 1]
  );

  return (
    <motion.div
      ref={ref}
      style={{ scale, opacity }}
      className={`will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
}

/**
 * Continuous scroll-scrubbed parallax image container.
 */
export function ParallaxImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  offset = 28,
}) {
  const ref = useRef(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReduced ? [0, 0] : [-offset, offset]
  );
  const scale = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    prefersReduced ? [1, 1, 1] : [1.08, 1.03, 1.08]
  );

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.img
        src={src}
        alt={alt}
        loading="lazy"
        style={{ y, scale }}
        className={`w-full h-full object-cover will-change-transform ${imgClassName}`}
      />
    </div>
  );
}
