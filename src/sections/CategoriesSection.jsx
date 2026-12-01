import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CATEGORY_TILES } from '../data/editorial';
import { SplitLines, EDITORIAL_EASE } from '../components/SplitText';
import { HairlineArrow } from '../assets/CoffeeAssets';
import { useCursor } from '../context/CursorContext';

export function CategoriesSection() {
  const { setCursorMode, resetCursor } = useCursor();

  return (
    <section
      id="categories"
      className="bg-crema text-espresso py-20 sm:py-28 lg:py-36"
    >
      <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-10 sm:pb-14 hairline-b">
          <div>
            <p className="label-editorial text-bean mb-4">
              04 — SHOP BY CATEGORY
            </p>
            <SplitLines
              as="h2"
              className="font-serif font-light text-[clamp(34px,5vw,68px)] leading-[1.02] tracking-[-0.02em]"
              lines={[
                'Curated for the',
                <>
                  Daily <span className="italic">Ritual.</span>
                </>,
              ]}
            />
          </div>

          <Link
            to="/shop"
            onMouseEnter={() => setCursorMode('pointer')}
            onMouseLeave={resetCursor}
            className="group inline-flex items-center gap-2.5 label-editorial text-espresso hover:text-ember transition-colors pb-1"
          >
            <span className="editorial-underline">Browse All 9 Categories</span>
            <HairlineArrow className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Asymmetric Editorial Grid (2-col on mobile, 12-col editorial bento on md+) */}
        <div className="mt-10 sm:mt-14 grid grid-cols-2 md:grid-cols-12 gap-4 sm:gap-6">
          {CATEGORY_TILES.map((tile, idx) => (
            <motion.div
              key={tile.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.85,
                delay: idx * 0.06,
                ease: EDITORIAL_EASE,
              }}
              className={`${tile.span} ${
                idx === 0 ? 'col-span-2 md:col-span-6' : 'col-span-1'
              }`}
            >
              <Link
                to={`/shop?category=${encodeURIComponent(tile.category)}`}
                onMouseEnter={() => setCursorMode('label', 'View')}
                onMouseLeave={resetCursor}
                className="group flex flex-col h-full"
              >
                <div
                  className={`relative flex-1 overflow-hidden bg-paper rounded-[4px] hairline-all ${tile.aspect}`}
                >
                  <img
                    src={tile.image}
                    alt={tile.label}
                    loading="lazy"
                    className={`w-full h-full transition-transform duration-700 ease-editorial group-hover:scale-[1.04] ${
                      tile.isCutout
                        ? 'object-contain p-5 sm:p-8'
                        : 'object-cover photo-grade'
                    }`}
                  />
                </div>

                <div className="pt-3.5 pb-1 flex items-center justify-between gap-2 hairline-b">
                  <div className="min-w-0">
                    <h3 className="label-editorial text-[11px] sm:text-[12px] text-espresso group-hover:text-ember transition-colors truncate">
                      {tile.label}
                    </h3>
                    <p className="text-xs text-stone mt-0.5 hidden sm:block truncate">
                      {tile.caption}
                    </p>
                  </div>
                  <span className="shrink-0 overflow-hidden w-5 h-5 flex items-center justify-center text-espresso group-hover:text-ember">
                    <HairlineArrow className="w-4 h-4 -translate-x-1 opacity-60 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-400 ease-editorial" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
