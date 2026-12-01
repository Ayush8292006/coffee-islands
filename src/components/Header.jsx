import { useEffect, useState, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Menu, X } from 'lucide-react';
import { BRAND, NAVIGATION, COMPANY_INFO } from '../data/site';
import { useCart } from '../context/CartContext';
import { useCursor } from '../context/CursorContext';
import { EDITORIAL_EASE } from './SplitText';
import { EditorialButton } from './EditorialButton';

export function Header() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { count, openCart, bumpKey } = useCart();
  const { setCursorMode, resetCursor } = useCursor();

  const isHome = pathname === '/';
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [signInOpen, setSignInOpen] = useState(false);
  const [signInDone, setSignInDone] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 60);

      if (y > 160 && y > lastScrollY.current + 6 && !mobileOpen) {
        setHidden(true);
      } else if (y < lastScrollY.current - 4 || y <= 80) {
        setHidden(false);
      }
      lastScrollY.current = y;
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [mobileOpen]);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNavClick = (to) => {
    setMobileOpen(false);
    if (to.startsWith('/#')) {
      const id = to.slice(2);
      if (pathname === '/') {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      } else {
        navigate('/');
        setTimeout(() => {
          const el = document.getElementById(id);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 450);
      }
      return;
    }
    navigate(to);
  };

  const isTransparent = isHome && !scrolled && !mobileOpen;

  const mobileLinks = [
    { label: 'Home', to: '/' },
    { label: 'Menu & Shop', to: '/shop' },
    { label: 'Cafes in India', to: '/cafes' },
    { label: 'App & Loyalty', to: '/#app-loyalty' },
    { label: 'About Us', to: '/about' },
    { label: 'Talk to Us', to: '/cafes#contact' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-transform duration-500 ease-editorial ${
          hidden ? '-translate-y-full' : 'translate-y-0'
        }`}
      >
        {/* Signature Botanical Forest Announcement Strip */}
        <div className="bg-roast text-white/95 px-4 py-2 text-center">
          <p className="text-[11px] font-medium tracking-[0.06em] truncate">
            {BRAND.announcement}
          </p>
        </div>

        {/* Main Navigation Bar */}
        <div
          className={`transition-all duration-400 ease-editorial ${
            isTransparent
              ? 'bg-espresso/15 backdrop-blur-sm text-white border-b border-white/10'
              : 'bg-white/95 backdrop-blur-md text-espresso border-b border-espresso/[0.08] shadow-subtle'
          }`}
        >
          <div className="max-w-editorial mx-auto px-4 sm:px-6 lg:px-10 h-16 lg:h-[72px] flex items-center justify-between gap-4">
            {/* Desktop Left Nav */}
            <nav
              aria-label="Primary Left"
              className="hidden lg:flex items-center gap-7 flex-1"
            >
              {NAVIGATION.left.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleNavClick(item.to)}
                  onMouseEnter={() => setCursorMode('pointer')}
                  onMouseLeave={resetCursor}
                  className="text-[13px] font-medium tracking-[-0.01em] editorial-underline py-1 opacity-85 hover:opacity-100 transition-opacity"
                >
                  {item.label}
                </button>
              ))}
            </nav>

            {/* Centered Logo (Desktop) / Left Logo (Mobile) */}
            <Link
              to="/"
              aria-label="Coffee Island India Home"
              onMouseEnter={() => setCursorMode('pointer')}
              onMouseLeave={resetCursor}
              className="shrink-0 flex items-center lg:justify-center"
            >
              <img
                src={BRAND.logoUrl}
                alt="Coffee Island"
                className={`h-8 sm:h-9 lg:h-10 w-auto object-contain transition-[filter] duration-400 ${
                  isTransparent ? 'brightness-0 invert' : 'brightness-0'
                }`}
              />
            </Link>

            {/* Desktop Right Nav + Utility Actions */}
            <div className="hidden lg:flex items-center justify-end gap-6 flex-1">
              <nav aria-label="Primary Right" className="flex items-center gap-6">
                {NAVIGATION.right.map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => handleNavClick(item.to)}
                    onMouseEnter={() => setCursorMode('pointer')}
                    onMouseLeave={resetCursor}
                    className="text-[13px] font-medium tracking-[-0.01em] editorial-underline py-1 opacity-85 hover:opacity-100 transition-opacity whitespace-nowrap"
                  >
                    {item.label}
                  </button>
                ))}
              </nav>

              <span
                aria-hidden="true"
                className={`h-4 w-[1px] ${
                  isTransparent ? 'bg-white/25' : 'bg-espresso/15'
                }`}
              />

              <button
                type="button"
                onClick={() => {
                  setSignInDone(false);
                  setSignInOpen(true);
                }}
                onMouseEnter={() => setCursorMode('pointer')}
                onMouseLeave={resetCursor}
                className="text-[13px] font-medium opacity-85 hover:opacity-100 transition-opacity whitespace-nowrap"
              >
                Sign In
              </button>

              <button
                type="button"
                onClick={openCart}
                aria-label={`Open shopping cart with ${count} items`}
                onMouseEnter={() => setCursorMode('pointer')}
                onMouseLeave={resetCursor}
                className={`relative inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[12px] font-semibold transition-colors ${
                  isTransparent
                    ? 'bg-white/15 hover:bg-white/25 text-white'
                    : 'bg-paper hover:bg-surface text-espresso'
                }`}
              >
                <ShoppingBag className="w-3.5 h-3.5" strokeWidth={1.75} />
                <motion.span
                  key={bumpKey}
                  initial={{ scale: 1.3 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                >
                  {count}
                </motion.span>
              </button>

              <EditorialButton
                to="/shop"
                variant={isTransparent ? 'white' : 'ember'}
                size="sm"
              >
                Quick Order
              </EditorialButton>
            </div>

            {/* Mobile Right Controls */}
            <div className="flex lg:hidden items-center gap-1.5">
              <button
                type="button"
                onClick={openCart}
                aria-label={`Cart (${count})`}
                className="min-w-[44px] min-h-[44px] flex items-center justify-center gap-1"
              >
                <ShoppingBag className="w-5 h-5" strokeWidth={1.6} />
                {count > 0 && (
                  <span className="text-[11px] font-semibold">
                    {count}
                  </span>
                )}
              </button>
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open navigation menu"
                className="min-w-[44px] min-h-[44px] flex items-center justify-center"
              >
                <Menu className="w-6 h-6" strokeWidth={1.6} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Botanical Forest Overlay Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ clipPath: 'inset(0% 0% 100% 0%)' }}
            animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
            exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
            transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
            className="fixed inset-0 z-[75] bg-roast text-white flex flex-col justify-between p-6 overflow-y-auto"
          >
            <div className="flex items-center justify-between pb-5 border-b border-white/15">
              <img
                src={BRAND.logoUrl}
                alt="Coffee Island"
                className="h-8 w-auto object-contain brightness-0 invert"
              />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="min-w-[44px] min-h-[44px] rounded-full bg-white/10 flex items-center justify-center text-white"
              >
                <X className="w-5 h-5" strokeWidth={1.6} />
              </button>
            </div>

            <nav
              aria-label="Mobile Navigation"
              className="my-auto py-8 flex flex-col gap-2"
            >
              {mobileLinks.map((item, idx) => (
                <div key={item.label} className="overflow-hidden">
                  <motion.button
                    type="button"
                    onClick={() => handleNavClick(item.to)}
                    initial={{ y: '100%', opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      duration: 0.65,
                      delay: 0.1 + idx * 0.055,
                      ease: EDITORIAL_EASE,
                    }}
                    className="w-full text-left font-sans text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-white hover:text-gold transition-colors py-2 flex items-baseline gap-4"
                  >
                    <span className="text-xs font-medium text-gold/80 tracking-widest">
                      0{idx + 1}
                    </span>
                    <span>{item.label}</span>
                  </motion.button>
                </div>
              ))}
            </nav>

            <div className="pt-6 border-t border-white/15 flex flex-col gap-4">
              <div className="flex gap-3">
                <EditorialButton
                  to="/shop"
                  onClick={() => setMobileOpen(false)}
                  variant="white"
                  className="flex-1"
                >
                  Quick Order
                </EditorialButton>
                <EditorialButton
                  onClick={() => {
                    setMobileOpen(false);
                    setSignInDone(false);
                    setSignInOpen(true);
                  }}
                  variant="outline-light"
                  className="flex-1"
                >
                  Sign In
                </EditorialButton>
              </div>
              <p className="text-[11px] text-white/55 tracking-wide">
                {BRAND.established} · {COMPANY_INFO.email}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sign In Modal */}
      <AnimatePresence>
        {signInOpen && (
          <div
            className="fixed inset-0 z-[85] flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label="Sign in to Coffee Island"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSignInOpen(false)}
              className="fixed inset-0 bg-espresso/55 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
              className="relative z-10 w-full max-w-md bg-white text-espresso p-8 sm:p-10 rounded-2xl shadow-elevated border border-espresso/10"
            >
              <button
                type="button"
                onClick={() => setSignInOpen(false)}
                aria-label="Close sign in"
                className="absolute top-4 right-4 w-10 h-10 rounded-full hover:bg-paper flex items-center justify-center text-stone hover:text-espresso transition-colors"
              >
                <X className="w-5 h-5" strokeWidth={1.6} />
              </button>

              <p className="label-editorial text-bean">ISLANDER REWARDS</p>
              <h2 className="text-3xl font-semibold tracking-[-0.03em] mt-2">
                Sip. Save. Repeat.
              </h2>

              {signInDone ? (
                <div className="mt-6 pt-6 border-t border-espresso/10">
                  <p className="text-sm text-stone leading-relaxed">
                    A sign-in link has been sent to your inbox. Enjoy 15% off on
                    retail coffee packs.
                  </p>
                  <EditorialButton
                    onClick={() => setSignInOpen(false)}
                    variant="ember"
                    className="mt-6 w-full"
                  >
                    Back to Store
                  </EditorialButton>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSignInDone(true);
                  }}
                  className="mt-6 space-y-5"
                >
                  <div>
                    <label
                      htmlFor="signin-email"
                      className="text-xs font-semibold text-espresso/75 block mb-2"
                    >
                      Email address
                    </label>
                    <input
                      id="signin-email"
                      type="email"
                      required
                      placeholder="you@domain.in"
                      className="w-full bg-crema border border-espresso/15 focus:border-roast rounded-xl px-4 py-3 text-sm outline-none transition-colors"
                    />
                  </div>
                  <EditorialButton type="submit" variant="ember" className="w-full">
                    Continue with Email
                  </EditorialButton>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
