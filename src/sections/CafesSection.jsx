import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { CAFES, CAFE_CITIES } from '../data/cafes';
import { SplitLines, EDITORIAL_EASE } from '../components/SplitText';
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
      className="bg-crema text-espresso py-20 sm:py-28 lg:py-36"
    >
      <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header + City Filter Chips */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 sm:pb-14 hairline-b">
          <div>
            <p className="label-editorial text-bean mb-4">
              06 — FIND YOUR ISLAND
            </p>
            <SplitLines
              as="h2"
              className="font-serif font-light text-[clamp(34px,5.2vw,72px)] leading-[1.02] tracking-[-0.02em]"
              lines={[
                'Eight Cafés,',
                <>
                  Three <span className="italic">Cities.</span>
                </>,
              ]}
            />
          </div>

          <div
            role="tablist"
            aria-label="Filter cafes by city"
            className="flex flex-wrap items-center gap-2.5"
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
                  className={`min-h-[42px] px-4 py-2 rounded-[3px] label-editorial text-[11px] transition-colors duration-300 ${
                    active
                      ? 'bg-espresso text-crema border border-espresso'
                      : 'bg-transparent text-espresso/80 border border-stone/40 hover:border-espresso'
                  }`}
                >
                  {c}
                </button>
              );
            })}
          </div>
        </div>

        {/* Desktop Split: Left Café List + Right Crossfade Photo */}
        <div className="hidden lg:grid lg:grid-cols-12 gap-12 pt-10 items-start">
          {/* Café List */}
          <div className="lg:col-span-6 divide-y divide-stone/30 hairline-b">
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
                  className={`group py-5 px-3 -mx-3 transition-colors duration-300 cursor-pointer flex items-start justify-between gap-4 ${
                    isSelected ? 'bg-paper/80' : 'hover:bg-paper/45'
                  }`}
                >
                  <div className="flex items-baseline gap-4 min-w-0">
                    <span
                      className={`label-editorial text-[10px] shrink-0 transition-colors ${
                        isSelected ? 'text-ember' : 'text-stone'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <div className="min-w-0">
                      <div className="flex items-center gap-3">
                        <h3
                          className={`font-serif text-2xl font-light transition-colors ${
                            isSelected ? 'text-espresso' : 'text-espresso/75'
                          }`}
                        >
                          {cafe.name}
                        </h3>
                        <span className="label-editorial text-[10px] text-bean">
                          {cafe.city}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-espresso/65 mt-1 leading-relaxed">
                        {cafe.address}
                      </p>
                    </div>
                  </div>

                  <a
                    href={cafe.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="shrink-0 inline-flex items-center gap-1 label-editorial text-[10px] text-espresso hover:text-ember editorial-underline mt-1.5"
                  >
                    <span>Get Directions</span>
                    <DiagonalArrow className="w-3.5 h-3.5" />
                  </a>
                </div>
              );
            })}
          </div>

          {/* Right Sticky Crossfade Café Photo */}
          <div className="lg:col-span-6 lg:sticky lg:top-28">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[4px] bg-roast/15 hairline-all">
              <AnimatePresence mode="wait">
                {activeCafe && (
                  <motion.div
                    key={activeCafe.id}
                    initial={{ opacity: 0, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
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
                      className="absolute inset-0 bg-gradient-to-t from-espresso/75 via-transparent to-transparent"
                    />
                    <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between gap-4 text-crema">
                      <div>
                        <p className="label-editorial text-[10px] text-crema/75">
                          {activeCafe.city} · {activeCafe.hours}
                        </p>
                        <p className="font-serif text-3xl font-light mt-1">
                          {activeCafe.name}
                        </p>
                      </div>
                      <a
                        href={activeCafe.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="shrink-0 px-4 py-2.5 bg-ember text-paper rounded-[3px] label-editorial text-[10px] hover:bg-espresso transition-colors"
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
                Hover or select a café to preview the space.
              </p>
              <Link
                to="/cafes"
                className="group inline-flex items-center gap-2 label-editorial text-[11px] text-espresso hover:text-ember"
              >
                <span className="editorial-underline">Full Cafés Directory &amp; Maps</span>
                <HairlineArrow className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>

        {/* Mobile & Tablet (< lg): Stacked Cards with Photo on Top */}
        <div className="lg:hidden mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
          {filteredCafes.map((cafe) => (
            <article
              key={cafe.id}
              className="bg-paper rounded-[4px] overflow-hidden hairline-all flex flex-col"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-roast/10">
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
                  <h3 className="font-serif text-2xl font-light mt-1.5">
                    {cafe.name}
                  </h3>
                  <p className="text-xs text-espresso/70 mt-2 leading-relaxed">
                    {cafe.address}
                  </p>
                </div>
                <a
                  href={cafe.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 pt-3 hairline-t inline-flex items-center justify-between label-editorial text-[11px] text-espresso hover:text-ember"
                >
                  <span>Get Directions</span>
                  <DiagonalArrow className="w-3.5 h-3.5" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
