import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ORIGINS_PANELS } from '../data/editorial';
import { HairlineArrow } from '../assets/CoffeeAssets';
import { useCursor } from '../context/CursorContext';

gsap.registerPlugin(ScrollTrigger);

export function OriginsSection() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const mobileRailRef = useRef(null);

  const [progress, setProgress] = useState(0);
  const [mobileIndex, setMobileIndex] = useState(0);
  const { setCursorMode, resetCursor } = useCursor();

  // Desktop GSAP Pinned Horizontal Scroll (>= 768px & no reduced motion)
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 768px)', () => {
      if (prefersReduced || !sectionRef.current || !trackRef.current) return;

      const panelsCount = ORIGINS_PANELS.length;
      const totalScrollWidth = () =>
        trackRef.current.scrollWidth - window.innerWidth;

      const tween = gsap.to(trackRef.current, {
        x: () => -totalScrollWidth(),
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          pin: true,
          scrub: 0.75,
          snap: {
            snapTo: 1 / (panelsCount - 1),
            duration: { min: 0.25, max: 0.55 },
            delay: 0.08,
            ease: 'power2.inOut',
          },
          end: () => `+=${totalScrollWidth()}`,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            setProgress(self.progress);
          },
        },
      });

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    });

    return () => mm.revert();
  }, []);

  // Mobile swipe tracker
  const handleMobileScroll = () => {
    const el = mobileRailRef.current;
    if (!el) return;
    const idx = Math.round(el.scrollLeft / el.clientWidth);
    setMobileIndex(Math.min(ORIGINS_PANELS.length - 1, Math.max(0, idx)));
  };

  return (
    <section
      id="origins"
      ref={sectionRef}
      aria-label="Coffee Origins"
      className="relative bg-espresso text-crema overflow-hidden"
    >
      {/* DESKTOP: Full-viewport pinned horizontal panels */}
      <div className="hidden md:block relative h-screen w-full overflow-hidden">
        {/* Top Floating Editorial Label */}
        <div className="pointer-events-none absolute top-24 left-0 right-0 z-20 max-w-editorial mx-auto px-8 lg:px-12 flex items-center justify-between">
          <p className="label-editorial text-crema/85">03 — ORIGINS</p>
          <p className="label-editorial text-crema/70">
            SCROLL TO EXPLORE TERROIR
          </p>
        </div>

        {/* Horizontal Track */}
        <div
          ref={trackRef}
          className="flex h-full w-[300vw] will-change-transform"
        >
          {ORIGINS_PANELS.map((panel) => (
            <div
              key={panel.id}
              className="relative w-screen h-screen shrink-0 overflow-hidden flex items-end"
            >
              <img
                src={panel.image}
                alt={panel.alt}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover photo-grade-dark"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/50 to-espresso/35"
              />

              {/* Giant Outlined Origin Watermark */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-[24%] px-8 lg:px-12 select-none overflow-hidden"
              >
                <p className="font-serif font-light text-[clamp(86px,13vw,200px)] leading-[0.88] tracking-[-0.03em] text-outline-crema whitespace-nowrap">
                  {panel.name}
                </p>
              </div>

              {/* Bottom Editorial Content */}
              <div className="relative z-10 w-full max-w-editorial mx-auto px-8 lg:px-12 pb-20 grid grid-cols-12 gap-8 items-end">
                <div className="col-span-7">
                  <p className="label-editorial text-ember mb-3">
                    {panel.index} — {panel.coordinates}
                  </p>
                  <h2 className="font-serif font-light text-[clamp(44px,5.6vw,84px)] leading-[0.98] tracking-[-0.025em] text-crema">
                    {panel.name}
                  </h2>
                  <p className="font-serif italic text-2xl lg:text-3xl text-crema/85 mt-2">
                    “{panel.subtitle}”
                  </p>
                </div>

                <div className="col-span-5 flex flex-col items-start lg:pl-8">
                  <p className="text-base lg:text-lg text-crema/82 font-light leading-relaxed">
                    {panel.description}
                  </p>
                  <Link
                    to={`/product/${panel.productSlug}`}
                    onMouseEnter={() => setCursorMode('label', 'View')}
                    onMouseLeave={resetCursor}
                    className="group mt-7 inline-flex items-center gap-3 label-editorial text-crema hover:text-ember transition-colors"
                  >
                    <span className="editorial-underline">{panel.ctaLabel}</span>
                    <HairlineArrow className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Progress Bar */}
        <div className="absolute bottom-7 inset-x-0 z-20 max-w-editorial mx-auto px-8 lg:px-12 flex items-center gap-6">
          <span className="label-editorial text-[10px] text-crema/75">01</span>
          <div className="flex-1 h-[1.5px] bg-crema/20 overflow-hidden">
            <div
              className="h-full bg-ember transition-[width] duration-100"
              style={{ width: `${Math.max(6, progress * 100)}%` }}
            />
          </div>
          <span className="label-editorial text-[10px] text-crema/75">03</span>
        </div>
      </div>

      {/* MOBILE (< 768px): Touch Swipe Carousel */}
      <div className="md:hidden py-16">
        <div className="px-5 mb-6 flex items-center justify-between">
          <p className="label-editorial text-ember">03 — ORIGINS</p>
          <p className="label-editorial text-stone text-[10px]">
            SWIPE · 0{mobileIndex + 1} / 0{ORIGINS_PANELS.length}
          </p>
        </div>

        <div
          ref={mobileRailRef}
          onScroll={handleMobileScroll}
          className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar"
        >
          {ORIGINS_PANELS.map((panel) => (
            <article
              key={panel.id}
              className="w-full shrink-0 snap-center px-5"
            >
              <div className="relative aspect-[3/4] rounded-[4px] overflow-hidden flex flex-col justify-end p-6">
                <img
                  src={panel.image}
                  alt={panel.alt}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover photo-grade-dark"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/55 to-espresso/20"
                />
                <div className="relative z-10">
                  <p className="label-editorial text-[10px] text-ember mb-2">
                    {panel.coordinates}
                  </p>
                  <h3 className="font-serif text-4xl font-light text-crema">
                    {panel.name}
                  </h3>
                  <p className="font-serif italic text-lg text-crema/85 mt-1">
                    “{panel.subtitle}”
                  </p>
                  <p className="text-sm text-crema/80 mt-3 leading-relaxed">
                    {panel.description}
                  </p>
                  <Link
                    to={`/product/${panel.productSlug}`}
                    className="mt-5 inline-flex items-center gap-2 label-editorial text-[11px] text-crema underline underline-offset-4"
                  >
                    <span>{panel.ctaLabel}</span>
                    <HairlineArrow className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Mobile Progress Bar */}
        <div className="px-5 mt-6 flex gap-2">
          {ORIGINS_PANELS.map((p, idx) => (
            <div
              key={p.id}
              className={`h-[2px] flex-1 transition-colors duration-300 ${
                idx === mobileIndex ? 'bg-ember' : 'bg-stone/30'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
