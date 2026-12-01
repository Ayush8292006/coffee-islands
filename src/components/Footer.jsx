import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BRAND,
  COMPANY_INFO,
  FOOTER_COLUMNS,
  SOCIAL_LINKS,
} from '../data/site';
import { HairlineArrow, DiagonalArrow } from '../assets/CoffeeAssets';
import { SplitLines } from './SplitText';
import { useCursor } from '../context/CursorContext';

export function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const { setCursorMode, resetCursor } = useCursor();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-espresso text-crema film-grain overflow-hidden pt-20 sm:pt-28 pb-10">
      <div className="relative z-10 max-w-editorial mx-auto px-5 sm:px-8 lg:px-12">
        {/* Newsletter Editorial Block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pb-16 sm:pb-24 hairline-b">
          <div className="lg:col-span-7">
            <p className="label-editorial text-stone mb-5">
              DISPATCH FROM THE ROASTERY
            </p>
            <SplitLines
              as="h2"
              className="font-serif text-[clamp(34px,5.2vw,72px)] leading-[1.03] font-light tracking-[-0.02em] text-crema"
              lines={[
                'Join us in crafting',
                <>
                  tomorrow&apos;s <span className="italic text-ember">coffee</span>{' '}
                  culture.
                </>,
              ]}
            />
          </div>

          <div className="lg:col-span-5 flex flex-col justify-end">
            <p className="text-sm text-stone leading-relaxed mb-7 max-w-md">
              Micro-lot harvest releases, brewing journals, and invitations to
              new café openings across India. No noise.
            </p>

            {subscribed ? (
              <div className="py-4 hairline-b text-sm text-crema flex items-center justify-between">
                <span>Welcome to the Island. Your first brew note is on its way.</span>
                <span className="text-ember label-editorial ml-4">SUBSCRIBED</span>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="group relative flex items-center border-b border-stone/40 focus-within:border-ember transition-colors duration-300"
              >
                <label htmlFor="footer-newsletter" className="sr-only">
                  Email address
                </label>
                <input
                  id="footer-newsletter"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="w-full bg-transparent py-4 pr-12 text-base text-crema placeholder:text-stone/70 outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to newsletter"
                  onMouseEnter={() => setCursorMode('pointer')}
                  onMouseLeave={resetCursor}
                  className="absolute right-0 w-11 h-11 flex items-center justify-end text-crema hover:text-ember transition-colors"
                >
                  <HairlineArrow className="w-5 h-5" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* 4 Footer Columns */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 py-14 sm:py-18 hairline-b">
          <div>
            <h3 className="label-editorial text-stone mb-5">SHOP</h3>
            <ul className="space-y-3">
              {FOOTER_COLUMNS.shop.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="text-sm text-crema/85 hover:text-crema editorial-underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="label-editorial text-stone mb-5">COMPANY</h3>
            <ul className="space-y-3">
              {FOOTER_COLUMNS.company.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="text-sm text-crema/85 hover:text-crema editorial-underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="label-editorial text-stone mb-5">POLICIES</h3>
            <ul className="space-y-3">
              {FOOTER_COLUMNS.policies.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="text-sm text-crema/85 hover:text-crema editorial-underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="label-editorial text-stone mb-5">STORES WORLDWIDE</h3>
            <ul className="space-y-3">
              {FOOTER_COLUMNS.stores.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="text-sm text-crema/85 hover:text-crema editorial-underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Socials + Registered Company Info */}
        <div className="py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 flex flex-wrap gap-x-6 gap-y-3">
            {SOCIAL_LINKS.map((soc) => (
              <a
                key={soc.name}
                href={soc.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs uppercase tracking-[0.14em] text-crema/85 hover:text-ember transition-colors"
              >
                <span>{soc.name}</span>
                <span className="text-stone normal-case tracking-normal ml-0.5 hidden sm:inline">
                  {soc.handle}
                </span>
                <DiagonalArrow className="w-3.5 h-3.5 text-stone" />
              </a>
            ))}
          </div>

          <div className="lg:col-span-7 lg:text-right space-y-1.5 text-xs text-stone leading-relaxed">
            <p className="text-crema/80 font-medium">{COMPANY_INFO.legalName}</p>
            <p>{COMPANY_INFO.address}</p>
            <p className="tracking-wider">
              CIN: {COMPANY_INFO.cin} · {COMPANY_INFO.copyright}
            </p>
          </div>
        </div>

        {/* Big Faded Architectural Wordmark */}
        <div
          aria-hidden="true"
          className="pt-4 pb-12 md:pb-2 select-none overflow-hidden"
        >
          <p className="font-serif font-normal text-center text-[clamp(44px,12.2vw,182px)] leading-[0.86] tracking-[-0.03em] text-crema/[0.06] whitespace-nowrap">
            COFFEE ISLAND
          </p>
        </div>
      </div>
    </footer>
  );
}
