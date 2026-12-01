import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PageTransition } from '../components/PageTransition';
import { SplitLines } from '../components/SplitText';
import { EditorialButton } from '../components/EditorialButton';
import { CAFES, CAFE_CITIES } from '../data/cafes';
import { COMPANY_INFO } from '../data/site';
import { DiagonalArrow } from '../assets/CoffeeAssets';

export function CafesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCity = searchParams.get('city') || 'All';
  const [city, setCity] = useState(
    CAFE_CITIES.includes(initialCity) ? initialCity : 'All'
  );
  const [mapCafe, setMapCafe] = useState(CAFES[0]);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const param = searchParams.get('city') || 'All';
    if (CAFE_CITIES.includes(param)) setCity(param);
  }, [searchParams]);

  const filtered = useMemo(
    () => (city === 'All' ? CAFES : CAFES.filter((c) => c.city === city)),
    [city]
  );

  useEffect(() => {
    if (filtered.length > 0 && !filtered.some((c) => c.id === mapCafe.id)) {
      setMapCafe(filtered[0]);
    }
  }, [filtered, mapCafe.id]);

  const selectCity = (c) => {
    setCity(c);
    if (c === 'All') setSearchParams({});
    else setSearchParams({ city: c });
  };

  return (
    <PageTransition>
      <main className="bg-crema text-espresso pt-32 sm:pt-36 pb-24 min-h-screen">
        <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12">
          {/* Header */}
          <div className="pb-10 sm:pb-14 hairline-b flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <p className="label-editorial text-bean mb-4">
                CAFÉS IN INDIA · 8 LOCATIONS
              </p>
              <SplitLines
                as="h1"
                immediate
                className="font-serif font-light text-[clamp(40px,6vw,84px)] leading-[0.98] tracking-[-0.025em]"
                lines={[
                  'Find Your',
                  <span key="i" className="italic">
                    Island.
                  </span>,
                ]}
              />
            </div>

            <div className="flex flex-wrap gap-2.5">
              {CAFE_CITIES.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => selectCity(c)}
                  className={`min-h-[42px] px-4 py-2 rounded-[3px] label-editorial text-[11px] transition-colors ${
                    city === c
                      ? 'bg-espresso text-crema border border-espresso'
                      : 'bg-transparent text-espresso border border-stone/40 hover:border-espresso'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          {/* Interactive Map Embed Stage */}
          <section className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch pb-16 hairline-b">
            <div className="lg:col-span-4 bg-espresso text-crema rounded-[4px] p-7 flex flex-col justify-between film-grain">
              <div className="relative z-10">
                <p className="label-editorial text-ember text-[10px]">
                  SELECTED CAFÉ ON MAP
                </p>
                <h2 className="font-serif text-3xl font-light mt-2">
                  {mapCafe.name}
                </h2>
                <p className="label-editorial text-[10px] text-stone mt-2">
                  {mapCafe.city} · {mapCafe.hours}
                </p>
                <p className="text-sm text-crema/80 mt-5 leading-relaxed">
                  {mapCafe.address}
                </p>
                <p className="text-xs text-stone mt-4">
                  Email: {mapCafe.email}
                </p>
              </div>

              <div className="relative z-10 mt-8 pt-5 hairline-t flex items-center justify-between">
                <a
                  href={mapCafe.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 label-editorial text-[11px] text-crema hover:text-ember editorial-underline"
                >
                  <span>Open in Google Maps</span>
                  <DiagonalArrow className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-8 min-h-[320px] sm:min-h-[380px] rounded-[4px] overflow-hidden hairline-all bg-paper">
              <iframe
                title={`Map for ${mapCafe.name}`}
                src={`https://maps.google.com/maps?q=${mapCafe.embedQuery}&t=&z=14&ie=UTF8&iwloc=&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full min-h-[320px] sm:min-h-[380px] grayscale-[35%] contrast-[1.05]"
              />
            </div>
          </section>

          {/* All 8 Cafés Grid */}
          <section className="pt-14">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filtered.map((cafe) => {
                const isMapActive = mapCafe.id === cafe.id;
                return (
                  <article
                    key={cafe.id}
                    className={`bg-paper rounded-[4px] overflow-hidden flex flex-col justify-between transition-colors ${
                      isMapActive
                        ? 'border border-ember'
                        : 'hairline-all'
                    }`}
                  >
                    <div>
                      <div className="aspect-[16/10] overflow-hidden bg-roast/10">
                        <img
                          src={cafe.image}
                          alt={cafe.name}
                          loading="lazy"
                          className="w-full h-full object-cover photo-grade"
                        />
                      </div>

                      <div className="p-6">
                        <p className="label-editorial text-[10px] text-bean">
                          {cafe.city} · {cafe.hours}
                        </p>
                        <h3 className="font-serif text-2xl font-light mt-1.5">
                          {cafe.name}
                        </h3>
                        <p className="text-sm text-espresso/75 mt-2.5 leading-relaxed">
                          {cafe.address}
                        </p>
                        <p className="text-xs text-stone mt-3">
                          {cafe.email}
                        </p>
                      </div>
                    </div>

                    <div className="px-6 py-4 hairline-t flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          setMapCafe(cafe);
                          window.scrollTo({ top: 180, behavior: 'smooth' });
                        }}
                        className="label-editorial text-[10px] text-espresso hover:text-ember editorial-underline"
                      >
                        {isMapActive ? 'Viewing on Map' : 'Show on Map'}
                      </button>

                      <a
                        href={cafe.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 label-editorial text-[10px] text-ember"
                      >
                        <span>Directions</span>
                        <DiagonalArrow className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          {/* Talk to Us Section */}
          <section
            id="contact"
            className="mt-24 pt-16 hairline-t grid grid-cols-1 lg:grid-cols-12 gap-12"
          >
            <div className="lg:col-span-5">
              <p className="label-editorial text-bean mb-3">TALK TO US</p>
              <h2 className="font-serif font-light text-4xl sm:text-5xl leading-[1.06]">
                Corporate Gifting, Wholesale &amp;{' '}
                <span className="italic">Inquiries.</span>
              </h2>
              <div className="mt-6 space-y-2 text-sm text-espresso/75 leading-relaxed">
                <p className="font-medium text-espresso">
                  {COMPANY_INFO.legalName}
                </p>
                <p>{COMPANY_INFO.address}</p>
                <p className="text-xs text-stone pt-2">
                  CIN: {COMPANY_INFO.cin} · {COMPANY_INFO.email}
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 bg-paper p-7 sm:p-10 rounded-[4px] hairline-all">
              {sent ? (
                <div className="py-10">
                  <p className="label-editorial text-ember">MESSAGE RECEIVED</p>
                  <h3 className="font-serif text-3xl mt-2">
                    We&apos;ll be in touch over coffee.
                  </h3>
                  <p className="text-sm text-espresso/75 mt-3">
                    Our Gurugram hospitality desk responds within one business
                    day.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSent(true);
                  }}
                  className="space-y-6"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="label-editorial text-[10px] text-stone block mb-2"
                      >
                        YOUR NAME
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        placeholder="Aarav Mehta"
                        className="w-full bg-transparent border-b border-espresso/30 focus:border-ember py-2.5 text-sm outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="label-editorial text-[10px] text-stone block mb-2"
                      >
                        EMAIL ADDRESS
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        placeholder="aarav@company.in"
                        className="w-full bg-transparent border-b border-espresso/30 focus:border-ember py-2.5 text-sm outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-msg"
                      className="label-editorial text-[10px] text-stone block mb-2"
                    >
                      HOW CAN WE HELP?
                    </label>
                    <textarea
                      id="contact-msg"
                      rows={4}
                      required
                      placeholder="Festive hampers, office coffee programs, or café feedback..."
                      className="w-full bg-transparent border-b border-espresso/30 focus:border-ember py-2.5 text-sm outline-none resize-none"
                    />
                  </div>

                  <EditorialButton type="submit" variant="ember">
                    Send Inquiry
                  </EditorialButton>
                </form>
              )}
            </div>
          </section>
        </div>
      </main>
    </PageTransition>
  );
}
