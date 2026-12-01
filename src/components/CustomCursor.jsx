import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';
import { useCursor } from '../context/CursorContext';

export function CustomCursor() {
  const { cursor } = useCursor();
  const prefersReduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springX = useSpring(mouseX, { stiffness: 360, damping: 32, mass: 0.5 });
  const springY = useSpring(mouseY, { stiffness: 360, damping: 32, mass: 0.5 });

  useEffect(() => {
    if (prefersReduced) return;
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const update = () => {
      const ok = mq.matches && window.innerWidth >= 1024;
      setEnabled(ok);
      document.body.classList.toggle('custom-cursor-active', ok);
    };
    update();
    mq.addEventListener('change', update);
    window.addEventListener('resize', update);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      mq.removeEventListener('change', update);
      window.removeEventListener('resize', update);
    };
  }, [prefersReduced]);

  useEffect(() => {
    if (!enabled) return;

    const handleMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!visible) setVisible(true);
    };

    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('mouseenter', handleEnter);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      document.removeEventListener('mouseenter', handleEnter);
    };
  }, [enabled, visible, mouseX, mouseY]);

  if (!enabled || !visible) return null;

  const isLabel = cursor.mode === 'label' && cursor.label;
  const isPointer = cursor.mode === 'pointer';

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[100] -translate-x-1/2 -translate-y-1/2"
      style={{ x: springX, y: springY }}
    >
      <motion.div
        className="flex items-center justify-center rounded-full"
        animate={{
          width: isLabel ? 74 : isPointer ? 26 : 9,
          height: isLabel ? 74 : isPointer ? 26 : 9,
          backgroundColor: isLabel
            ? '#1E3932'
            : isPointer
            ? 'rgba(30, 57, 50, 0.14)'
            : '#1E3932',
          borderWidth: isPointer && !isLabel ? 1 : 0,
          borderColor: '#1E3932',
        }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      >
        {isLabel && (
          <motion.span
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="text-[10px] font-sans font-semibold uppercase tracking-[0.14em] text-white select-none"
          >
            {cursor.label}
          </motion.span>
        )}
      </motion.div>
    </motion.div>
  );
}
