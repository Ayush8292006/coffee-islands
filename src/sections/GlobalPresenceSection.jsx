import { motion, useReducedMotion } from 'framer-motion';
import { GLOBAL_COUNTRIES } from '../data/site';
import { EDITORIAL_EASE } from '../components/SplitText';

export function GlobalPresenceSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="global-presence"
      className="bg-crema text-espresso py-20 sm:py-28 lg:py-36 hairline-b"
    >
      <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-10 sm:pb-14 hairline-b">
          <div>
            <p className="label-editorial text-bean mb-3">
              08 — ONE ISLAND, TWELVE COUNTRIES
            </p>
            <h2 className="font-serif font-light text-[clamp(28px,3.6vw,48px)] leading-[1.1] tracking-[-0.02em]">
              Brewed across borders since <span className="italic">1999.</span>
            </h2>
          </div>
          <p className="label-editorial text-stone text-[11px]">
            INDIA + 11 COUNTRIES WORLDWIDE
          </p>
        </div>

        {/* Minimal Typographic List of the 12 Countries */}
        <div className="pt-12 sm:pt-16 flex flex-wrap items-baseline gap-x-8 sm:gap-x-12 gap-y-5 sm:gap-y-7">
          {GLOBAL_COUNTRIES.map((country, idx) => (
            <motion.div
              key={country.name}
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: prefersReduced ? 0.01 : 0.75,
                delay: prefersReduced ? 0 : idx * 0.055,
                ease: EDITORIAL_EASE,
              }}
              className="group relative inline-flex items-baseline gap-2.5"
            >
              <span
                className={`font-serif font-light text-[clamp(32px,5vw,66px)] leading-[1.06] tracking-[-0.025em] editorial-underline cursor-default transition-colors ${
                  country.highlight
                    ? 'text-ember italic font-normal'
                    : 'text-espresso/90 hover:text-espresso'
                }`}
              >
                {country.name}
              </span>

              {country.highlight ? (
                <span className="label-editorial text-[11px] text-ember">
                  — {country.note}
                </span>
              ) : (
                <span className="label-editorial text-[9px] text-stone opacity-0 group-hover:opacity-100 transition-opacity duration-300 hidden sm:inline">
                  {country.note}
                </span>
              )}

              {idx < GLOBAL_COUNTRIES.length - 1 && (
                <span
                  aria-hidden="true"
                  className="text-stone/40 font-serif text-2xl sm:text-4xl ml-4 sm:ml-6 select-none"
                >
                  /
                </span>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
