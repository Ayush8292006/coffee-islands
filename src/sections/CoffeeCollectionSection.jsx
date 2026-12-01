import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  COFFEE_COLLECTION_TABS,
  PRODUCTS,
  formatINR,
} from '../data/products';
import { EDITORIAL_EASE } from '../components/SplitText';
import { RevealUp, StaggerReveal, StaggerCard } from '../components/ScrollReveal';
import { EditorialButton } from '../components/EditorialButton';
import { HairlineArrow } from '../assets/CoffeeAssets';
import { useCart } from '../context/CartContext';
import { useCursor } from '../context/CursorContext';

export function CoffeeCollectionSection() {
  const [activeTab, setActiveTab] = useState('all');
  const [addedId, setAddedId] = useState(null);
  const { addItem } = useCart();
  const { setCursorMode, resetCursor } = useCursor();

  const allCoffee = PRODUCTS.filter((p) => p.isCoffee);
  const visibleProducts =
    activeTab === 'all'
      ? allCoffee
      : allCoffee.filter((p) => p.collection === activeTab);

  const tabs = [{ id: 'all', label: 'All Roasts' }, ...COFFEE_COLLECTION_TABS];

  const handleAdd = (product) => {
    addItem(product, 1, 'Whole Bean');
    setAddedId(product.id);
    setTimeout(() => {
      setAddedId((curr) => (curr === product.id ? null : curr));
    }, 1500);
  };

  return (
    <section
      id="the-coffee"
      className="bg-crema text-espresso py-20 sm:py-28"
    >
      <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12">
        <RevealUp className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-espresso/[0.08]">
          <div>
            <p className="label-editorial text-bean mb-3">
              SIGNATURE ROASTERY COLLECTION
            </p>
            <h2 className="font-sans font-semibold text-[clamp(32px,4.2vw,52px)] leading-[1.06] tracking-[-0.03em] text-espresso">
              Every Coffee Tells a Story.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Coffee Collections"
            className="w-full lg:w-auto min-w-0 flex flex-nowrap overflow-x-auto no-scrollbar gap-1.5 p-1.5 rounded-full bg-paper border border-espresso/[0.06]"
          >
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  onMouseEnter={() => setCursorMode('pointer')}
                  onMouseLeave={resetCursor}
                  className={`relative shrink-0 whitespace-nowrap px-4 sm:px-5 py-2 rounded-full text-xs font-semibold transition-colors min-h-[38px] ${
                    isActive
                      ? 'text-white'
                      : 'text-espresso/70 hover:text-espresso'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="coffee-tab-pill"
                      transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
                      className="absolute inset-0 rounded-full bg-roast"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </RevealUp>

        {/* Mobile Swipe Hint */}
        <div className="md:hidden mt-6 flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.12em] text-stone">
          <span>{visibleProducts.length} Roasts</span>
          <span>Swipe →</span>
        </div>

        {/* Horizontal Snap Carousel on Mobile / 3-Col Staggered Grid on Desktop */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
          >
            <StaggerReveal
              stagger={0.08}
              className="mt-4 md:mt-10 flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-7 overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar -mx-5 px-5 md:mx-0 md:px-0 pb-2 md:pb-0"
            >
              {visibleProducts.map((product) => (
                <StaggerCard
                  key={product.id}
                  className="w-[80vw] max-w-[320px] shrink-0 snap-start md:w-auto md:max-w-none flex"
                >
                  <article className="group w-full bg-white rounded-2xl p-4 border border-espresso/[0.07] hover:border-roast/25 hover:shadow-card transition-all duration-400 flex flex-col justify-between">
                    <div>
                      <Link
                        to={`/product/${product.slug}`}
                        onMouseEnter={() => setCursorMode('label', 'View')}
                        onMouseLeave={resetCursor}
                        className="relative block aspect-[4/3] rounded-xl overflow-hidden bg-paper"
                      >
                        <img
                          src={product.image}
                          alt={product.name}
                          loading="lazy"
                          className={`w-full h-full transition-transform duration-700 ease-editorial group-hover:scale-[1.05] ${
                            product.isPackCutout
                              ? 'object-contain p-6'
                              : 'object-cover photo-grade'
                          }`}
                        />
                        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/95 text-[10px] font-semibold tracking-wider uppercase text-espresso">
                          {product.weight}
                        </span>
                        {product.accentNote && (
                          <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-roast text-[10px] font-semibold tracking-wider uppercase text-white">
                            {product.accentNote}
                          </span>
                        )}
                      </Link>

                      <div className="pt-5 px-1">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-bean">
                          {product.origin}
                        </p>
                        <Link
                          to={`/product/${product.slug}`}
                          className="mt-1 block text-xl font-semibold tracking-[-0.02em] text-espresso group-hover:text-roast transition-colors"
                        >
                          {product.name}
                        </Link>
                        <p className="mt-2 text-sm text-stone leading-relaxed line-clamp-2">
                          {product.description}
                        </p>

                        {product.tastingNotes && (
                          <div className="mt-4 flex flex-wrap gap-1.5">
                            {product.tastingNotes.slice(0, 3).map((note) => (
                              <span
                                key={note}
                                className="px-2.5 py-1 rounded-full bg-crema border border-espresso/[0.06] text-[11px] font-medium text-espresso/75"
                              >
                                {note}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="mt-6 pt-4 px-1 border-t border-espresso/[0.07] flex items-center justify-between gap-4">
                      <div>
                        <span className="text-xl font-semibold tracking-[-0.02em] text-espresso">
                          {formatINR(product.price)}
                        </span>
                        <span className="text-xs text-stone ml-1.5">
                          / {product.weight}
                        </span>
                      </div>

                      <EditorialButton
                        onClick={() => handleAdd(product)}
                        variant="ember"
                        size="sm"
                        added={addedId === product.id}
                      >
                        Add to Cart
                      </EditorialButton>
                    </div>
                  </article>
                </StaggerCard>
              ))}
            </StaggerReveal>
          </motion.div>
        </AnimatePresence>

        <RevealUp
          delay={0.12}
          className="mt-12 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-8 border-t border-espresso/[0.08]"
        >
          <p className="text-sm text-stone">
            Freshly roasted in small batches. Free shipping above ₹599 across
            India.
          </p>
          <Link
            to="/shop"
            className="group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-roast hover:text-espresso transition-colors"
          >
            <span className="editorial-underline">Shop All Products</span>
            <HairlineArrow className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </RevealUp>
      </div>
    </section>
  );
}
