import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { CAFES, CAFE_CITIES } from '../data/cafes';
import { EDITORIAL_EASE } from '../components/SplitText';
import { RevealUp } from '../components/ScrollReveal';
import { DiagonalArrow, HairlineArrow } from '../assets/CoffeeAssets';
import { useCursor } from '../context/CursorContext';

export function CafesSection() {
  const [city, setCity] = useState('All');
  const [selectedId, setSelectedId] = useState(CAFES[0].id);
  const { setCursorMode, resetCursor } = useCursor();

  const filteredCafes = useMemo(() => {
    if (city === 'All') return CAFES;
    return CAFES.filter((c) => c.city === city);
  }, [city]);

  const activeCafe = useMemo(() => {
    return (
      filteredCafes.find((c) => c.id === selectedId) || filteredCafes[0]
    );
  }, [filteredCafes, selectedId]);

  const handleCityChange = (nextCity) => {
    setCity(nextCity);
    const list =
      nextCity === 'All' ? CAFES : CAFES.filter((c) => c.city === nextCity);
    if (list.length > 0) setSelectedId(list[0].id);
  };

  return (
    <section
      id="cafes"
      className="bg-crema text-espresso py-20 sm:py-28"
    >
      <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12">
        <RevealUp className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-espresso/[0.08]">
          <div>
            <p className="label-editorial text-bean mb-3">FIND YOUR ISLAND</p>
            <h2 className="font-sans font-semibold text-[clamp(30px,4.2vw,50px)] leading-[1.06] tracking-[-0.03em] text-espresso">
              Eight Cafés Across India.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter cafes by city"
            className="w-full lg:w-auto min-w-0 flex flex-nowrap overflow-x-auto no-scrollbar gap-1.5 p-1.5 rounded-full bg-paper border border-espresso/[0.06]"
          >
            {CAFE_CITIES.map((c) => {
              const active = city === c;
              return (
                <button
                  key={c}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleCityChange(c)}
                  onMouseEnter={() => setCursorMode('pointer')}
                  onMouseLeave={resetCursor}
                  className={`shrink-0 whitespace-nowrap min-h-[38px] px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                    active
                      ? 'bg-roast text-white shadow-sm'
                      : 'text-espresso/70 hover:text-espresso'
                  }`}
                >
                  {c}
                </button>
              );
            })}
          </div>
        </RevealUp>

        {/* Desktop Split */}
        <div className="hidden lg:grid lg:grid-cols-12 gap-10 pt-10 items-start">
          <div className="lg:col-span-6 space-y-2.5">
            {filteredCafes.map((cafe, idx) => {
              const isSelected = activeCafe?.id === cafe.id;
              return (
                <div
                  key={cafe.id}
                  onMouseEnter={() => {
                    setSelectedId(cafe.id);
                    setCursorMode('pointer');
                  }}
                  onMouseLeave={resetCursor}
                  onClick={() => setSelectedId(cafe.id)}
                  className={`group p-5 rounded-2xl border transition-all duration-300 cursor-pointer flex items-start justify-between gap-4 ${
                    isSelected
                      ? 'bg-white border-roast/30 shadow-card'
                      : 'bg-white/60 border-espresso/[0.06] hover:bg-white'
                  }`}
                >
                  <div className="flex items-baseline gap-4 min-w-0">
                    <span
                      className={`text-xs font-semibold shrink-0 ${
                        isSelected ? 'text-roast' : 'text-stone'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2.5 flex-wrap">
                        <h3 className="text-base font-semibold tracking-[-0.015em] text-espresso">
                          {cafe.name}
                        </h3>
                        <span className="px-2.5 py-0.5 rounded-full bg-paper text-[10px] font-semibold uppercase tracking-wider text-bean">
                          {cafe.city}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-stone mt-1 leading-relaxed">
                        {cafe.address}
                      </p>
                    </div>
                  </div>

                  <a
                    href={cafe.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="shrink-0 inline-flex items-center gap-1 text-xs font-semibold text-roast hover:text-espresso editorial-underline mt-1"
                  >
                    <span>Directions</span>
                    <DiagonalArrow className="w-3.5 h-3.5" />
                  </a>
                </div>
              );
            })}
          </div>

          <div className="lg:col-span-6 lg:sticky lg:top-28">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-paper border border-espresso/[0.08] shadow-card">
              <AnimatePresence mode="wait">
                {activeCafe && (
                  <motion.div
                    key={activeCafe.id}
                    initial={{ opacity: 0, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
                    className="absolute inset-0"
                  >
                    <img
                      src={activeCafe.image}
                      alt={`${activeCafe.name} — ${activeCafe.city}`}
                      loading="lazy"
                      className="w-full h-full object-cover photo-grade"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#141210]/85 via-transparent to-transparent"
                    />
                    <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between gap-4 text-white">
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-widest text-gold">
                          {activeCafe.city} · {activeCafe.hours}
                        </p>
                        <p className="text-2xl font-semibold tracking-[-0.02em] mt-1">
                          {activeCafe.name}
                        </p>
                      </div>
                      <a
                        href={activeCafe.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="shrink-0 px-4 py-2.5 bg-white text-espresso hover:bg-gold rounded-full text-xs font-semibold transition-colors"
                      >
                        Directions →
                      </a>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="mt-5 flex items-center justify-between">
              <p className="text-xs text-stone">
                Select any café to preview location details.
              </p>
              <Link
                to="/cafes"
                className="group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-roast hover:text-espresso"
              >
                <span className="editorial-underline">Full Directory &amp; Maps</span>
                <HairlineArrow className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>

        {/* Mobile Horizontal Swipe Cards / Tablet 2-Col */}
        <div className="lg:hidden">
          <div className="sm:hidden mt-6 flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.12em] text-stone">
            <span>{filteredCafes.length} Cafés</span>
            <span>Swipe →</span>
          </div>
          <div className="mt-4 sm:mt-8 flex sm:grid sm:grid-cols-2 gap-4 sm:gap-6 overflow-x-auto sm:overflow-visible snap-x snap-mandatory no-scrollbar -mx-5 px-5 sm:mx-0 sm:px-0 pb-2 sm:pb-0">
            {filteredCafes.map((cafe) => (
              <article
                key={cafe.id}
                className="w-[82vw] max-w-[320px] shrink-0 snap-start sm:w-auto sm:max-w-none bg-white rounded-2xl overflow-hidden border border-espresso/[0.07] shadow-subtle flex flex-col"
              >
              <div className="aspect-[16/10] w-full overflow-hidden">
                <img
                  src={cafe.image}
                  alt={cafe.name}
                  loading="lazy"
                  className="w-full h-full object-cover photo-grade"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <p className="label-editorial text-[10px] text-bean">
                    {cafe.city} · {cafe.hours}
                  </p>
                  <h3 className="text-lg font-semibold tracking-[-0.02em] mt-1">
                    {cafe.name}
                  </h3>
                  <p className="text-xs text-stone mt-2 leading-relaxed">
                    {cafe.address}
                  </p>
                </div>
                <a
                  href={cafe.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 pt-3 border-t border-espresso/[0.07] inline-flex items-center justify-between text-xs font-semibold text-roast"
                >
                  <span>Get Directions</span>
                  <DiagonalArrow className="w-3.5 h-3.5" />
                </a>
              </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
