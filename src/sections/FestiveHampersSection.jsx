import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { PRODUCTS, formatINR } from '../data/products';
import { SplitLines } from '../components/SplitText';
import { EditorialButton } from '../components/EditorialButton';
import { HairlineArrow } from '../assets/CoffeeAssets';
import { useCart } from '../context/CartContext';
import { useCursor } from '../context/CursorContext';

export function FestiveHampersSection() {
  const hampers = PRODUCTS.filter((p) => p.isHamper);
  const railRef = useRef(null);
  const dragState = useRef({ active: false, startX: 0, scrollLeft: 0, moved: false });
  const [isDragging, setIsDragging] = useState(false);
  const [addedId, setAddedId] = useState(null);

  const { addItem } = useCart();
  const { setCursorMode, resetCursor } = useCursor();

  const onMouseDown = (e) => {
    const el = railRef.current;
    if (!el) return;
    dragState.current = {
      active: true,
      startX: e.pageX - el.offsetLeft,
      scrollLeft: el.scrollLeft,
      moved: false,
    };
    setIsDragging(true);
  };

  const onMouseMove = (e) => {
    if (!dragState.current.active || !railRef.current) return;
    e.preventDefault();
    const x = e.pageX - railRef.current.offsetLeft;
    const walk = (x - dragState.current.startX) * 1.25;
    if (Math.abs(walk) > 6) dragState.current.moved = true;
    railRef.current.scrollLeft = dragState.current.scrollLeft - walk;
  };

  const endDrag = () => {
    dragState.current.active = false;
    setIsDragging(false);
  };

  const scrollByStep = (dir) => {
    railRef.current?.scrollBy({ left: dir * 420, behavior: 'smooth' });
  };

  const handleAdd = (product) => {
    addItem(product, 1, 'Gift Box');
    setAddedId(product.id);
    setTimeout(() => {
      setAddedId((curr) => (curr === product.id ? null : curr));
    }, 1500);
  };

  return (
    <section
      id="festive-edit"
      className="bg-roast text-crema film-grain py-20 sm:py-28 lg:py-36 overflow-hidden"
    >
      <div className="relative z-10 max-w-editorial mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-10 sm:pb-14 hairline-b">
          <div className="lg:col-span-8">
            <p className="label-editorial text-ember mb-4">
              05 — THE FESTIVE EDIT · NEW ARRIVALS
            </p>
            <SplitLines
              as="h2"
              className="font-serif font-light text-[clamp(36px,5.5vw,76px)] leading-[1.02] tracking-[-0.025em]"
              lines={[
                'Gifting, Brewed',
                <span key="b" className="italic">
                  Beautifully.
                </span>,
              ]}
            />
          </div>

          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col lg:items-end justify-between gap-5">
            <Link
              to="/shop?category=Gift+Hamper"
              onMouseEnter={() => setCursorMode('pointer')}
              onMouseLeave={resetCursor}
              className="group inline-flex items-center gap-2.5 label-editorial text-crema hover:text-ember transition-colors"
            >
              <span className="editorial-underline">Shop all hampers</span>
              <HairlineArrow className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>

            <div className="hidden md:flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollByStep(-1)}
                aria-label="Scroll hampers left"
                className="w-11 h-11 rounded-[3px] hairline-all flex items-center justify-center text-crema/80 hover:text-ember hover:border-ember transition-colors"
              >
                <ChevronLeft className="w-4 h-4" strokeWidth={1.5} />
              </button>
              <button
                type="button"
                onClick={() => scrollByStep(1)}
                aria-label="Scroll hampers right"
                className="w-11 h-11 rounded-[3px] hairline-all flex items-center justify-center text-crema/80 hover:text-ember hover:border-ember transition-colors"
              >
                <ChevronRight className="w-4 h-4" strokeWidth={1.5} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Horizontal Draggable Rail */}
      <div
        ref={railRef}
        onMouseDown={onMouseDown}
        onMouseMove={onMouseMove}
        onMouseUp={endDrag}
        onMouseLeave={() => {
          endDrag();
          resetCursor();
        }}
        onMouseEnter={() => setCursorMode('label', 'Drag')}
        className={`relative z-10 mt-10 sm:mt-14 flex gap-6 sm:gap-8 overflow-x-auto no-scrollbar px-5 sm:px-8 lg:px-[max(3rem,calc((100vw-1440px)/2+3rem))] pb-4 select-none ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
      >
        {hampers.map((hamper, idx) => (
          <article
            key={hamper.id}
            className="w-[84vw] sm:w-[420px] lg:w-[460px] shrink-0 flex flex-col justify-between bg-espresso/60 hairline-all rounded-[4px] overflow-hidden"
          >
            {/* Image Stage */}
            <div className="relative aspect-[4/3] bg-espresso/85 flex items-center justify-center p-8 overflow-hidden hairline-b">
              <img
                src={hamper.image}
                alt={hamper.name}
                loading="lazy"
                draggable={false}
                className="w-full h-full object-contain transition-transform duration-700 ease-editorial hover:scale-[1.04]"
              />
              <span className="absolute top-4 left-4 label-editorial text-[10px] text-stone">
                0{idx + 1} / 0{hampers.length}
              </span>
              {hamper.badge && (
                <span className="absolute top-4 right-4 label-editorial text-[10px] text-ember">
                  {hamper.badge}
                </span>
              )}
            </div>

            {/* Info */}
            <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
              <div>
                <Link
                  to={`/product/${hamper.slug}`}
                  onClick={(e) => {
                    if (dragState.current.moved) e.preventDefault();
                  }}
                  className="block group"
                >
                  <h3 className="font-serif text-2xl sm:text-[26px] font-light leading-snug text-crema group-hover:text-ember transition-colors">
                    {hamper.name}
                  </h3>
                </Link>
                <p className="mt-3 text-sm text-crema/70 leading-relaxed">
                  {hamper.description}
                </p>
              </div>

              <div className="mt-6 pt-5 hairline-t flex items-center justify-between gap-4">
                <div>
                  <p className="label-editorial text-[10px] text-stone">PRICE</p>
                  <p className="font-serif text-2xl text-crema mt-0.5">
                    {formatINR(hamper.price)}
                  </p>
                </div>

                <EditorialButton
                  onClick={() => handleAdd(hamper)}
                  variant="ember"
                  size="sm"
                  added={addedId === hamper.id}
                >
                  Add to Cart
                </EditorialButton>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
