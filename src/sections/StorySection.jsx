import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';
import { BRAND, STORY_CONTENT } from '../data/site';
import { SplitLines, LineReveal } from '../components/SplitText';
import { ImageReveal } from '../components/ImageReveal';

function AnimatedStat({ value, suffix = '', label, isYear = false }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 'some' });
  const prefersReduced = useReducedMotion();
  const [display, setDisplay] = useState(isYear ? 1999 : 0);

  useEffect(() => {
    if (!inView) return;
    if (prefersReduced) {
      setDisplay(value);
      return;
    }

    const startVal = isYear ? 1975 : 0;
    const duration = 1150;
    const startTime = performance.now();

    let rafId;
    const tick = (now) => {
      const t = Math.min(1, (now - startTime) / duration);
      // Cubic ease-out matching editorial deceleration
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(Math.round(startVal + (value - startVal) * eased));
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, value, isYear, prefersReduced]);

  return (
    <div ref={ref} className="py-7 sm:py-9 sm:px-6 first:sm:pl-0 last:sm:pr-0">
      <p className="font-serif font-light text-[clamp(42px,5vw,68px)] leading-none tracking-[-0.03em] text-espresso">
        {display}
        {suffix && <span className="text-ember">{suffix}</span>}
      </p>
      <p className="mt-3 text-xs sm:text-sm text-espresso/70 leading-snug max-w-[180px]">
        {label}
      </p>
    </div>
  );
}

export function StorySection() {
  return (
    <section
      id="story"
      className="bg-crema text-espresso py-20 sm:py-28 lg:py-36"
    >
      <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12">
        {/* Top Editorial Label */}
        <div className="pb-8 sm:pb-12 hairline-b flex items-center justify-between gap-4">
          <p className="label-editorial text-bean">
            {STORY_CONTENT.sectionLabel}
          </p>
          <p className="label-editorial text-stone hidden sm:block">
            {STORY_CONTENT.stickyCaption}
          </p>
        </div>

        {/* Split Layout: Left Sticky 1999 / Right Narrative + Inset Image */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 pt-12 sm:pt-16">
          {/* Left Sticky Column */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <p className="font-serif font-light text-[clamp(76px,13vw,180px)] leading-[0.86] tracking-[-0.04em] text-espresso select-none">
                {STORY_CONTENT.stickyYear}
              </p>
              <div className="mt-5 flex items-center gap-3">
                <span className="w-8 h-[1px] bg-ember" />
                <span className="label-editorial text-stone">
                  {STORY_CONTENT.stickyCaption}
                </span>
              </div>
              <p className="mt-6 text-sm text-espresso/65 max-w-xs leading-relaxed hidden lg:block">
                From a neighborhood specialty grindery in Greece to thoughtfully
                designed coffee spaces across India.
              </p>
            </div>
          </div>

          {/* Right Narrative Column */}
          <div className="lg:col-span-7">
            <SplitLines
              as="h2"
              className="font-serif font-light text-[clamp(34px,4.8vw,62px)] leading-[1.06] tracking-[-0.02em] text-espresso mb-8 sm:mb-10"
              lines={[
                'A Tale of',
                <>
                  <span className="italic text-bean">Two</span> Traditions.
                </>,
              ]}
            />

            <div className="space-y-6 text-base sm:text-lg md:text-[19px] leading-[1.68] text-espresso/85 font-light max-w-2xl">
              {STORY_CONTENT.paragraphs.map((p, i) => (
                <LineReveal key={i} delay={i * 0.12}>
                  <p>{p}</p>
                </LineReveal>
              ))}
            </div>

            {/* Hands-with-beans real photograph revealed with clip-path inset */}
            <div className="mt-12 sm:mt-16">
              <ImageReveal
                src={BRAND.handsBeansUrl}
                alt="Coffee Island roaster hands cradling freshly roasted specialty Arabica beans"
                variant="inset"
                grade="warm"
                cursorLabel="Craft"
                className="w-full aspect-[16/10] rounded-[4px]"
              />
              <div className="mt-3 flex items-center justify-between text-xs text-stone">
                <span className="label-editorial text-[10px]">
                  FIG. 01 — SMALL-BATCH ROASTING
                </span>
                <span>Hand-selected specialty Arabica</span>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Real Stats Separated by Hairlines — Zero Cards, Zero Icons */}
        <div className="mt-20 sm:mt-28 hairline-t hairline-b grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-stone/30">
          {STORY_CONTENT.stats.map((stat) => (
            <AnimatedStat
              key={stat.label}
              value={stat.value}
              suffix={stat.suffix}
              label={stat.label}
              isYear={stat.isYear}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
