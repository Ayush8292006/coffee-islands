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
      <main className="bg-crema text-espresso pt-32 sm:pt-36 pb-24 min-h-screen">
        <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="pb-6 mb-10 hairline-b flex items-center gap-2 label-editorial text-[10px] text-stone"
          >
            <Link to="/" className="hover:text-espresso">
              Home
            </Link>
            <span>/</span>
            <Link to="/shop" className="hover:text-espresso">
              Shop
            </Link>
            <span>/</span>
            <span className="text-espresso">{product.name}</span>
          </nav>

          {/* Product Split Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            {/* Large Product Stage */}
            <div className="lg:col-span-6">
              <div className="relative aspect-[4/4] rounded-[4px] overflow-hidden hairline-all flex items-center justify-center bg-paper">
                <img
                  src={product.image}
                  alt={product.name}
                  className={`w-full h-full ${
                    product.isPackCutout
                      ? `object-contain p-10 sm:p-16 ${
                          product.darkVariant
                            ? 'brightness-[0.22] contrast-150'
                            : ''
                        }`
                      : 'object-cover photo-grade'
                  }`}
                />
                <span className="absolute top-5 left-5 label-editorial text-[10px] text-stone">
                  {product.category}
                </span>
              </div>
            </div>

            {/* Editorial Product Info */}
            <div className="lg:col-span-6 lg:pt-2">
              <p className="label-editorial text-bean">{product.origin}</p>
              <h1 className="font-serif font-light text-[clamp(34px,4.8vw,60px)] leading-[1.04] tracking-[-0.02em] mt-3">
                {product.name}
              </h1>

              <div className="mt-5 flex items-baseline gap-4">
                <p className="font-serif text-3xl sm:text-4xl font-light">
                  {formatINR(product.price)}
                </p>
                <span className="label-editorial text-stone text-[11px]">
                  {product.weight} · INCLUSIVE OF ALL TAXES
                </span>
              </div>

              <p className="mt-6 text-base sm:text-lg text-espresso/80 font-light leading-relaxed">
                {product.description}
              </p>

              {/* Origin Specs */}
              {(product.roastProfile || product.altitude || product.process) && (
                <dl className="mt-8 grid grid-cols-3 gap-4 py-5 hairline-t hairline-b">
                  {product.roastProfile && (
                    <div>
                      <dt className="label-editorial text-[9px] text-stone">
                        ROAST
                      </dt>
                      <dd className="text-sm font-medium mt-1">
                        {product.roastProfile}
                      </dd>
                    </div>
                  )}
                  {product.altitude && (
                    <div>
                      <dt className="label-editorial text-[9px] text-stone">
                        ALTITUDE
                      </dt>
                      <dd className="text-sm font-medium mt-1">
                        {product.altitude}
                      </dd>
                    </div>
                  )}
                  {product.process && (
                    <div>
                      <dt className="label-editorial text-[9px] text-stone">
                        PROCESS
                      </dt>
                      <dd className="text-sm font-medium mt-1">
                        {product.process}
                      </dd>
                    </div>
                  )}
                </dl>
              )}

              {/* Tasting Notes */}
              {product.tastingNotes && (
                <div className="mt-7">
                  <p className="label-editorial text-[10px] text-stone mb-3">
                    TASTING NOTES &amp; HIGHLIGHTS
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {product.tastingNotes.map((note) => (
                      <span
                        key={note}
                        className="px-3.5 py-1.5 bg-paper hairline-all rounded-[3px] text-xs text-espresso/90"
                      >
                        {note}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Grind Selector if Coffee */}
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
                        className={`min-h-[42px] px-4 py-2 rounded-[3px] text-xs transition-colors ${
                          selectedGrind === option
                            ? 'bg-espresso text-crema border border-espresso'
                            : 'bg-paper text-espresso/85 border border-stone/35 hover:border-espresso'
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity + Add to Cart */}
              <div className="mt-9 pt-7 hairline-t flex flex-wrap items-center gap-4">
                <div className="inline-flex items-center bg-paper hairline-all rounded-[3px] h-[52px]">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="w-12 h-full flex items-center justify-center hover:bg-crema transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-10 text-center text-sm font-medium">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    aria-label="Increase quantity"
                    className="w-12 h-full flex items-center justify-center hover:bg-crema transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <EditorialButton
                  onClick={handleAddToCart}
                  variant="ember"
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
                    className="label-editorial text-[11px] text-espresso editorial-underline"
                  >
                    View Cart
                  </button>
                )}
              </div>

              <p className="mt-4 text-xs text-stone">
                Free shipping across India on orders above{' '}
                {formatINR(BRAND.freeShippingThreshold)}. Freshly packed in
                nitrogen-flushed aroma pouches.
              </p>
            </div>
          </div>

          {/* Related Products */}
          <section className="mt-24 pt-14 hairline-t">
            <div className="flex items-end justify-between gap-4 mb-10">
              <div>
                <p className="label-editorial text-bean mb-2">PAIR &amp; EXPLORE</p>
                <h2 className="font-serif font-light text-3xl sm:text-4xl">
                  Related <span className="italic">Selections</span>
                </h2>
              </div>
              <Link
                to="/shop"
                className="group inline-flex items-center gap-2 label-editorial text-[11px] hover:text-ember"
              >
                <span className="editorial-underline">All Products</span>
                <HairlineArrow className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {related.map((item) => (
                <Link
                  key={item.id}
                  to={`/product/${item.slug}`}
                  className="group block"
                >
                  <div className="aspect-[4/3] bg-paper rounded-[4px] hairline-all overflow-hidden flex items-center justify-center">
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
                  <div className="mt-4 flex items-baseline justify-between gap-4">
                    <div>
                      <p className="label-editorial text-[10px] text-stone">
                        {item.origin}
                      </p>
                      <h3 className="font-serif text-xl font-light group-hover:text-ember transition-colors mt-0.5">
                        {item.name}
                      </h3>
                    </div>
                    <span className="font-serif text-lg">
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
