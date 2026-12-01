import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CATEGORY_TILES } from '../data/editorial';
import { EDITORIAL_EASE } from '../components/SplitText';
import { RevealUp } from '../components/ScrollReveal';
import { HairlineArrow } from '../assets/CoffeeAssets';
import { useCursor } from '../context/CursorContext';

export function CategoriesSection() {
  const { setCursorMode, resetCursor } = useCursor();

  return (
    <section
      id="categories"
      className="bg-crema text-espresso pb-20 sm:pb-28 pt-6"
    >
      <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12">
        <RevealUp className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-10 border-b border-espresso/[0.08]">
          <div>
            <p className="label-editorial text-bean mb-3">SHOP BY CATEGORY</p>
            <h2 className="font-sans font-semibold text-[clamp(30px,4.2vw,48px)] leading-[1.06] tracking-[-0.03em] text-espresso">
              Curated for the Daily Ritual.
            </h2>
          </div>

          <Link
            to="/shop"
            onMouseEnter={() => setCursorMode('pointer')}
            onMouseLeave={resetCursor}
            className="group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-roast hover:text-espresso transition-colors pb-1"
          >
            <span className="editorial-underline">Browse All Categories</span>
            <HairlineArrow className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </RevealUp>

        <div className="md:hidden mt-6 flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.12em] text-stone">
          <span>{CATEGORY_TILES.length} Categories</span>
          <span>Swipe →</span>
        </div>

        <div className="mt-4 md:mt-10 flex md:grid md:grid-cols-12 gap-4 sm:gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar -mx-5 px-5 md:mx-0 md:px-0 pb-2 md:pb-0">
          {CATEGORY_TILES.map((tile, idx) => (
            <motion.div
              key={tile.id}
              initial={{ opacity: 0, y: 28, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{
                duration: 0.72,
                delay: idx * 0.055,
                ease: EDITORIAL_EASE,
              }}
              className={`w-[70vw] max-w-[270px] shrink-0 snap-start md:w-auto md:max-w-none ${tile.span}`}
            >
              <Link
                to={`/shop?category=${encodeURIComponent(tile.category)}`}
                onMouseEnter={() => setCursorMode('label', 'Explore')}
                onMouseLeave={resetCursor}
                className="group flex flex-col h-full bg-white rounded-2xl border border-espresso/[0.07] hover:border-roast/25 hover:shadow-card transition-all duration-400 overflow-hidden"
              >
                <div
                  className={`relative flex-1 overflow-hidden bg-paper aspect-[4/3] md:aspect-auto ${tile.aspect}`}
                >
                  <img
                    src={tile.image}
                    alt={tile.label}
                    loading="lazy"
                    className={`w-full h-full transition-transform duration-700 ease-editorial group-hover:scale-[1.06] ${
                      tile.isCutout
                        ? 'object-contain p-5 sm:p-8'
                        : 'object-cover photo-grade'
                    }`}
                  />
                </div>

                <div className="px-4 sm:px-5 py-4 bg-white border-t border-espresso/[0.06] flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <h3 className="text-sm sm:text-[15px] font-semibold tracking-[-0.015em] text-espresso group-hover:text-roast transition-colors leading-snug">
                      {tile.label}
                    </h3>
                    <p className="text-xs text-stone mt-0.5 hidden sm:block truncate">
                      {tile.caption}
                    </p>
                  </div>
                  <span className="shrink-0 w-8 h-8 rounded-full bg-paper group-hover:bg-roast group-hover:text-white flex items-center justify-center text-espresso transition-colors duration-300">
                    <HairlineArrow className="w-3.5 h-3.5" />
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
