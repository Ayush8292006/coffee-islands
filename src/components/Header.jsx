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
      setScrolled(y > 80);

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

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  // Lock body scroll when mobile menu is open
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
        {/* Announcement Bar */}
        <div className="bg-espresso text-crema/90 px-4 py-2 text-center hairline-b">
          <p className="label-editorial text-[10px] sm:text-[11px] tracking-[0.16em] truncate">
            {BRAND.announcement}
          </p>
        </div>

        {/* Main Navigation Bar */}
        <div
          className={`transition-colors duration-500 ease-editorial ${
            isTransparent
              ? 'bg-transparent text-crema border-b border-crema/15'
              : 'bg-crema text-espresso border-b border-stone/30'
          }`}
        >
          <div className="max-w-editorial mx-auto px-4 sm:px-6 lg:px-10 h-16 lg:h-[74px] flex items-center justify-between gap-4">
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
                  className="label-editorial text-[11px] editorial-underline py-1"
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
                className={`h-8 sm:h-9 lg:h-10 w-auto object-contain transition-[filter] duration-500 ${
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
                    className="label-editorial text-[11px] editorial-underline py-1 whitespace-nowrap"
                  >
                    {item.label}
                  </button>
                ))}
              </nav>

              <span
                aria-hidden="true"
                className={`h-4 w-[1px] ${
                  isTransparent ? 'bg-crema/25' : 'bg-stone/40'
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
                className="label-editorial text-[11px] editorial-underline py-1 whitespace-nowrap"
              >
                Sign In
              </button>

              <button
                type="button"
                onClick={openCart}
                aria-label={`Open shopping cart with ${count} items`}
                onMouseEnter={() => setCursorMode('pointer')}
                onMouseLeave={resetCursor}
                className="relative inline-flex items-center gap-1.5 py-1 label-editorial text-[11px]"
              >
                <ShoppingBag className="w-4 h-4" strokeWidth={1.5} />
                <motion.span
                  key={bumpKey}
                  initial={{ scale: 1.35 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                  className="inline-block min-w-[16px] text-center"
                >
                  ({count})
                </motion.span>
              </button>

              <EditorialButton
                to="/shop"
                variant="ember"
                size="sm"
                className="whitespace-nowrap"
              >
                Quick Order
              </EditorialButton>
            </div>

            {/* Mobile Right Controls: Cart + Menu */}
            <div className="flex lg:hidden items-center gap-1">
              <button
                type="button"
                onClick={openCart}
                aria-label={`Cart (${count})`}
                className="min-w-[44px] min-h-[44px] flex items-center justify-center gap-1"
              >
                <ShoppingBag className="w-5 h-5" strokeWidth={1.5} />
                {count > 0 && (
                  <span className="text-[11px] font-medium text-ember">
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
                <Menu className="w-6 h-6" strokeWidth={1.4} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Espresso Overlay Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ clipPath: 'inset(0% 0% 100% 0%)' }}
            animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
            exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
            transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
            className="fixed inset-0 z-[75] bg-espresso text-crema film-grain flex flex-col justify-between p-6 overflow-y-auto"
          >
            <div className="relative z-10 flex items-center justify-between pb-5 hairline-b">
              <img
                src={BRAND.logoUrl}
                alt="Coffee Island"
                className="h-8 w-auto object-contain brightness-0 invert"
              />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="min-w-[44px] min-h-[44px] flex items-center justify-center text-crema"
              >
                <X className="w-6 h-6" strokeWidth={1.4} />
              </button>
            </div>

            <nav
              aria-label="Mobile Navigation"
              className="relative z-10 my-auto py-8 flex flex-col gap-3"
            >
              {mobileLinks.map((item, idx) => (
                <div key={item.label} className="overflow-hidden">
                  <motion.button
                    type="button"
                    onClick={() => handleNavClick(item.to)}
                    initial={{ y: '100%', opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      duration: 0.7,
                      delay: 0.14 + idx * 0.06,
                      ease: EDITORIAL_EASE,
                    }}
                    className="w-full text-left font-serif text-4xl sm:text-5xl font-light text-crema hover:text-ember transition-colors py-1.5 flex items-baseline gap-4"
                  >
                    <span className="label-editorial text-stone text-[10px]">
                      0{idx + 1}
                    </span>
                    <span>{item.label}</span>
                  </motion.button>
                </div>
              ))}
            </nav>

            <div className="relative z-10 pt-6 hairline-t flex flex-col gap-4">
              <div className="flex gap-3">
                <EditorialButton
                  to="/shop"
                  onClick={() => setMobileOpen(false)}
                  variant="ember"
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
              <p className="label-editorial text-stone text-[10px]">
                {BRAND.established} · {COMPANY_INFO.email}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Minimal Sign In Modal */}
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
              className="fixed inset-0 bg-espresso/75"
            />
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
              className="relative z-10 w-full max-w-md bg-paper text-espresso p-8 sm:p-10 rounded-[4px] hairline-all"
            >
              <button
                type="button"
                onClick={() => setSignInOpen(false)}
                aria-label="Close sign in"
                className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center text-stone hover:text-espresso"
              >
                <X className="w-5 h-5" strokeWidth={1.4} />
              </button>

              <p className="label-editorial text-bean">LOYALTY ACCOUNT</p>
              <h2 className="font-serif text-3xl mt-2">
                Sip. Save. <span className="italic">Repeat.</span>
              </h2>

              {signInDone ? (
                <div className="mt-6 pt-6 hairline-t">
                  <p className="text-sm text-espresso/80 leading-relaxed">
                    A magic sign-in link has been dispatched to your inbox.
                    Enjoy 15% off on retail orders.
                  </p>
                  <EditorialButton
                    onClick={() => setSignInOpen(false)}
                    variant="espresso"
                    className="mt-6 w-full"
                  >
                    Return to Roastery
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
                      className="label-editorial text-stone block mb-2"
                    >
                      Email or Mobile
                    </label>
                    <input
                      id="signin-email"
                      type="email"
                      required
                      placeholder="you@domain.in"
                      className="w-full bg-transparent border-b border-espresso/30 focus:border-ember py-2.5 text-sm outline-none transition-colors"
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
