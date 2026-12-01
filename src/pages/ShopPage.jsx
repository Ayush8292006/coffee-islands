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
    addItem(product, 1, product.grindOptions ? product.grindOptions[0] : product.weight);
    setAddedId(product.id);
    setTimeout(() => {
      setAddedId((curr) => (curr === product.id ? null : curr));
    }, 1400);
  };

  return (
    <PageTransition>
      <main className="bg-crema text-espresso pt-32 sm:pt-36 pb-24 min-h-screen">
        <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12">
          {/* Editorial Header */}
          <div className="pb-10 sm:pb-14 hairline-b flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <p className="label-editorial text-bean mb-4">
                THE ROASTERY CATALOG
              </p>
              <SplitLines
                as="h1"
                immediate
                className="font-serif font-light text-[clamp(40px,6vw,84px)] leading-[0.98] tracking-[-0.025em]"
                lines={[
                  'Shop Specialty',
                  <span key="c" className="italic">
                    Coffee &amp; Craft.
                  </span>,
                ]}
              />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <p className="text-xs text-espresso/70">
                Free shipping above {formatINR(BRAND.freeShippingThreshold)} · 15%
                off retail
              </p>
              <button
                type="button"
                onClick={openCart}
                className="label-editorial text-[11px] text-ember editorial-underline text-left sm:text-right"
              >
                Open Cart Drawer
              </button>
            </div>
          </div>

          {/* Mobile Category Strip */}
          <div className="lg:hidden py-5 hairline-b flex gap-2 overflow-x-auto no-scrollbar">
            {SHOP_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => handleCategorySelect(cat)}
                className={`shrink-0 min-h-[40px] px-3.5 py-2 rounded-[3px] label-editorial text-[10px] transition-colors ${
                  activeCategory === cat
                    ? 'bg-espresso text-crema'
                    : 'bg-paper text-espresso/80 hairline-all'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Main Grid: Sidebar + Products */}
          <div className="pt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            {/* Desktop Sidebar */}
            <aside className="hidden lg:block lg:col-span-3">
              <div className="sticky top-32">
                <p className="label-editorial text-stone mb-5">CATEGORIES</p>
                <ul className="divide-y divide-stone/25 hairline-t hairline-b">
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
                          className={`w-full py-3.5 flex items-center justify-between text-left transition-colors ${
                            active
                              ? 'text-ember font-medium'
                              : 'text-espresso/80 hover:text-espresso'
                          }`}
                        >
                          <span className="text-sm">{cat}</span>
                          <span className="label-editorial text-[10px] text-stone">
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
              {/* Toolbar */}
              <div className="flex items-center justify-between gap-4 pb-6 mb-8 hairline-b">
                <p className="label-editorial text-[11px] text-stone">
                  SHOWING {filteredProducts.length}{' '}
                  {filteredProducts.length === 1 ? 'ITEM' : 'ITEMS'} IN{' '}
                  <span className="text-espresso">{activeCategory}</span>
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
                    className="bg-paper hairline-all rounded-[3px] px-3 py-2 text-xs text-espresso outline-none focus:border-ember"
                  >
                    <option value="featured">Featured</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                  </select>
                </div>
              </div>

              {/* Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-x-7 gap-y-12">
                {filteredProducts.map((product) => (
                  <article
                    key={product.id}
                    className="group flex flex-col justify-between"
                  >
                    <div>
                      <Link
                        to={`/product/${product.slug}`}
                        onMouseEnter={() => setCursorMode('label', 'View')}
                        onMouseLeave={resetCursor}
                        className="relative block aspect-[4/4] rounded-[4px] overflow-hidden hairline-all bg-paper"
                      >
                        <img
                          src={product.image}
                          alt={product.name}
                          loading="lazy"
                          className={`w-full h-full transition-transform duration-700 ease-editorial group-hover:scale-[1.04] ${
                            product.isPackCutout
                              ? `object-contain p-7 ${
                                  product.darkVariant
                                    ? 'brightness-[0.22] contrast-150'
                                    : ''
                                }`
                              : 'object-cover photo-grade'
                          }`}
                        />
                        <span className="absolute top-3.5 left-3.5 px-2 py-0.5 bg-paper/90 rounded-[2px] label-editorial text-[9px] text-espresso/75">
                          {product.category}
                        </span>
                      </Link>

                      <div className="mt-4">
                        <p className="label-editorial text-[10px] text-bean">
                          {product.origin} · {product.weight}
                        </p>
                        <Link
                          to={`/product/${product.slug}`}
                          className="mt-1 block font-serif text-xl sm:text-2xl font-light text-espresso group-hover:text-ember transition-colors leading-snug"
                        >
                          {product.name}
                        </Link>
                        <p className="mt-2 text-xs text-espresso/70 leading-relaxed line-clamp-2">
                          {product.description}
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 pt-4 hairline-t flex items-center justify-between gap-3">
                      <span className="font-serif text-xl text-espresso">
                        {formatINR(product.price)}
                      </span>
                      <EditorialButton
                        onClick={() => handleAdd(product)}
                        variant="outline-dark"
                        size="sm"
                        added={addedId === product.id}
                      >
                        Add to Cart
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
