import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { PRODUCTS, formatINR } from '../data/products';
import { EDITORIAL_EASE } from '../components/SplitText';
import { RevealUp } from '../components/ScrollReveal';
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
    railRef.current?.scrollBy({ left: dir * 400, behavior: 'smooth' });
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
      className="bg-espresso text-white py-20 sm:py-28 overflow-hidden"
    >
      <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12">
        <RevealUp className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-white/10">
          <div>
            <p className="label-editorial text-gold mb-3">
              THE FESTIVE EDIT · NEW ARRIVALS
            </p>
            <h2 className="font-sans font-semibold text-[clamp(32px,4.4vw,54px)] leading-[1.05] tracking-[-0.03em] text-white">
              Gifting, Brewed{' '}
              <span className="font-serif italic font-medium text-gold text-[1.12em]">
                Beautifully.
              </span>
            </h2>
          </div>

          <div className="flex items-center gap-5">
            <Link
              to="/shop?category=Gift+Hamper"
              onMouseEnter={() => setCursorMode('pointer')}
              onMouseLeave={resetCursor}
              className="group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-white/85 hover:text-gold transition-colors"
            >
              <span className="editorial-underline">Shop all hampers</span>
              <HairlineArrow className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>

            <div className="hidden md:flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollByStep(-1)}
                aria-label="Scroll hampers left"
                className="w-10 h-10 rounded-full border border-white/15 bg-white/[0.04] flex items-center justify-center text-white/80 hover:bg-white hover:text-espresso transition-colors"
              >
                <ChevronLeft className="w-4 h-4" strokeWidth={1.6} />
              </button>
              <button
                type="button"
                onClick={() => scrollByStep(1)}
                aria-label="Scroll hampers right"
                className="w-10 h-10 rounded-full border border-white/15 bg-white/[0.04] flex items-center justify-center text-white/80 hover:bg-white hover:text-espresso transition-colors"
              >
                <ChevronRight className="w-4 h-4" strokeWidth={1.6} />
              </button>
            </div>
          </div>
        </RevealUp>
      </div>

      {/* Horizontal Draggable Luxury Rail */}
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
        className={`mt-10 flex gap-4 sm:gap-6 overflow-x-auto snap-x snap-mandatory md:snap-none no-scrollbar px-5 sm:px-8 lg:px-[max(3rem,calc((100vw-1380px)/2+3rem))] pb-4 select-none ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
      >
        {hampers.map((hamper, idx) => (
          <motion.article
            key={hamper.id}
            initial={{ opacity: 0, y: 28, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.72, delay: idx * 0.08, ease: EDITORIAL_EASE }}
            className="w-[80vw] max-w-[330px] sm:w-[370px] sm:max-w-none lg:w-[390px] shrink-0 snap-start flex flex-col justify-between bg-[#25211E] border border-white/10 rounded-2xl overflow-hidden hover:border-gold/40 transition-colors"
          >
            <div className="relative aspect-[4/3] bg-[#2D2824] flex items-center justify-center p-7 overflow-hidden border-b border-white/[0.08]">
              <img
                src={hamper.image}
                alt={hamper.name}
                loading="lazy"
                draggable={false}
                className="w-full h-full object-contain transition-transform duration-700 ease-editorial hover:scale-[1.04]"
              />
              {hamper.badge && (
                <span className="absolute top-3.5 right-3.5 px-3 py-1 rounded-full bg-espresso/85 border border-gold/30 text-[10px] font-semibold tracking-wider uppercase text-gold">
                  {hamper.badge}
                </span>
              )}
            </div>

            <div className="p-6 flex-1 flex flex-col justify-between">
              <div>
                <Link
                  to={`/product/${hamper.slug}`}
                  onClick={(e) => {
                    if (dragState.current.moved) e.preventDefault();
                  }}
                  className="block group"
                >
                  <h3 className="text-lg sm:text-xl font-semibold tracking-[-0.02em] leading-snug text-white group-hover:text-gold transition-colors">
                    {hamper.name}
                  </h3>
                </Link>
                <p className="mt-2.5 text-sm text-white/65 leading-relaxed line-clamp-2">
                  {hamper.description}
                </p>
              </div>

              <div className="mt-6 pt-5 border-t border-white/10 flex items-center justify-between gap-4">
                <p className="text-xl font-semibold tracking-[-0.02em] text-white">
                  {formatINR(hamper.price)}
                </p>

                <EditorialButton
                  onClick={() => handleAdd(hamper)}
                  variant="white"
                  size="sm"
                  added={addedId === hamper.id}
                >
                  Add to Cart
                </EditorialButton>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
