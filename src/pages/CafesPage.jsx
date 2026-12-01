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
          <div className="pb-10 sm:pb-12 border-b border-espresso/[0.08] flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <p className="label-editorial text-bean mb-3">
                CAFÉS IN INDIA · 8 LOCATIONS
              </p>
              <h1 className="font-sans font-semibold text-[clamp(36px,5.2vw,68px)] leading-[1.0] tracking-[-0.035em] text-espresso">
                Find Your Island.
              </h1>
            </div>

            <div className="inline-flex flex-wrap gap-1.5 p-1.5 rounded-full bg-paper border border-espresso/[0.06]">
              {CAFE_CITIES.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => selectCity(c)}
                  className={`min-h-[38px] px-4 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                    city === c
                      ? 'bg-roast text-white'
                      : 'text-espresso/75 hover:text-espresso'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <section className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch pb-16 border-b border-espresso/[0.08]">
            <div className="lg:col-span-4 bg-roast text-white rounded-2xl p-7 flex flex-col justify-between">
              <div>
                <p className="label-editorial text-gold text-[10px]">
                  SELECTED CAFÉ ON MAP
                </p>
                <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.025em] mt-2">
                  {mapCafe.name}
                </h2>
                <p className="text-xs text-white/55 mt-2">
                  {mapCafe.city} · {mapCafe.hours}
                </p>
                <p className="text-sm text-white/80 mt-5 leading-relaxed">
                  {mapCafe.address}
                </p>
                <p className="text-xs text-white/50 mt-4">
                  Email: {mapCafe.email}
                </p>
              </div>

              <div className="mt-8 pt-5 border-t border-white/10">
                <a
                  href={mapCafe.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white text-espresso hover:bg-ember hover:text-white text-xs font-semibold transition-colors"
                >
                  <span>Open in Google Maps</span>
                  <DiagonalArrow className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-8 min-h-[320px] sm:min-h-[380px] rounded-2xl overflow-hidden border border-black/[0.08] bg-paper">
              <iframe
                title={`Map for ${mapCafe.name}`}
                src={`https://maps.google.com/maps?q=${mapCafe.embedQuery}&t=&z=14&ie=UTF8&iwloc=&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full min-h-[320px] sm:min-h-[380px] contrast-[1.03]"
              />
            </div>
          </section>

          <section className="pt-14">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {filtered.map((cafe) => {
                const isMapActive = mapCafe.id === cafe.id;
                return (
                  <article
                    key={cafe.id}
                    className={`bg-white rounded-2xl p-3 flex flex-col justify-between transition-all ${
                      isMapActive
                        ? 'border-2 border-espresso shadow-subtle'
                        : 'border border-black/[0.07] hover:border-black/20'
                    }`}
                  >
                    <div>
                      <div className="aspect-[16/10] rounded-xl overflow-hidden bg-paper">
                        <img
                          src={cafe.image}
                          alt={cafe.name}
                          loading="lazy"
                          className="w-full h-full object-cover photo-grade"
                        />
                      </div>

                      <div className="px-2 pt-5 pb-3">
                        <p className="label-editorial text-[10px] text-ember">
                          {cafe.city} · {cafe.hours}
                        </p>
                        <h3 className="text-xl font-semibold tracking-[-0.02em] mt-1.5">
                          {cafe.name}
                        </h3>
                        <p className="text-sm text-stone mt-2 leading-relaxed">
                          {cafe.address}
                        </p>
                        <p className="text-xs text-stone mt-3">{cafe.email}</p>
                      </div>
                    </div>

                    <div className="px-2 pt-4 pb-1 border-t border-black/[0.06] flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          setMapCafe(cafe);
                          window.scrollTo({ top: 180, behavior: 'smooth' });
                        }}
                        className="text-xs font-semibold text-espresso hover:text-ember editorial-underline"
                      >
                        {isMapActive ? 'Viewing on Map' : 'Show on Map'}
                      </button>

                      <a
                        href={cafe.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-ember"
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

          <section
            id="contact"
            className="mt-24 pt-16 border-t border-black/[0.08] grid grid-cols-1 lg:grid-cols-12 gap-12"
          >
            <div className="lg:col-span-5">
              <p className="label-editorial text-ember mb-3">TALK TO US</p>
              <h2 className="font-sans font-semibold text-3xl sm:text-4xl tracking-[-0.03em] leading-[1.1]">
                Corporate Gifting, Wholesale &amp;{' '}
                <span className="font-serif italic font-normal text-ember text-[1.12em]">
                  Inquiries.
                </span>
              </h2>
              <div className="mt-6 space-y-2 text-sm text-stone leading-relaxed">
                <p className="font-semibold text-espresso">
                  {COMPANY_INFO.legalName}
                </p>
                <p>{COMPANY_INFO.address}</p>
                <p className="text-xs pt-2">
                  CIN: {COMPANY_INFO.cin} · {COMPANY_INFO.email}
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 bg-paper p-7 sm:p-10 rounded-2xl border border-black/[0.06]">
              {sent ? (
                <div className="py-10">
                  <p className="label-editorial text-ember">MESSAGE RECEIVED</p>
                  <h3 className="text-2xl font-semibold mt-2">
                    We&apos;ll be in touch over coffee.
                  </h3>
                  <p className="text-sm text-stone mt-3">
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
                  className="space-y-5"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="text-xs font-semibold text-espresso/75 block mb-2"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        placeholder="Aarav Mehta"
                        className="w-full bg-white border border-black/10 focus:border-espresso rounded-xl px-4 py-3 text-sm outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="text-xs font-semibold text-espresso/75 block mb-2"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        placeholder="aarav@company.in"
                        className="w-full bg-white border border-black/10 focus:border-espresso rounded-xl px-4 py-3 text-sm outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-msg"
                      className="text-xs font-semibold text-espresso/75 block mb-2"
                    >
                      How can we help?
                    </label>
                    <textarea
                      id="contact-msg"
                      rows={4}
                      required
                      placeholder="Festive hampers, office coffee programs, or café feedback..."
                      className="w-full bg-white border border-black/10 focus:border-espresso rounded-xl px-4 py-3 text-sm outline-none resize-none"
                    />
                  </div>

                  <EditorialButton type="submit" variant="espresso">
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
