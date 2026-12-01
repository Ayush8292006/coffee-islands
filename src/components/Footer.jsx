import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BRAND,
  COMPANY_INFO,
  FOOTER_COLUMNS,
  SOCIAL_LINKS,
} from '../data/site';
import { HairlineArrow, DiagonalArrow } from '../assets/CoffeeAssets';
import { RevealUp } from './ScrollReveal';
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
    <footer className="bg-espresso text-white overflow-hidden pt-20 sm:pt-24 pb-10">
      <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12">
        {/* Refined Newsletter Header */}
        <RevealUp className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pb-16 border-b border-white/10">
          <div className="lg:col-span-7">
            <img
              src={BRAND.logoUrl}
              alt="Coffee Island"
              className="h-9 w-auto object-contain brightness-0 invert mb-6"
            />
            <h2 className="text-[clamp(30px,4.2vw,54px)] leading-[1.06] font-semibold tracking-[-0.03em] text-white max-w-2xl">
              Join us in crafting tomorrow&apos;s coffee culture.
            </h2>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-end">
            <p className="text-sm text-white/60 leading-relaxed mb-5 max-w-md">
              Micro-lot harvest drops, brew journals, and invitations to new cafés
              across India.
            </p>

            {subscribed ? (
              <div className="px-5 py-3.5 rounded-full bg-white/[0.08] border border-white/15 text-sm text-white flex items-center justify-between">
                <span>Welcome to Coffee Island. You&apos;re subscribed.</span>
                <span className="text-gold label-editorial text-[10px] ml-4">
                  JOINED
                </span>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="relative flex items-center bg-white/[0.07] border border-white/15 focus-within:border-gold/60 rounded-full p-1.5 pl-5 transition-colors"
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
                  className="w-full bg-transparent py-2.5 pr-3 text-sm text-white placeholder:text-white/45 outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to newsletter"
                  onMouseEnter={() => setCursorMode('pointer')}
                  onMouseLeave={resetCursor}
                  className="shrink-0 w-10 h-10 rounded-full bg-white text-espresso hover:bg-gold hover:text-espresso transition-colors flex items-center justify-center"
                >
                  <HairlineArrow className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </RevealUp>

        {/* 4 Clean Columns */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 py-14 border-b border-white/10">
          <div>
            <h3 className="label-editorial text-[10px] text-gold mb-5">SHOP</h3>
            <ul className="space-y-3">
              {FOOTER_COLUMNS.shop.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="text-sm text-white/75 hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="label-editorial text-[10px] text-gold mb-5">
              COMPANY
            </h3>
            <ul className="space-y-3">
              {FOOTER_COLUMNS.company.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="text-sm text-white/75 hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="label-editorial text-[10px] text-gold mb-5">
              POLICIES
            </h3>
            <ul className="space-y-3">
              {FOOTER_COLUMNS.policies.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="text-sm text-white/75 hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="label-editorial text-[10px] text-gold mb-5">
              STORES WORLDWIDE
            </h3>
            <ul className="space-y-3">
              {FOOTER_COLUMNS.stores.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="text-sm text-white/75 hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Socials + Registered Legal */}
        <div className="py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 flex flex-wrap gap-2.5">
            {SOCIAL_LINKS.map((soc) => (
              <a
                key={soc.name}
                href={soc.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/[0.06] border border-white/10 hover:border-gold/50 hover:text-gold text-xs font-medium text-white/85 transition-colors"
              >
                <span>{soc.name}</span>
                <DiagonalArrow className="w-3.5 h-3.5 opacity-60" />
              </a>
            ))}
          </div>

          <div className="lg:col-span-7 lg:text-right space-y-1.5 text-xs text-white/50 leading-relaxed">
            <p className="text-white/85 font-medium">{COMPANY_INFO.legalName}</p>
            <p>{COMPANY_INFO.address}</p>
            <p>
              CIN: {COMPANY_INFO.cin} · {COMPANY_INFO.copyright}
            </p>
          </div>
        </div>

        {/* Subtle Architectural Wordmark */}
        <div
          aria-hidden="true"
          className="pt-2 pb-12 md:pb-2 select-none overflow-hidden"
        >
          <p className="font-sans font-bold text-center text-[clamp(40px,11.2vw,168px)] leading-[0.9] tracking-[-0.045em] text-white/[0.04] whitespace-nowrap">
            COFFEE ISLAND
          </p>
        </div>
      </div>
    </footer>
  );
}
