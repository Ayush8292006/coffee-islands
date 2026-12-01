import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { BRAND, HERO_CONTENT, STORY_CONTENT } from '../data/site';
import { EDITORIAL_EASE } from '../components/SplitText';
import { EditorialButton } from '../components/EditorialButton';
import { HairlineArrow } from '../assets/CoffeeAssets';

function HeroStatCounter({ value, suffix, label, delay }) {
  const prefersReduced = useReducedMotion();
  const [display, setDisplay] = useState(prefersReduced ? value : value > 100 ? 1975 : 0);

  useEffect(() => {
    if (prefersReduced) {
      setDisplay(value);
      return;
    }
    const startTimer = setTimeout(() => {
      const startVal = value > 100 ? 1975 : 0;
      const duration = 1100;
      const startTime = performance.now();
      let raf;
      const tick = (now) => {
        const t = Math.min(1, (now - startTime) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        setDisplay(Math.round(startVal + (value - startVal) * eased));
        if (t < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
      return () => cancelAnimationFrame(raf);
    }, delay * 1000);

    return () => clearTimeout(startTimer);
  }, [value, delay, prefersReduced]);

  return (
    <motion.div
      initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.75, delay, ease: EDITORIAL_EASE }}
      className="flex items-baseline gap-3"
    >
      <span className="text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-white tabular-nums">
        {display}
        {suffix && <span className="text-gold">{suffix}</span>}
      </span>
      <span className="text-xs text-white/65 leading-tight">{label}</span>
    </motion.div>
  );
}

export function HeroSection() {
  const containerRef = useRef(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(
    scrollYProgress,
    [0, 1],
    ['0%', prefersReduced ? '0%' : '18%']
  );
  const contentY = useTransform(
    scrollYProgress,
    [0, 1],
    ['0%', prefersReduced ? '0%' : '-12%']
  );
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0.2]);

  // Choreographed to begin right as the Preloader curtain splits (~1.3s)
  const baseDelay = prefersReduced ? 0 : 1.32;

  return (
    <section
      ref={containerRef}
      className="relative min-h-[94svh] w-full overflow-hidden bg-espresso text-white flex flex-col justify-between"
    >
      {/* Full-bleed atmospheric store photography with cinematic entrance zoom + scroll parallax */}
      <motion.div
        style={{ y: bgY }}
        initial={prefersReduced ? { scale: 1 } : { scale: 1.12 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.8, delay: baseDelay - 0.15, ease: EDITORIAL_EASE }}
        className="absolute inset-0 z-0 will-change-transform"
      >
        <img
          src={BRAND.storeHeroUrl}
          alt="Coffee Island India specialty coffee bar"
          className="w-full h-full object-cover object-center hero-ken-burns photo-grade-dark"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#141210]/85 via-[#141210]/50 to-[#141210]/20"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#141210]/90 via-transparent to-[#141210]/40"
        />
      </motion.div>

      <div className="h-28 sm:h-32 shrink-0" />

      {/* Main Content with Line-by-Line Masked Entrance + Scroll Parallax */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 w-full max-w-editorial mx-auto px-5 sm:px-8 lg:px-12 my-auto py-12 sm:py-16 will-change-transform"
      >
        <div className="overflow-hidden mb-6">
          <motion.p
            initial={prefersReduced ? { y: 0, opacity: 1 } : { y: '100%', opacity: 0 }}
            animate={{ y: '0%', opacity: 1 }}
            transition={{ duration: 0.75, delay: baseDelay, ease: EDITORIAL_EASE }}
            className="label-editorial text-gold"
          >
            {HERO_CONTENT.eyebrow}
          </motion.p>
        </div>

        <h1 className="font-sans font-semibold text-white text-[clamp(44px,7.2vw,96px)] leading-[1.02] tracking-[-0.035em] max-w-4xl">
          <span className="block overflow-hidden pb-1">
            <motion.span
              className="block"
              initial={prefersReduced ? { y: 0, opacity: 1 } : { y: '105%', opacity: 0 }}
              animate={{ y: '0%', opacity: 1 }}
              transition={{ duration: 0.9, delay: baseDelay + 0.1, ease: EDITORIAL_EASE }}
            >
              A Tale of{' '}
              <span className="font-serif italic font-medium text-gold text-[1.1em]">
                Two
              </span>
            </motion.span>
          </span>
          <span className="block overflow-hidden pb-1">
            <motion.span
              className="block"
              initial={prefersReduced ? { y: 0, opacity: 1 } : { y: '105%', opacity: 0 }}
              animate={{ y: '0%', opacity: 1 }}
              transition={{ duration: 0.9, delay: baseDelay + 0.22, ease: EDITORIAL_EASE }}
            >
              Traditions.
            </motion.span>
          </span>
        </h1>

        <motion.p
          initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: baseDelay + 0.36, ease: EDITORIAL_EASE }}
          className="mt-6 text-base sm:text-lg md:text-xl text-white/80 font-normal max-w-xl leading-relaxed"
        >
          {HERO_CONTENT.subcopy}
        </motion.p>

        <motion.div
          initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: baseDelay + 0.48, ease: EDITORIAL_EASE }}
          className="mt-9 flex flex-wrap items-center gap-4"
        >
          <EditorialButton
            to={HERO_CONTENT.primaryCta.to}
            variant="white"
            size="lg"
          >
            {HERO_CONTENT.primaryCta.label}
          </EditorialButton>

          <EditorialButton
            to={HERO_CONTENT.secondaryCta.to}
            variant="outline-light"
            size="lg"
          >
            <span>{HERO_CONTENT.secondaryCta.label}</span>
            <HairlineArrow className="w-4 h-4" />
          </EditorialButton>
        </motion.div>
      </motion.div>

      {/* Architectural Bottom Credential Bar with Count-Up Stats */}
      <motion.div
        initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85, delay: baseDelay + 0.55, ease: EDITORIAL_EASE }}
        className="relative z-10 w-full border-t border-white/15 bg-espresso/45 backdrop-blur-md"
      >
        <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12 py-5 grid grid-cols-2 md:grid-cols-4 gap-6">
          {STORY_CONTENT.stats.map((stat, idx) => (
            <HeroStatCounter
              key={stat.label}
              value={stat.value}
              suffix={stat.suffix}
              label={stat.label}
              delay={baseDelay + 0.62 + idx * 0.08}
            />
          ))}
        </div>
      </motion.div>
    </section>
  );
}
