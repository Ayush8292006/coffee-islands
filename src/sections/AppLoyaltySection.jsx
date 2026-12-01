import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { APP_LOYALTY } from '../data/editorial';
import { BRAND } from '../data/site';
import { ScrollScaleFrame, RevealUp } from '../components/ScrollReveal';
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
    prefersReduced ? [0, 0] : [-3, 3]
  );
  const phoneY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReduced ? [0, 0] : [16, -16]
  );

  return (
    <section
      id="app-loyalty"
      ref={sectionRef}
      className="bg-crema py-10 sm:py-16"
    >
      <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12">
        {/* Contained Architectural Forest Green Banner with Scroll Scale */}
        <ScrollScaleFrame>
          <div className="bg-roast text-white rounded-3xl overflow-hidden shadow-elevated grid grid-cols-1 lg:grid-cols-12">
            <RevealUp className="lg:col-span-7 p-8 sm:p-12 lg:p-16 flex flex-col justify-between">
            <div>
              <p className="label-editorial text-gold mb-4">APP &amp; LOYALTY</p>
              <h2 className="font-sans font-semibold text-[clamp(34px,4.6vw,58px)] leading-[1.03] tracking-[-0.035em] text-white">
                Sip. Save.{' '}
                <span className="font-serif italic font-medium text-gold text-[1.12em]">
                  Repeat.
                </span>
              </h2>
              <p className="mt-5 text-base sm:text-lg text-white/75 leading-relaxed max-w-lg">
                {APP_LOYALTY.description}
              </p>

              <ul className="mt-8 divide-y divide-white/10 border-y border-white/10 max-w-lg">
                {APP_LOYALTY.perks.map((perk, idx) => (
                  <li
                    key={perk}
                    className="py-3.5 flex items-baseline gap-4 text-sm text-white/90"
                  >
                    <span className="text-xs font-semibold text-gold">
                      0{idx + 1}
                    </span>
                    <span>{perk}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-9 flex flex-wrap gap-3.5">
              <a
                href="https://apps.apple.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="group min-h-[52px] px-6 py-2.5 rounded-full bg-white text-espresso hover:bg-gold transition-colors duration-300 flex items-center gap-4"
              >
                <div>
                  <p className="text-[9px] font-semibold uppercase tracking-widest opacity-60">
                    Download on the
                  </p>
                  <p className="text-sm font-semibold">App Store</p>
                </div>
                <DiagonalArrow className="w-4 h-4" />
              </a>

              <a
                href="https://play.google.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="group min-h-[52px] px-6 py-2.5 rounded-full bg-white/10 border border-white/20 hover:bg-white hover:text-espresso text-white transition-colors duration-300 flex items-center gap-4"
              >
                <div>
                  <p className="text-[9px] font-semibold uppercase tracking-widest opacity-70">
                    Get it on
                  </p>
                  <p className="text-sm font-semibold">Google Play</p>
                </div>
                <DiagonalArrow className="w-4 h-4" />
              </a>
            </div>
          </RevealUp>

          <div className="lg:col-span-5 bg-roast-dark px-6 py-12 sm:py-16 flex items-center justify-center overflow-hidden">
            <motion.div
              style={{ rotate: phoneRotate, y: phoneY }}
              className="w-[265px] sm:w-[290px] bg-espresso rounded-[34px] p-2.5 border border-white/15 shadow-elevated will-change-transform"
            >
              <div className="w-20 h-4 bg-black rounded-full mx-auto mb-2.5" />

              <div className="bg-white text-espresso rounded-[24px] overflow-hidden">
                <div className="px-4 py-3 flex items-center justify-between border-b border-espresso/[0.06]">
                  <img
                    src={BRAND.logoUrl}
                    alt="Coffee Island App"
                    className="h-5 w-auto object-contain brightness-0"
                  />
                  <span className="px-2.5 py-0.5 rounded-full bg-paper text-[9px] font-semibold tracking-wider uppercase text-roast">
                    ISLANDER PASS
                  </span>
                </div>

                <div className="relative h-40 overflow-hidden">
                  <img
                    src={APP_LOYALTY.phoneImage}
                    alt="Coffee Island barista pour"
                    loading="lazy"
                    className="w-full h-full object-cover photo-grade"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-espresso/80 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-4 right-4 text-white">
                    <p className="text-[9px] font-semibold uppercase tracking-widest text-gold">
                      RETAIL PRIVILEGE
                    </p>
                    <p className="text-base font-semibold">
                      15% Off Retail Beans
                    </p>
                  </div>
                </div>

                <div className="p-4 space-y-3 bg-white">
                  <div className="flex items-baseline justify-between pb-3 border-b border-espresso/[0.06]">
                    <div>
                      <p className="text-[9px] font-semibold uppercase tracking-widest text-stone">
                        NEAREST CAFÉ
                      </p>
                      <p className="text-sm font-semibold mt-0.5">
                        GK II · New Delhi
                      </p>
                    </div>
                    <span className="text-[10px] font-semibold text-roast">
                      ● Open
                    </span>
                  </div>

                  <div className="flex items-center justify-between pt-0.5">
                    <div>
                      <p className="text-[9px] font-semibold uppercase tracking-widest text-stone">
                        QUICK ORDER
                      </p>
                      <p className="text-xs font-semibold mt-0.5">
                        Global Blend Ethiopia · 75g
                      </p>
                    </div>
                    <span className="px-3 py-1 bg-roast text-white rounded-full text-[10px] font-semibold">
                      ₹279
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
          </div>
        </ScrollScaleFrame>
      </div>
    </section>
  );
}
