import { motion, useReducedMotion } from 'framer-motion';

export const EDITORIAL_EASE = [0.22, 1, 0.36, 1];

export function SplitLines({
  lines = [],
  className = '',
  lineClassName = '',
  delay = 0,
  stagger = 0.1,
  as = 'div',
  immediate = false,
}) {
  const prefersReduced = useReducedMotion();
  const MotionTag = motion[as] || motion.div;

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        delayChildren: prefersReduced ? 0 : delay,
        staggerChildren: prefersReduced ? 0 : stagger,
      },
    },
  };

  const lineVariants = {
    hidden: prefersReduced ? { y: '0%', opacity: 1 } : { y: '105%', opacity: 0.01 },
    visible: {
      y: '0%',
      opacity: 1,
      transition: {
        duration: prefersReduced ? 0.01 : 0.9,
        ease: EDITORIAL_EASE,
      },
    },
  };

  return (
    <MotionTag
      className={className}
      variants={containerVariants}
      initial="hidden"
      {...(immediate
        ? { animate: 'visible' }
        : {
            whileInView: 'visible',
            viewport: { once: true, amount: 'some' },
          })}
    >
      {lines.map((line, i) => (
        <span
          key={i}
          className="block overflow-hidden pb-[0.08em] -mb-[0.08em]"
        >
          <motion.span
            variants={lineVariants}
            className={`block ${lineClassName}`}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </MotionTag>
  );
}

export function LineReveal({
  children,
  className = '',
  delay = 0,
  immediate = false,
}) {
  const prefersReduced = useReducedMotion();

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        delayChildren: prefersReduced ? 0 : delay,
      },
    },
  };

  const itemVariants = {
    hidden: prefersReduced ? { y: '0%', opacity: 1 } : { y: '36%', opacity: 0 },
    visible: {
      y: '0%',
      opacity: 1,
      transition: {
        duration: prefersReduced ? 0.01 : 0.85,
        ease: EDITORIAL_EASE,
      },
    },
  };

  return (
    <motion.div
      className={`overflow-hidden ${className}`}
      variants={containerVariants}
      initial="hidden"
      {...(immediate
        ? { animate: 'visible' }
        : {
            whileInView: 'visible',
            viewport: { once: true, amount: 'some' },
          })}
    >
      <motion.div variants={itemVariants}>{children}</motion.div>
    </motion.div>
  );
}
