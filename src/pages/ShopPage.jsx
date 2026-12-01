import { useMemo, useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { PageTransition } from '../components/PageTransition';
import { SplitLines } from '../components/SplitText';
import { EditorialButton } from '../components/EditorialButton';
import { PRODUCTS, SHOP_CATEGORIES, formatINR } from '../data/products';
import { BRAND } from '../data/site';
import { useCart } from '../context/CartContext';
import { useCursor } from '../context/CursorContext';

export function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'All';
  const [activeCategory, setActiveCategory] = useState(
    SHOP_CATEGORIES.includes(initialCategory) ? initialCategory : 'All'
  );
  const [sortBy, setSortBy] = useState('featured');
  const [addedId, setAddedId] = useState(null);

  const { addItem, openCart } = useCart();
  const { setCursorMode, resetCursor } = useCursor();

  useEffect(() => {
    const param = searchParams.get('category') || 'All';
    if (SHOP_CATEGORIES.includes(param)) {
      setActiveCategory(param);
    }
  }, [searchParams]);

  const handleCategorySelect = (cat) => {
    setActiveCategory(cat);
    if (cat === 'All') {
      setSearchParams({});
    } else {
      setSearchParams({ category: cat });
    }
  };

  const filteredProducts = useMemo(() => {
    const list =
      activeCategory === 'All'
        ? [...PRODUCTS]
        : PRODUCTS.filter((p) => p.category === activeCategory);

    if (sortBy === 'price-asc') {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list.sort((a, b) => b.price - a.price);
    }
    return list;
  }, [activeCategory, sortBy]);

  const handleAdd = (product) => {
    addItem(
      product,
      1,
      product.grindOptions ? product.grindOptions[0] : product.weight
    );
    setAddedId(product.id);
    setTimeout(() => {
      setAddedId((curr) => (curr === product.id ? null : curr));
    }, 1400);
  };

  return (
    <PageTransition>
      <main className="bg-crema text-espresso pt-32 sm:pt-36 pb-24 min-h-screen">
        <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12">
          {/* Header */}
          <div className="pb-10 sm:pb-12 border-b border-espresso/[0.08] flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <p className="label-editorial text-bean mb-3">
                THE ROASTERY CATALOG
              </p>
              <h1 className="font-sans font-semibold text-[clamp(36px,5.2vw,68px)] leading-[1.0] tracking-[-0.035em] text-espresso">
                Shop Specialty Coffee &amp; Craft.
              </h1>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <p className="text-xs font-medium text-stone">
                Free shipping above {formatINR(BRAND.freeShippingThreshold)} · 15%
                off retail
              </p>
              <button
                type="button"
                onClick={openCart}
                className="px-4 py-2 rounded-full bg-paper hover:bg-espresso hover:text-white text-xs font-semibold transition-colors text-left sm:text-center"
              >
                Open Cart
              </button>
            </div>
          </div>

          {/* Mobile Category Pills */}
          <div className="lg:hidden py-5 border-b border-black/[0.08] flex gap-2 overflow-x-auto no-scrollbar">
            {SHOP_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => handleCategorySelect(cat)}
                className={`shrink-0 min-h-[38px] px-4 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                  activeCategory === cat
                    ? 'bg-espresso text-white'
                    : 'bg-paper text-espresso/80 border border-black/[0.06]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="pt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            {/* Desktop Sidebar */}
            <aside className="hidden lg:block lg:col-span-3">
              <div className="sticky top-28 bg-paper rounded-2xl p-5 border border-black/[0.06]">
                <p className="label-editorial text-[10px] text-stone mb-4 px-2">
                  CATEGORIES
                </p>
                <ul className="space-y-1">
                  {SHOP_CATEGORIES.map((cat) => {
                    const active = activeCategory === cat;
                    const count =
                      cat === 'All'
                        ? PRODUCTS.length
                        : PRODUCTS.filter((p) => p.category === cat).length;
                    return (
                      <li key={cat}>
                        <button
                          type="button"
                          onClick={() => handleCategorySelect(cat)}
                          onMouseEnter={() => setCursorMode('pointer')}
                          onMouseLeave={resetCursor}
                          className={`w-full px-3 py-2.5 rounded-xl flex items-center justify-between text-left text-sm transition-colors ${
                            active
                              ? 'bg-roast text-white font-semibold'
                              : 'text-espresso/80 hover:bg-white hover:text-espresso'
                          }`}
                        >
                          <span>{cat}</span>
                          <span
                            className={`text-[11px] font-semibold ${
                              active ? 'text-white/70' : 'text-stone'
                            }`}
                          >
                            {count < 10 ? `0${count}` : count}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </aside>

            {/* Product Grid */}
            <div className="lg:col-span-9">
              <div className="flex items-center justify-between gap-4 pb-6 mb-8 border-b border-black/[0.08]">
                <p className="text-xs font-medium text-stone">
                  Showing{' '}
                  <span className="font-semibold text-espresso">
                    {filteredProducts.length}
                  </span>{' '}
                  {filteredProducts.length === 1 ? 'item' : 'items'} in{' '}
                  <span className="font-semibold text-espresso">
                    {activeCategory}
                  </span>
                </p>

                <div className="flex items-center gap-3">
                  <label
                    htmlFor="shop-sort"
                    className="label-editorial text-[10px] text-stone hidden sm:inline"
                  >
                    SORT
                  </label>
                  <select
                    id="shop-sort"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="bg-paper border border-black/10 rounded-full px-4 py-2 text-xs font-medium text-espresso outline-none focus:border-espresso"
                  >
                    <option value="featured">Featured</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <article
                    key={product.id}
                    className="group bg-white rounded-2xl p-3 border border-black/[0.07] hover:border-black/20 hover:shadow-subtle transition-all duration-400 flex flex-col justify-between"
                  >
                    <div>
                      <Link
                        to={`/product/${product.slug}`}
                        onMouseEnter={() => setCursorMode('label', 'View')}
                        onMouseLeave={resetCursor}
                        className="relative block aspect-[4/4] rounded-xl overflow-hidden bg-paper"
                      >
                        <img
                          src={product.image}
                          alt={product.name}
                          loading="lazy"
                          className={`w-full h-full transition-transform duration-700 ease-editorial group-hover:scale-[1.04] ${
                            product.isPackCutout
                              ? `object-contain p-7 ${
                                  product.darkVariant
                                    ? 'invert-[0.88] contrast-125 brightness-95'
                                    : ''
                                }`
                              : 'object-cover photo-grade'
                          }`}
                        />
                        <span className="absolute top-3 left-3 px-2.5 py-1 bg-white/90 backdrop-blur-sm rounded-full text-[10px] font-semibold tracking-wider uppercase text-espresso/75">
                          {product.category}
                        </span>
                      </Link>

                      <div className="px-1.5 pt-4">
                        <p className="text-[11px] font-semibold text-ember">
                          {product.origin} · {product.weight}
                        </p>
                        <Link
                          to={`/product/${product.slug}`}
                          className="mt-1 block text-lg font-semibold tracking-[-0.02em] text-espresso group-hover:text-ember transition-colors leading-snug"
                        >
                          {product.name}
                        </Link>
                        <p className="mt-1.5 text-xs text-stone leading-relaxed line-clamp-2">
                          {product.description}
                        </p>
                      </div>
                    </div>

                    <div className="px-1.5 mt-5 pt-4 border-t border-black/[0.06] flex items-center justify-between gap-3">
                      <span className="text-lg font-semibold tracking-[-0.02em] text-espresso">
                        {formatINR(product.price)}
                      </span>
                      <EditorialButton
                        onClick={() => handleAdd(product)}
                        variant="espresso"
                        size="sm"
                        added={addedId === product.id}
                      >
                        Add
                      </EditorialButton>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </PageTransition>
  );
}
