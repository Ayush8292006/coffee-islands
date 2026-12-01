import { useRef } from 'react';
import {
  motion,
  useScroll,
  useVelocity,
  useSpring,
  useTransform,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
} from 'framer-motion';
import { MARQUEE_ITEMS } from '../data/site';
import { BeanMark } from '../assets/CoffeeAssets';

export function MarqueeSection() {
  const prefersReduced = useReducedMotion();
  const baseX = useMotionValue(0);
  const xPercent = useTransform(baseX, (v) => `${v}%`);

  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 320,
  });

  const directionRef = useRef(1);

  useAnimationFrame((_, delta) => {
    if (prefersReduced) return;
    const vel = smoothVelocity.get();
    const boost = Math.min(3, Math.abs(vel) / 480);
    if (vel < -60) directionRef.current = -1;
    else if (vel > 60) directionRef.current = 1;

    const moveBy = directionRef.current * (1.85 * (1 + boost)) * (delta / 1000);
    let next = baseX.get() - moveBy;
    if (next <= -50) next += 50;
    if (next > 0) next -= 50;
    baseX.set(next);
  });

  const track = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <section
      aria-label="Coffee Island Craft Highlights"
      className="bg-crema text-espresso hairline-b py-5 sm:py-6 overflow-hidden select-none"
    >
      <motion.div
        style={{ x: prefersReduced ? '0%' : xPercent }}
        className="flex items-center whitespace-nowrap w-max will-change-transform"
      >
        {[0, 1].map((dup) => (
          <div key={dup} className="flex items-center shrink-0">
            {track.map((item, idx) => (
              <span
                key={`${dup}-${idx}`}
                className="inline-flex items-center gap-7 sm:gap-10 pr-7 sm:pr-10"
              >
                <span className="font-serif text-xl sm:text-2xl md:text-[28px] font-light tracking-[-0.01em] text-espresso/90">
                  {item}
                </span>
                <BeanMark className="w-4 h-4 text-bean shrink-0" />
              </span>
            ))}
          </div>
        ))}
      </motion.div>
    </section>
  );
}
