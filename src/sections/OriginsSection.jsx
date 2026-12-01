import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ORIGINS_PANELS } from '../data/editorial';
import { EDITORIAL_EASE } from '../components/SplitText';
import { RevealUp, ScrollScaleFrame } from '../components/ScrollReveal';
import { HairlineArrow } from '../assets/CoffeeAssets';
import { useCursor } from '../context/CursorContext';

export function OriginsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const { setCursorMode, resetCursor } = useCursor();
  const activePanel = ORIGINS_PANELS[activeIndex];

  return (
    <section
      id="origins"
      aria-label="Coffee Origins"
      className="bg-crema text-espresso py-20 sm:py-28"
    >
      <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12">
        <RevealUp className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10">
          <div>
            <p className="label-editorial text-bean mb-3">SINGLE ESTATE &amp; BLENDS</p>
            <h2 className="font-sans font-semibold text-[clamp(30px,4.2vw,50px)] leading-[1.06] tracking-[-0.03em] text-espresso">
              Sourced Directly from Origin.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Select Coffee Origin"
            className="inline-flex flex-wrap gap-1.5 p-1.5 rounded-full bg-paper border border-espresso/[0.06]"
          >
            {ORIGINS_PANELS.map((panel, idx) => {
              const selected = idx === activeIndex;
              return (
                <button
                  key={panel.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveIndex(idx)}
                  onMouseEnter={() => setCursorMode('pointer')}
                  onMouseLeave={resetCursor}
                  className={`px-4 sm:px-5 py-2 rounded-full text-xs font-semibold transition-all min-h-[38px] ${
                    selected
                      ? 'bg-roast text-white shadow-sm'
                      : 'text-espresso/75 hover:text-espresso'
                  }`}
                >
                  {panel.name}
                </button>
              );
            })}
          </div>
        </RevealUp>

        {/* Scroll-Scrubbed Scale Frame */}
        <ScrollScaleFrame>
          <div className="relative rounded-3xl overflow-hidden bg-espresso text-white min-h-[460px] sm:min-h-[540px] flex items-end shadow-card">
            <AnimatePresence mode="wait">
              <motion.div
                key={activePanel.id}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
                className="absolute inset-0"
              >
                <img
                  src={activePanel.image}
                  alt={activePanel.alt}
                  loading="lazy"
                  className="w-full h-full object-cover photo-grade-dark"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#141210]/90 via-[#141210]/45 to-[#141210]/20"
                />
              </motion.div>
            </AnimatePresence>

            <AnimatePresence mode="wait">
              <motion.div
                key={activePanel.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
                className="relative z-10 w-full p-7 sm:p-12 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end"
              >
                <div className="lg:col-span-7">
                  <p className="label-editorial text-gold mb-3">
                    {activePanel.index} · {activePanel.coordinates}
                  </p>
                  <h3 className="font-sans font-semibold text-[clamp(36px,5vw,64px)] leading-[1.0] tracking-[-0.035em] text-white">
                    {activePanel.name}
                  </h3>
                  <p className="font-serif italic text-2xl sm:text-3xl text-gold/95 mt-2">
                    “{activePanel.subtitle}”
                  </p>
                </div>

                <div className="lg:col-span-5 flex flex-col items-start lg:pl-6">
                  <p className="text-sm sm:text-base text-white/85 leading-relaxed">
                    {activePanel.description}
                  </p>
                  <Link
                    to={`/product/${activePanel.productSlug}`}
                    onMouseEnter={() => setCursorMode('label', 'View')}
                    onMouseLeave={resetCursor}
                    className="group mt-6 inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-white text-espresso hover:bg-gold transition-colors text-xs font-semibold"
                  >
                    <span>{activePanel.ctaLabel}</span>
                    <HairlineArrow className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </ScrollScaleFrame>
      </div>
    </section>
  );
}
