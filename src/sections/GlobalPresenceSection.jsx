import { motion, useReducedMotion } from 'framer-motion';
import { GLOBAL_COUNTRIES } from '../data/site';
import { EDITORIAL_EASE } from '../components/SplitText';

export function GlobalPresenceSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="global-presence"
      className="bg-crema text-espresso py-20 sm:py-24"
    >
      <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-10 border-b border-espresso/[0.08]">
          <div>
            <p className="label-editorial text-bean mb-3">
              ONE ISLAND, TWELVE COUNTRIES
            </p>
            <h2 className="font-sans font-semibold text-[clamp(28px,3.6vw,44px)] leading-[1.08] tracking-[-0.03em] text-espresso">
              Brewed across borders since 1999.
            </h2>
          </div>
          <p className="text-xs font-medium text-stone">
            India + 11 countries worldwide
          </p>
        </div>

        {/* Clean Architectural Country Grid (No messy slashes!) */}
        <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-4">
          {GLOBAL_COUNTRIES.map((country, idx) => (
            <motion.div
              key={country.name}
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{
                duration: prefersReduced ? 0.01 : 0.55,
                delay: prefersReduced ? 0 : idx * 0.03,
                ease: EDITORIAL_EASE,
              }}
              className={`px-5 py-4 rounded-xl border flex items-baseline justify-between gap-2 transition-colors ${
                country.highlight
                  ? 'bg-roast text-white border-roast shadow-subtle'
                  : 'bg-white text-espresso border-espresso/[0.07] hover:border-roast/30'
              }`}
            >
              <span className="text-base sm:text-lg font-semibold tracking-[-0.015em]">
                {country.name}
              </span>
              <span
                className={`text-[10px] font-semibold uppercase tracking-wider ${
                  country.highlight ? 'text-gold' : 'text-stone'
                }`}
              >
                {country.note}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
