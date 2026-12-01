import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  COFFEE_COLLECTION_TABS,
  PRODUCTS,
  formatINR,
} from '../data/products';
import { SplitLines, EDITORIAL_EASE } from '../components/SplitText';
import { EditorialButton } from '../components/EditorialButton';
import { HairlineArrow } from '../assets/CoffeeAssets';
import { useCart } from '../context/CartContext';
import { useCursor } from '../context/CursorContext';

export function CoffeeCollectionSection() {
  const [activeTab, setActiveTab] = useState(COFFEE_COLLECTION_TABS[0].id);
  const [addedId, setAddedId] = useState(null);
  const { addItem } = useCart();
  const { setCursorMode, resetCursor } = useCursor();

  const tabProducts = PRODUCTS.filter(
    (p) => p.isCoffee && p.collection === activeTab
  );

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
      className="bg-espresso text-crema film-grain py-20 sm:py-28 lg:py-36 overflow-hidden"
    >
      <div className="relative z-10 max-w-editorial mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header + Sliding Tabs */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-10 sm:pb-14 hairline-b">
          <div className="lg:col-span-7">
            <p className="label-editorial text-ember mb-4">02 — THE COFFEE</p>
            <SplitLines
              as="h2"
              className="font-serif font-light text-[clamp(36px,5.5vw,76px)] leading-[1.02] tracking-[-0.025em]"
              lines={[
                'Every Coffee',
                <>
                  Tells a <span className="italic">Story.</span>
                </>,
              ]}
            />
          </div>

          {/* Tabs with sliding underline */}
          <div
            role="tablist"
            aria-label="Coffee Collections"
            className="lg:col-span-5 flex flex-wrap lg:justify-end gap-x-7 gap-y-3"
          >
            {COFFEE_COLLECTION_TABS.map((tab) => {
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
                  className={`relative pb-2.5 label-editorial text-[11px] sm:text-[12px] transition-colors min-h-[44px] flex items-end ${
                    isActive
                      ? 'text-crema'
                      : 'text-stone hover:text-crema/80'
                  }`}
                >
                  {tab.label}
                  {isActive && (
                    <motion.span
                      layoutId="coffee-tab-underline"
                      transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
                      className="absolute left-0 right-0 bottom-0 h-[1.5px] bg-ember"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Editorial Product Rows (NOT generic cards!) */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
            className="divide-y divide-stone/25"
          >
            {tabProducts.map((product, index) => (
              <article
                key={product.id}
                className="py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                {/* Visual Stage */}
                <Link
                  to={`/product/${product.slug}`}
                  onMouseEnter={() => setCursorMode('label', 'View')}
                  onMouseLeave={resetCursor}
                  className={`lg:col-span-5 group relative overflow-hidden rounded-[4px] ${
                    index % 2 === 1 ? 'lg:order-2' : ''
                  }`}
                >
                  <div className="relative aspect-[4/3] bg-roast/90 flex items-center justify-center overflow-hidden hairline-all">
                    <motion.img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.75, ease: EDITORIAL_EASE }}
                      className={`w-full h-full transition-transform duration-700 ease-editorial group-hover:scale-[1.04] ${
                        product.isPackCutout
                          ? 'object-contain p-7 sm:p-10'
                          : 'object-cover photo-grade-dark'
                      }`}
                    />
                    <span className="absolute top-4 left-4 label-editorial text-[10px] text-crema/70">
                      0{index + 1} / {product.weight}
                    </span>
                    {product.accentNote && (
                      <span className="absolute bottom-4 right-4 label-editorial text-[10px] text-ember">
                        {product.accentNote}
                      </span>
                    )}
                  </div>
                </Link>

                {/* Editorial Details */}
                <div
                  className={`lg:col-span-7 flex flex-col justify-between ${
                    index % 2 === 1 ? 'lg:order-1 lg:pr-6' : 'lg:pl-6'
                  }`}
                >
                  <div>
                    <p className="label-editorial text-stone mb-3">
                      {product.origin}
                    </p>
                    <Link
                      to={`/product/${product.slug}`}
                      className="inline-block group"
                    >
                      <h3 className="font-serif font-light text-[clamp(30px,4vw,52px)] leading-[1.06] tracking-[-0.02em] text-crema group-hover:text-ember transition-colors duration-300">
                        {product.name}
                      </h3>
                    </Link>

                    <p className="mt-5 text-base sm:text-lg text-crema/75 font-light leading-relaxed max-w-xl">
                      {product.description}
                    </p>

                    {/* Tasting Notes Line */}
                    {product.tastingNotes && (
                      <div className="mt-6 pt-5 hairline-t flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-stone">
                        <span className="label-editorial text-[10px] text-bean">
                          NOTES
                        </span>
                        {product.tastingNotes.map((note, idx) => (
                          <span key={note} className="text-crema/80">
                            {note}
                            {idx < product.tastingNotes.length - 1 ? ' ·' : ''}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Price + Actions */}
                  <div className="mt-8 pt-6 hairline-t flex flex-wrap items-center justify-between gap-6">
                    <div className="flex items-baseline gap-4">
                      <span className="font-serif text-3xl sm:text-4xl font-light text-crema">
                        {formatINR(product.price)}
                      </span>
                      <span className="label-editorial text-stone text-[11px]">
                        / {product.weight} PACK
                      </span>
                    </div>

                    <div className="flex items-center gap-5">
                      <EditorialButton
                        onClick={() => handleAdd(product)}
                        variant="ember"
                        added={addedId === product.id}
                      >
                        Add to Cart
                      </EditorialButton>

                      <Link
                        to={`/product/${product.slug}`}
                        className="group inline-flex items-center gap-2 label-editorial text-[11px] text-crema/80 hover:text-crema"
                      >
                        <span className="editorial-underline">Tasting Profile</span>
                        <HairlineArrow className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Bottom CTA */}
        <div className="pt-10 hairline-t flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-sm text-stone">
            Roasted in small batches. Ground to order or sealed as whole beans.
          </p>
          <Link
            to="/shop?category=Beans+%26+Powders"
            className="group inline-flex items-center gap-2.5 label-editorial text-crema hover:text-ember transition-colors"
          >
            <span className="editorial-underline">View Full Coffee Archive</span>
            <HairlineArrow className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
