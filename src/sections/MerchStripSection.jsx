import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PRODUCTS, formatINR } from '../data/products';
import { RevealUp, StaggerReveal, StaggerCard } from '../components/ScrollReveal';
import { EditorialButton } from '../components/EditorialButton';
import { HairlineArrow } from '../assets/CoffeeAssets';
import { useCart } from '../context/CartContext';
import { useCursor } from '../context/CursorContext';

export function MerchStripSection() {
  const merchItems = PRODUCTS.filter((p) => p.isMerch);
  const [addedId, setAddedId] = useState(null);
  const { addItem } = useCart();
  const { setCursorMode, resetCursor } = useCursor();

  const handleAdd = (product) => {
    addItem(product, 1, product.weight);
    setAddedId(product.id);
    setTimeout(() => {
      setAddedId((curr) => (curr === product.id ? null : curr));
    }, 1500);
  };

  return (
    <section
      id="merchandise"
      className="bg-paper text-espresso py-20 sm:py-28"
    >
      <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12">
        <RevealUp className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-10 border-b border-espresso/[0.08]">
          <div>
            <p className="label-editorial text-bean mb-3">ISLANDER OBJECTS</p>
            <h2 className="font-sans font-semibold text-[clamp(30px,4vw,48px)] leading-[1.06] tracking-[-0.03em] text-espresso">
              Carry the Ritual.
            </h2>
          </div>

          <Link
            to="/shop?category=Merchandise"
            className="group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-roast hover:text-espresso transition-colors"
          >
            <span className="editorial-underline">Shop Merchandise</span>
            <HairlineArrow className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </RevealUp>

        <div className="md:hidden mt-6 flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.12em] text-stone">
          <span>{merchItems.length} Objects</span>
          <span>Swipe →</span>
        </div>

        <StaggerReveal
          stagger={0.09}
          className="mt-4 md:mt-10 flex md:grid md:grid-cols-3 gap-4 md:gap-7 overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar -mx-5 px-5 md:mx-0 md:px-0 pb-2 md:pb-0"
        >
          {merchItems.map((item) => (
            <StaggerCard
              key={item.id}
              className="w-[78vw] max-w-[300px] shrink-0 snap-start md:w-auto md:max-w-none flex"
            >
              <article className="group w-full bg-white rounded-2xl p-3.5 border border-espresso/[0.07] hover:border-roast/25 hover:shadow-card transition-all duration-400 flex flex-col justify-between">
              <Link
                to={`/product/${item.slug}`}
                onMouseEnter={() => setCursorMode('label', 'View')}
                onMouseLeave={resetCursor}
                className="relative aspect-[4/4] rounded-xl overflow-hidden flex items-center justify-center bg-paper"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                  className={`w-full h-full transition-transform duration-700 ease-editorial group-hover:scale-[1.04] ${
                    item.isPackCutout
                      ? `object-contain p-8 ${
                          item.darkVariant
                            ? 'invert-[0.88] contrast-125 brightness-95'
                            : ''
                        }`
                      : 'object-cover photo-grade'
                  }`}
                />
                <span className="absolute top-3.5 left-3.5 px-2.5 py-1 bg-white/95 rounded-full text-[10px] font-semibold tracking-wider uppercase text-espresso/80">
                  {item.weight}
                </span>
              </Link>

              <div className="px-2 pt-5 pb-2 flex items-end justify-between gap-4">
                <div className="min-w-0">
                  <Link
                    to={`/product/${item.slug}`}
                    className="text-base sm:text-lg font-semibold tracking-[-0.015em] text-espresso group-hover:text-roast transition-colors block leading-snug"
                  >
                    {item.name}
                  </Link>
                  <p className="mt-1 text-sm font-medium text-stone">
                    {formatINR(item.price)}
                  </p>
                </div>

                <EditorialButton
                  onClick={() => handleAdd(item)}
                  variant="ember"
                  size="sm"
                  added={addedId === item.id}
                >
                  Add
                </EditorialButton>
              </div>
              </article>
            </StaggerCard>
          ))}
        </StaggerReveal>
      </div>
    </section>
  );
}
