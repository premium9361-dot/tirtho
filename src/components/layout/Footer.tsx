import React from 'react';
import { Link } from 'react-router-dom';
import { hasConfiguredValue } from '../../config/contact';
import { useCatalog } from '../../context/CatalogContext';
import {
  FacebookIcon,
  InstagramIcon,
  PaperPlaneDoodle,
  SnapchatIcon,
  SparkleStar,
  TikTokIcon,
  VerseeMonogram,
  YouTubeIcon,
} from '../icons/PlatformIcons';

interface SocialLinkItem {
  name: string;
  url: string;
  platformRoute: string;
  icon: React.ReactNode;
}

export function Footer() {
  const { contact } = useCatalog();

  const socials: SocialLinkItem[] = [
    {
      name: 'Instagram',
      url: contact.INSTAGRAM_URL,
      platformRoute: '/platforms/instagram',
      icon: <InstagramIcon className="w-8 h-8 vt-icon-loop vt-icon-loop-delay-0" />,
    },
    {
      name: 'Facebook',
      url: contact.FACEBOOK_URL,
      platformRoute: '/platforms/facebook',
      icon: <FacebookIcon className="w-8 h-8 vt-icon-loop vt-icon-loop-delay-1" />,
    },
    {
      name: 'TikTok',
      url: contact.TIKTOK_URL,
      platformRoute: '/platforms/tiktok',
      icon: <TikTokIcon className="w-8 h-8 vt-icon-loop vt-icon-loop-delay-2" />,
    },
    {
      name: 'YouTube',
      url: contact.YOUTUBE_URL,
      platformRoute: '/platforms/youtube',
      icon: <YouTubeIcon className="w-8 h-8 vt-icon-loop vt-icon-loop-delay-3" />,
    },
    {
      name: 'Snapchat',
      url: contact.SNAPCHAT_URL,
      platformRoute: '/platforms/snapchat',
      icon: <SnapchatIcon className="w-8 h-8 vt-icon-loop vt-icon-loop-delay-4" />,
    },
  ];

  return (
    <footer className="relative z-10 mt-20 overflow-hidden bg-gradient-to-b from-transparent via-[#050505]/94 to-[#050505]">
      {/* Multi-ribbon luminous cobalt wave */}
      <div className="pointer-events-none relative h-20 w-full overflow-hidden" aria-hidden="true">
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="h-full w-full">
          <defs>
            <linearGradient id="footer-wave-grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#145BFF" stopOpacity="0.14" />
              <stop offset="32%" stopColor="#287BFF" stopOpacity="0.62" />
              <stop offset="68%" stopColor="#145BFF" stopOpacity="0.72" />
              <stop offset="100%" stopColor="#287BFF" stopOpacity="0.22" />
            </linearGradient>
          </defs>
          <path
            d="M0,78 C240,18 500,104 780,52 C1040,6 1260,92 1440,38 L1440,120 L0,120 Z"
            fill="url(#footer-wave-grad)"
            opacity="0.34"
          />
          <path
            d="M0,84 C260,28 520,98 810,48 C1080,6 1280,82 1440,30"
            fill="none"
            stroke="#287BFF"
            strokeWidth="1.8"
            strokeOpacity="0.82"
          />
          <path
            d="M0,66 C320,98 620,24 940,68 C1160,96 1320,42 1440,56"
            fill="none"
            stroke="#7BB2FF"
            strokeWidth="1"
            strokeOpacity="0.52"
          />
        </svg>
      </div>

      {/* STAY CONNECTED dark strip (removed mobile backdrop-blur for 60fps scrolling) */}
      <div className="mx-auto max-w-[1320px] px-5 pb-12 md:px-10">
        <div className="vt-panel overflow-hidden rounded-2xl px-6 py-7 lg:backdrop-blur-md shadow-[0_0_40px_rgba(20,91,255,0.16)] md:px-10">
          <div
            className="pointer-events-none absolute -top-6 right-[8%] h-40 w-24 -skew-x-[20deg] opacity-25"
            style={{
              background:
                'linear-gradient(180deg, rgba(40,123,255,0.75) 0%, transparent 100%)',
            }}
            aria-hidden="true"
          />
          <div className="vt-torn-corner" aria-hidden="true" />
          <SparkleStar className="hidden md:block absolute -top-2.5 left-12 w-4 h-4 opacity-90" />
          <SparkleStar className="hidden md:block absolute -bottom-2.5 right-16 w-3.5 h-3.5 opacity-80" />

          <div className="relative z-10 flex flex-col items-center justify-between gap-6 lg:flex-row">
            <div className="flex items-center gap-4">
              <span className="text-xs font-semibold tracking-[0.28em] text-[#A5A5A5] uppercase whitespace-nowrap">
                STAY CONNECTED
              </span>
              <span className="hidden sm:block h-px w-12 bg-white/20" aria-hidden="true" />
            </div>

            {/* 5 glossy colored icons in Instagram-first order */}
            <div className="flex flex-wrap items-center justify-center gap-3.5 sm:gap-5">
              {socials.map((item) => {
                const configured = hasConfiguredValue(item.url);
                if (configured) {
                  return (
                    <a
                      key={item.name}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Follow Versee Tirtho on ${item.name}`}
                      className="vt-btn-outline-glow group relative flex h-12 w-12 items-center justify-center rounded-xl border border-white/15 bg-[#08090E] p-1.5 hover:-translate-y-0.5"
                    >
                      {item.icon}
                    </a>
                  );
                }

                return (
                  <Link
                    key={item.name}
                    to={item.platformRoute}
                    aria-label={`${item.name} solutions & updates`}
                    title={`${item.name} Solutions`}
                    className="vt-btn-outline-glow group relative flex h-12 w-12 items-center justify-center rounded-xl border border-white/15 bg-[#08090E] p-1.5 hover:-translate-y-0.5"
                  >
                    {item.icon}
                  </Link>
                );
              })}
            </div>

            <div className="flex items-center gap-3">
              <div className="relative">
                <span className="font-script text-2xl sm:text-3xl text-white tracking-wide">
                  Follow Me Everywhere!
                </span>
                <span
                  className="block h-[2.5px] w-full -rotate-1 rounded-full bg-[#145BFF]"
                  aria-hidden="true"
                />
              </div>
              <PaperPlaneDoodle className="w-6 h-6 shrink-0 vt-icon-loop" />
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-6 border-t border-white/10 pt-8 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-2.5">
            <VerseeMonogram className="h-6 w-9" />
            <span className="text-sm font-bold tracking-tight text-white">VERSEE TIRTHO</span>
          </div>

          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-[#A5A5A5]"
          >
            <Link to="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <Link to="/about" className="hover:text-white transition-colors">
              About
            </Link>
            <Link to="/support" className="hover:text-white transition-colors">
              Solutions
            </Link>
            <Link to="/platforms" className="hover:text-white transition-colors">
              Platforms
            </Link>
            <Link to="/faq" className="hover:text-white transition-colors">
              FAQ
            </Link>
            <Link to="/contact" className="hover:text-white transition-colors">
              Contact
            </Link>
            <Link to="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
          </nav>
        </div>

        <div className="mt-6 flex flex-col gap-3 border-t border-white/5 pt-6 text-xs text-[#A5A5A5] md:flex-row md:items-center md:justify-between">
          <p>© 2026 Versee Tirtho. All Rights Reserved.</p>
          <p className="max-w-2xl leading-relaxed text-[#A5A5A5]/85">
            Versee Tirtho is an independent digital guidance service and is not affiliated with,
            endorsed by, or officially supported by Meta, TikTok, Google, YouTube, or Snap Inc.
          </p>
        </div>
      </div>
    </footer>
  );
}
