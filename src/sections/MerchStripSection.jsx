import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PRODUCTS, formatINR } from '../data/products';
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
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-10 hairline-b">
          <div>
            <p className="label-editorial text-bean mb-3">
              ISLANDER OBJECTS
            </p>
            <h2 className="font-serif font-light text-[clamp(30px,4.2vw,54px)] leading-[1.06] tracking-[-0.02em]">
              Carry the <span className="italic">Ritual.</span>
            </h2>
          </div>

          <Link
            to="/shop?category=Merchandise"
            className="group inline-flex items-center gap-2 label-editorial text-espresso hover:text-ember transition-colors"
          >
            <span className="editorial-underline">Shop Merchandise</span>
            <HairlineArrow className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* 3 Clean Editorial Product Columns */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {merchItems.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col justify-between"
            >
              <Link
                to={`/product/${item.slug}`}
                onMouseEnter={() => setCursorMode('label', 'View')}
                onMouseLeave={resetCursor}
                className="relative aspect-[4/4] rounded-[4px] overflow-hidden hairline-all flex items-center justify-center bg-crema/75"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                  className={`w-full h-full transition-transform duration-700 ease-editorial group-hover:scale-[1.04] ${
                    item.isPackCutout
                      ? `object-contain p-8 ${
                          item.darkVariant ? 'brightness-[0.22] contrast-150' : ''
                        }`
                      : 'object-cover photo-grade'
                  }`}
                />
                <span className="absolute top-3.5 left-3.5 px-2.5 py-1 bg-paper/90 rounded-[2px] label-editorial text-[9px] text-espresso/80">
                  {item.weight}
                </span>
              </Link>

              <div className="mt-5 pt-4 hairline-t flex items-end justify-between gap-4">
                <div>
                  <Link
                    to={`/product/${item.slug}`}
                    className="font-serif text-xl sm:text-2xl font-light text-espresso group-hover:text-ember transition-colors block"
                  >
                    {item.name}
                  </Link>
                  <p className="mt-1 text-sm text-stone">
                    {formatINR(item.price)}
                  </p>
                </div>

                <EditorialButton
                  onClick={() => handleAdd(item)}
                  variant="outline-dark"
                  size="sm"
                  added={addedId === item.id}
                >
                  Add
                </EditorialButton>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
