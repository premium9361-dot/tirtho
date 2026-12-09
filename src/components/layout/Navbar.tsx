import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { hasConfiguredValue } from '../../config/contact';
import { useCatalog } from '../../context/CatalogContext';
import { InstagramIcon, VerseeMonogram } from '../icons/PlatformIcons';
import { smoothScrollToElement } from './SmoothScroll';

interface NavItem {
  label: string;
  to: string;
  matchPrefix?: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Solutions', to: '/support' },
  { label: 'Platforms', to: '/platforms', matchPrefix: '/platforms' },
  { label: 'How It Works', to: '/#how-it-works' },
  { label: 'Contact', to: '/contact' },
];

export function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { contact } = useCatalog();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 24;
      setScrolled((prev) => (prev === next ? prev : next));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  const handleNavClick = (item: NavItem, e: React.MouseEvent<HTMLAnchorElement>) => {
    if (item.to === '/#how-it-works') {
      e.preventDefault();
      setMobileOpen(false);
      if (location.pathname !== '/') {
        navigate('/#how-it-works');
      } else {
        const target = document.getElementById('how-it-works');
        if (target) {
          smoothScrollToElement(target);
        }
      }
    }
  };

  const isActive = (item: NavItem) => {
    if (item.to === '/#how-it-works') {
      return location.pathname === '/' && location.hash === '#how-it-works';
    }
    if (item.to === '/') {
      return location.pathname === '/' && location.hash !== '#how-it-works';
    }
    if (item.matchPrefix) {
      return location.pathname.startsWith(item.matchPrefix);
    }
    return location.pathname === item.to;
  };

  const hasInstagram = hasConfiguredValue(contact.INSTAGRAM_URL);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-200 ${
        scrolled
          ? 'bg-[#050505]/95 lg:bg-[#050505]/90 lg:backdrop-blur-md border-b border-white/10'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-6 px-5 py-3.5 md:px-10 md:py-4">
        {/* Left: User's VT Monogram Logo + VERSEE TIRTHO (corner landing target for 2.2s intro) */}
        <Link
          to="/"
          className="flex items-center gap-2.5 text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#145BFF] rounded-md"
        >
          <span
            id="vt-header-logo-target"
            className="inline-flex h-8 w-11 items-center justify-center shrink-0"
          >
            <VerseeMonogram className="h-7 w-10 vt-icon-loop" />
          </span>
          <span className="text-base font-bold tracking-tight">VERSEE TIRTHO</span>
        </Link>

        {/* Center: Clean single-line navigation links without glowing top line */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-medium"
        >
          {NAV_ITEMS.map((item) => {
            const active = isActive(item);
            return (
              <Link
                key={item.label}
                to={item.to}
                onClick={(e) => handleNavClick(item, e)}
                className={`relative py-1.5 whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#145BFF] rounded ${
                  active ? 'text-white font-semibold' : 'text-[#A5A5A5] hover:text-white'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right: Creative Prismatic Instagram CTA ("I'm on Instagram too" — CSS selector 4) + Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          {hasInstagram ? (
            <a
              href={contact.INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="vt-insta-btn group hidden sm:inline-flex items-center gap-2.5 rounded-full pl-2 pr-3.5 py-1.5 text-xs font-semibold text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DD2A7B]"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10 p-0.5">
                <InstagramIcon className="w-5 h-5 shrink-0 vt-icon-loop" />
              </span>
              <span className="bg-gradient-to-r from-white via-[#FFD6E7] to-white bg-clip-text text-transparent font-bold tracking-tight">
                I&apos;m on Instagram too
              </span>
              <ArrowRight className="w-3.5 h-3.5 text-[#FF6BA8] transition-transform duration-200 group-hover:translate-x-0.5" />
            </a>
          ) : (
            <Link
              to="/contact#social"
              className="vt-insta-btn group hidden sm:inline-flex items-center gap-2.5 rounded-full pl-2 pr-3.5 py-1.5 text-xs font-semibold text-white whitespace-nowrap shrink-0"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10 p-0.5">
                <InstagramIcon className="w-5 h-5 shrink-0 vt-icon-loop" />
              </span>
              <span className="bg-gradient-to-r from-white via-[#FFD6E7] to-white bg-clip-text text-transparent font-bold tracking-tight">
                I&apos;m on Instagram too
              </span>
              <ArrowRight className="w-3.5 h-3.5 text-[#FF6BA8] transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#287BFF]/45 bg-[#101014] text-white cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5 text-[#287BFF]" /> : <Menu className="w-5 h-5 text-[#287BFF]" />}
          </button>
        </div>
      </div>

      {/* Lightweight Animated Mobile Menu (zero heavy backdrop blur) */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.16 }}
            className="lg:hidden border-b border-white/10 bg-[#08090E]/98 px-6 pb-6 pt-3"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const active = isActive(item);
                return (
                  <Link
                    key={item.label}
                    to={item.to}
                    onClick={(e) => handleNavClick(item, e)}
                    className={`flex items-center justify-between py-3 px-3 rounded-lg text-base font-medium transition-colors ${
                      active
                        ? 'bg-[#145BFF]/15 text-white border border-[#145BFF]/40'
                        : 'text-[#A5A5A5] hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <span>{item.label}</span>
                    {active && <span className="h-1.5 w-1.5 rounded-full bg-[#287BFF]" />}
                  </Link>
                );
              })}
            </nav>

            <div className="mt-4 pt-4 border-t border-white/10 flex flex-col gap-2.5">
              <Link
                to="/support"
                className="vt-btn-glow w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#145BFF] px-5 py-3 text-sm font-semibold text-white hover:bg-[#287BFF]"
              >
                <span>Submit Support Request</span>
                <ArrowRight className="w-4 h-4 text-white" />
              </Link>
              {hasInstagram && (
                <a
                  href={contact.INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="vt-insta-btn w-full inline-flex items-center justify-center gap-2.5 rounded-full px-5 py-2.5 text-sm font-semibold text-white"
                >
                  <InstagramIcon className="w-5 h-5" />
                  <span>I&apos;m on Instagram too</span>
                  <ArrowRight className="w-4 h-4 text-[#FF6BA8]" />
                </a>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
