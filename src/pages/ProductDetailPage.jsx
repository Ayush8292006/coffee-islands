import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Plus, Minus } from 'lucide-react';
import { PageTransition } from '../components/PageTransition';
import { EditorialButton } from '../components/EditorialButton';
import { PRODUCTS, formatINR } from '../data/products';
import { BRAND } from '../data/site';
import { HairlineArrow } from '../assets/CoffeeAssets';
import { useCart } from '../context/CartContext';

export function ProductDetailPage() {
  const { slug } = useParams();
  const product =
    PRODUCTS.find((p) => p.slug === slug) ||
    PRODUCTS.find((p) => p.slug === 'global-blend-ethiopia') ||
    PRODUCTS[0];

  const [selectedGrind, setSelectedGrind] = useState(
    product.grindOptions?.[0] || product.weight
  );
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const { addItem, openCart } = useCart();

  useEffect(() => {
    setSelectedGrind(product.grindOptions?.[0] || product.weight);
    setQuantity(1);
    setAdded(false);
  }, [product]);

  const related = PRODUCTS.filter(
    (p) => p.id !== product.id && (p.category === product.category || p.isCoffee)
  ).slice(0, 3);

  const handleAddToCart = () => {
    addItem(product, quantity, selectedGrind);
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };

  return (
    <PageTransition>
      <main className="bg-white text-espresso pt-32 sm:pt-36 pb-24 min-h-screen">
        <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12">
          <nav
            aria-label="Breadcrumb"
            className="pb-6 mb-10 border-b border-black/[0.08] flex items-center gap-2 text-xs font-medium text-stone"
          >
            <Link to="/" className="hover:text-espresso">
              Home
            </Link>
            <span>/</span>
            <Link to="/shop" className="hover:text-espresso">
              Shop
            </Link>
            <span>/</span>
            <span className="text-espresso font-semibold">{product.name}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <div className="lg:col-span-6">
              <div className="relative aspect-[4/4] rounded-2xl overflow-hidden border border-black/[0.06] flex items-center justify-center bg-paper">
                <img
                  src={product.image}
                  alt={product.name}
                  className={`w-full h-full ${
                    product.isPackCutout
                      ? `object-contain p-10 sm:p-16 ${
                          product.darkVariant
                            ? 'invert-[0.88] contrast-125 brightness-95'
                            : ''
                        }`
                      : 'object-cover photo-grade'
                  }`}
                />
                <span className="absolute top-5 left-5 px-3 py-1 rounded-full bg-white/90 text-[10px] font-semibold uppercase tracking-wider text-espresso">
                  {product.category}
                </span>
              </div>
            </div>

            <div className="lg:col-span-6 lg:pt-2">
              <p className="label-editorial text-ember">{product.origin}</p>
              <h1 className="font-sans font-semibold text-[clamp(32px,4.5vw,56px)] leading-[1.05] tracking-[-0.035em] mt-3">
                {product.name}
              </h1>

              <div className="mt-5 flex items-baseline gap-4">
                <p className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em]">
                  {formatINR(product.price)}
                </p>
                <span className="text-xs font-medium text-stone">
                  {product.weight} · Inclusive of all taxes
                </span>
              </div>

              <p className="mt-6 text-base sm:text-lg text-espresso/75 leading-relaxed">
                {product.description}
              </p>

              {(product.roastProfile || product.altitude || product.process) && (
                <dl className="mt-8 grid grid-cols-3 gap-4 p-5 bg-paper rounded-2xl border border-black/[0.06]">
                  {product.roastProfile && (
                    <div>
                      <dt className="label-editorial text-[9px] text-stone">
                        ROAST
                      </dt>
                      <dd className="text-sm font-semibold mt-1">
                        {product.roastProfile}
                      </dd>
                    </div>
                  )}
                  {product.altitude && (
                    <div>
                      <dt className="label-editorial text-[9px] text-stone">
                        ALTITUDE
                      </dt>
                      <dd className="text-sm font-semibold mt-1">
                        {product.altitude}
                      </dd>
                    </div>
                  )}
                  {product.process && (
                    <div>
                      <dt className="label-editorial text-[9px] text-stone">
                        PROCESS
                      </dt>
                      <dd className="text-sm font-semibold mt-1">
                        {product.process}
                      </dd>
                    </div>
                  )}
                </dl>
              )}

              {product.tastingNotes && (
                <div className="mt-7">
                  <p className="label-editorial text-[10px] text-stone mb-3">
                    TASTING NOTES
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {product.tastingNotes.map((note) => (
                      <span
                        key={note}
                        className="px-3.5 py-1.5 bg-paper border border-black/[0.06] rounded-full text-xs font-medium text-espresso"
                      >
                        {note}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {product.grindOptions && (
                <div className="mt-8">
                  <p className="label-editorial text-[10px] text-stone mb-3">
                    SELECT GRIND
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {product.grindOptions.map((option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setSelectedGrind(option)}
                        className={`min-h-[40px] px-4 py-2 rounded-full text-xs font-semibold transition-colors ${
                          selectedGrind === option
                            ? 'bg-espresso text-white'
                            : 'bg-paper text-espresso/80 border border-black/[0.08] hover:border-espresso'
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-9 pt-7 border-t border-black/[0.08] flex flex-wrap items-center gap-4">
                <div className="inline-flex items-center bg-paper border border-black/10 rounded-full h-[52px] px-1">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="w-11 h-11 rounded-full flex items-center justify-center hover:bg-white transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-9 text-center text-sm font-semibold">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    aria-label="Increase quantity"
                    className="w-11 h-11 rounded-full flex items-center justify-center hover:bg-white transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <EditorialButton
                  onClick={handleAddToCart}
                  variant="espresso"
                  size="lg"
                  added={added}
                  className="flex-1 min-w-[200px]"
                >
                  Add to Cart — {formatINR(product.price * quantity)}
                </EditorialButton>

                {added && (
                  <button
                    type="button"
                    onClick={openCart}
                    className="text-xs font-semibold text-ember editorial-underline"
                  >
                    View Cart
                  </button>
                )}
              </div>

              <p className="mt-4 text-xs text-stone">
                Free shipping across India on orders above{' '}
                {formatINR(BRAND.freeShippingThreshold)}. Freshly packed in
                aroma-sealed pouches.
              </p>
            </div>
          </div>

          <section className="mt-24 pt-14 border-t border-black/[0.08]">
            <div className="flex items-end justify-between gap-4 mb-10">
              <div>
                <p className="label-editorial text-ember mb-2">PAIR &amp; EXPLORE</p>
                <h2 className="font-sans font-semibold text-3xl sm:text-4xl tracking-[-0.03em]">
                  Related{' '}
                  <span className="font-serif italic font-normal text-ember text-[1.12em]">
                    Selections
                  </span>
                </h2>
              </div>
              <Link
                to="/shop"
                className="group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] hover:text-ember"
              >
                <span className="editorial-underline">All Products</span>
                <HairlineArrow className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
              {related.map((item) => (
                <Link
                  key={item.id}
                  to={`/product/${item.slug}`}
                  className="group block bg-white rounded-2xl p-3 border border-black/[0.07] hover:border-black/20 hover:shadow-subtle transition-all"
                >
                  <div className="aspect-[4/3] bg-paper rounded-xl overflow-hidden flex items-center justify-center">
                    <img
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                      className={`w-full h-full transition-transform duration-700 ease-editorial group-hover:scale-[1.04] ${
                        item.isPackCutout
                          ? 'object-contain p-7'
                          : 'object-cover photo-grade'
                      }`}
                    />
                  </div>
                  <div className="px-1.5 pt-4 pb-1 flex items-baseline justify-between gap-4">
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-wider text-stone">
                        {item.origin}
                      </p>
                      <h3 className="text-lg font-semibold tracking-[-0.02em] group-hover:text-ember transition-colors mt-0.5">
                        {item.name}
                      </h3>
                    </div>
                    <span className="text-base font-semibold">
                      {formatINR(item.price)}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </main>
    </PageTransition>
  );
}
