import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { APP_LOYALTY } from '../data/editorial';
import { BRAND } from '../data/site';
import { SplitLines } from '../components/SplitText';
import { DiagonalArrow } from '../assets/CoffeeAssets';

export function AppLoyaltySection() {
  const sectionRef = useRef(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const phoneRotate = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReduced ? [0, 0] : [-4.5, 4.5]
  );
  const phoneY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReduced ? [0, 0] : [26, -26]
  );

  return (
    <section
      id="app-loyalty"
      ref={sectionRef}
      className="bg-espresso text-crema film-grain overflow-hidden"
    >
      <div className="relative z-10 max-w-editorial mx-auto grid grid-cols-1 lg:grid-cols-12">
        {/* Left Dark Editorial Content */}
        <div className="lg:col-span-6 px-5 sm:px-8 lg:px-12 py-20 sm:py-28 lg:py-36 flex flex-col justify-between hairline-b lg:hairline-b-0 lg:hairline-r">
          <div>
            <p className="label-editorial text-ember mb-5">
              {APP_LOYALTY.label}
            </p>
            <SplitLines
              as="h2"
              className="font-serif font-light text-[clamp(38px,5.6vw,78px)] leading-[0.98] tracking-[-0.025em]"
              lines={[
                'Sip. Save.',
                <span key="rep" className="italic text-ember">
                  Repeat.
                </span>,
              ]}
            />
            <p className="mt-7 text-base sm:text-lg text-crema/75 font-light leading-relaxed max-w-lg">
              {APP_LOYALTY.description}
            </p>

            {/* Hairline Benefits List */}
            <ul className="mt-9 divide-y divide-stone/25 hairline-t hairline-b max-w-lg">
              {APP_LOYALTY.perks.map((perk, idx) => (
                <li
                  key={perk}
                  className="py-4 flex items-baseline gap-4 text-sm text-crema/88"
                >
                  <span className="label-editorial text-[10px] text-ember">
                    0{idx + 1}
                  </span>
                  <span>{perk}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* App Store / Play Store Architectural Buttons */}
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="https://apps.apple.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="group min-h-[54px] px-6 py-3 rounded-[3px] border border-crema/30 hover:border-ember hover:bg-ember transition-colors duration-400 flex items-center gap-4"
            >
              <div>
                <p className="label-editorial text-[9px] text-stone group-hover:text-paper/80">
                  DOWNLOAD ON THE
                </p>
                <p className="text-sm font-medium text-crema group-hover:text-paper mt-0.5">
                  App Store
                </p>
              </div>
              <DiagonalArrow className="w-4 h-4 text-stone group-hover:text-paper" />
            </a>

            <a
              href="https://play.google.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="group min-h-[54px] px-6 py-3 rounded-[3px] border border-crema/30 hover:border-ember hover:bg-ember transition-colors duration-400 flex items-center gap-4"
            >
              <div>
                <p className="label-editorial text-[9px] text-stone group-hover:text-paper/80">
                  GET IT ON
                </p>
                <p className="text-sm font-medium text-crema group-hover:text-paper mt-0.5">
                  Google Play
                </p>
              </div>
              <DiagonalArrow className="w-4 h-4 text-stone group-hover:text-paper" />
            </a>
          </div>
        </div>

        {/* Right Phone Mockup Stage with Scroll Tilt */}
        <div className="lg:col-span-6 bg-roast/70 px-6 py-16 sm:py-24 flex items-center justify-center overflow-hidden">
          <motion.div
            style={{ rotate: phoneRotate, y: phoneY }}
            className="w-[270px] sm:w-[300px] bg-espresso rounded-[28px] p-3 border border-stone/35 will-change-transform"
          >
            {/* Speaker notch */}
            <div className="w-20 h-1.5 bg-stone/30 rounded-full mx-auto mb-3" />

            {/* Phone Screen */}
            <div className="bg-crema text-espresso rounded-[20px] overflow-hidden">
              {/* Top App Header */}
              <div className="px-4 pt-4 pb-3 flex items-center justify-between hairline-b">
                <img
                  src={BRAND.logoUrl}
                  alt="Coffee Island App"
                  className="h-5 w-auto object-contain brightness-0"
                />
                <span className="label-editorial text-[9px] text-ember">
                  ISLANDER PASS
                </span>
              </div>

              {/* Hero Barista Visual */}
              <div className="relative h-44 overflow-hidden">
                <img
                  src={APP_LOYALTY.phoneImage}
                  alt="Fresh barista latte art in Coffee Island mobile app"
                  loading="lazy"
                  className="w-full h-full object-cover photo-grade"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso/75 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-4 right-4 text-crema">
                  <p className="label-editorial text-[9px] text-crema/80">
                    RETAIL PRIVILEGE
                  </p>
                  <p className="font-serif text-xl font-light">
                    15% Off Retail Beans
                  </p>
                </div>
              </div>

              {/* Clean App Card Content */}
              <div className="p-4 space-y-3 bg-paper">
                <div className="flex items-baseline justify-between pb-3 hairline-b">
                  <div>
                    <p className="label-editorial text-[9px] text-stone">
                      NEAREST CAFÉ
                    </p>
                    <p className="font-serif text-base mt-0.5">
                      GK II · New Delhi
                    </p>
                  </div>
                  <span className="label-editorial text-[9px] text-bean">
                    OPEN NOW
                  </span>
                </div>

                <div className="flex items-center justify-between pt-1">
                  <div>
                    <p className="label-editorial text-[9px] text-stone">
                      QUICK ORDER
                    </p>
                    <p className="text-xs font-medium mt-0.5">
                      Global Blend Ethiopia · 75g
                    </p>
                  </div>
                  <span className="px-2.5 py-1.5 bg-ember text-paper rounded-[2px] label-editorial text-[9px]">
                    ₹279
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
