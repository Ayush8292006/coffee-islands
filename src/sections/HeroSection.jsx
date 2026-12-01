import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { BRAND, HERO_CONTENT } from '../data/site';
import { SplitLines, EDITORIAL_EASE } from '../components/SplitText';
import { EditorialButton } from '../components/EditorialButton';
import { HairlineArrow } from '../assets/CoffeeAssets';
import { useCursor } from '../context/CursorContext';

export function HeroSection() {
  const containerRef = useRef(null);
  const prefersReduced = useReducedMotion();
  const { setCursorMode, resetCursor } = useCursor();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', prefersReduced ? '0%' : '18%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.15]);

  return (
    <section
      ref={containerRef}
      className="relative min-h-[100svh] w-full overflow-hidden bg-espresso text-crema film-grain flex flex-col justify-between"
    >
      {/* Full-bleed store photograph with Ken Burns + scroll parallax */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 z-0 will-change-transform"
      >
        <img
          src={BRAND.storeHeroUrl}
          alt="Coffee Island India café interior with warm architectural lighting"
          className="w-full h-full object-cover object-center hero-ken-burns photo-grade-dark"
        />
        {/* Deep warm espresso vignette for editorial legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-espresso/88 via-espresso/55 to-espresso/30"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-espresso via-transparent to-espresso/50"
        />
      </motion.div>

      {/* Top Spacer for Announcement + Header */}
      <div className="h-28 sm:h-32 shrink-0" />

      {/* Main Left-Aligned Editorial Headline */}
      <motion.div
        style={{ opacity: contentOpacity }}
        className="relative z-10 w-full max-w-editorial mx-auto px-5 sm:px-8 lg:px-12 my-auto py-10 sm:py-16"
      >
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.15, ease: EDITORIAL_EASE }}
          className="label-editorial text-crema/75 mb-6 sm:mb-8 flex items-center gap-3"
        >
          <span className="inline-block w-8 h-[1px] bg-ember" />
          <span>{HERO_CONTENT.eyebrow}</span>
        </motion.p>

        <SplitLines
          as="h1"
          immediate
          delay={0.22}
          stagger={0.13}
          className="font-serif font-light text-crema text-[clamp(48px,9.2vw,138px)] leading-[0.94] tracking-[-0.03em] max-w-5xl"
          lines={[
            HERO_CONTENT.headlineLine1,
            <>
              <span className="italic font-light text-crema">
                {HERO_CONTENT.headlineItalic}
              </span>{' '}
              {HERO_CONTENT.headlineLine2}
            </>,
          ]}
        />

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.55, ease: EDITORIAL_EASE }}
          className="mt-7 sm:mt-9 text-base sm:text-lg md:text-xl text-crema/82 font-light max-w-xl leading-relaxed"
        >
          {HERO_CONTENT.subcopy}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.72, ease: EDITORIAL_EASE }}
          className="mt-9 sm:mt-11 flex flex-wrap items-center gap-6 sm:gap-9"
        >
          <EditorialButton
            to={HERO_CONTENT.primaryCta.to}
            variant="ember"
            size="lg"
          >
            {HERO_CONTENT.primaryCta.label}
          </EditorialButton>

          <Link
            to={HERO_CONTENT.secondaryCta.to}
            onMouseEnter={() => setCursorMode('pointer')}
            onMouseLeave={resetCursor}
            className="group inline-flex items-center gap-2.5 py-2 label-editorial text-[12px] text-crema hover:text-ember transition-colors"
          >
            <span className="editorial-underline">
              {HERO_CONTENT.secondaryCta.label}
            </span>
            <HairlineArrow className="w-4 h-4 transition-transform duration-500 ease-editorial group-hover:translate-x-1.5" />
          </Link>
        </motion.div>
      </motion.div>

      {/* Bottom Bar: Scroll cue left, Global presence right */}
      <div className="relative z-10 w-full max-w-editorial mx-auto px-5 sm:px-8 lg:px-12 pb-7 sm:pb-9 flex items-end justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-[1px] h-10 bg-stone/35 overflow-hidden relative">
            <span className="absolute inset-0 bg-ember scroll-line-anim" />
          </div>
          <span className="label-editorial text-[10px] text-crema/70">
            Scroll
          </span>
        </div>

        <p className="label-editorial text-[10px] sm:text-[11px] text-crema/70 text-right">
          {HERO_CONTENT.bottomRight}
        </p>
      </div>
    </section>
  );
}
