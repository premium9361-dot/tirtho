import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, Sparkles } from 'lucide-react';
import {
  HandDrawnArrow,
  HandDrawnCrown,
  SparkleStar,
} from '../icons/PlatformIcons';
import { shouldPlaySnakeIntro } from '../layout/LogoIntroOverlay';
import { smoothScrollToElement } from '../layout/SmoothScroll';

export function HeroSection() {
  const [entered, setEntered] = useState(
    () => typeof window === 'undefined' || !shouldPlaySnakeIntro() || Boolean(window.__vtIntroRevealed)
  );

  useEffect(() => {
    if (entered) return;
    const onReveal = () => setEntered(true);
    window.addEventListener('vt-intro-reveal', onReveal);
    const safety = window.setTimeout(() => setEntered(true), 1500);
    return () => {
      window.removeEventListener('vt-intro-reveal', onReveal);
      window.clearTimeout(safety);
    };
  }, [entered]);

  const scrollToPlatforms = () => {
    const el = document.getElementById('platforms-section');
    if (el) {
      smoothScrollToElement(el);
    }
  };

  const easeWelcome: [number, number, number, number] = [0.16, 1, 0.3, 1];

  return (
    <section className="relative -mt-[70px] pt-[74px] pb-14 sm:pt-[88px] md:-mt-[76px] md:pt-[108px] md:pb-28 overflow-hidden bg-[#050505]">
      {/* Exact 1st-page background image with subtle welcome reveal scale */}
      <motion.div
        initial={{ opacity: 0.45, scale: 1.05 }}
        animate={entered ? { opacity: 1, scale: 1 } : { opacity: 0.45, scale: 1.05 }}
        transition={{ duration: 1.05, ease: easeWelcome }}
        className="pointer-events-none absolute inset-0 z-0 bg-[#050505]"
        aria-hidden="true"
      >
        <img
          src="/assets/aistudio/file_0000000010d08211950a5ccacff82665_bc399493.png"
          alt=""
          className="h-full w-full object-cover object-center select-none"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(5,5,5,0.44) 0%, rgba(5,5,5,0.16) 44%, rgba(5,5,5,0.02) 100%)',
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-10"
          style={{
            background: 'linear-gradient(to bottom, transparent 0%, #050505 100%)',
          }}
        />
      </motion.div>

      <div className="relative z-10 mx-auto max-w-[1360px] px-5 md:px-10">
        <div className="relative grid grid-cols-1 items-center gap-5 sm:gap-8 lg:grid-cols-12 lg:gap-6">
          {/* Left vertical Scroll Down indicator */}
          <motion.div
            initial={{ opacity: 0, x: -12 }}
            animate={entered ? { opacity: 1, x: 0 } : { opacity: 0, x: -12 }}
            transition={{ duration: 0.65, delay: 0.65, ease: easeWelcome }}
            className="hidden xl:flex flex-col items-center gap-3 absolute -left-3 top-1/2 -translate-y-1/2 z-20"
          >
            <span className="h-12 w-px bg-white/30" aria-hidden="true" />
            <button
              type="button"
              onClick={scrollToPlatforms}
              aria-label="Scroll down to platforms"
              className="flex flex-col items-center gap-2 text-[11px] font-medium tracking-[0.22em] text-[#A5A5A5] hover:text-white transition-colors cursor-pointer"
            >
              <span className="[writing-mode:vertical-rl] rotate-180 uppercase">Scroll Down</span>
              <span className="mt-1 flex h-6 w-4 items-start justify-center rounded-full border border-[#287BFF]/60 p-1">
                <span className="h-1.5 w-0.5 rounded-full bg-[#287BFF] vt-icon-loop" />
              </span>
            </button>
          </motion.div>

          {/* LEFT SIDE (Desktop) / BELOW PORTRAIT (Mobile): Choreographed Welcome Typography & CTAs */}
          <div className="order-2 lg:order-1 lg:col-span-6 xl:pl-8 relative z-10">
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={entered ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
              transition={{ duration: 0.55, delay: 0.06, ease: easeWelcome }}
              className="text-[10px] sm:text-xs font-semibold tracking-[0.24em] text-[#A5A5A5] uppercase mb-3 sm:mb-5"
            >
              DIGITAL CREATOR • TECH ENTHUSIAST • PROBLEM SOLVER
            </motion.p>

            <div className="relative">
              <motion.div
                initial={{ opacity: 0, rotate: -18, scale: 0.7 }}
                animate={
                  entered
                    ? { opacity: 1, rotate: 8, scale: 1 }
                    : { opacity: 0, rotate: -18, scale: 0.7 }
                }
                transition={{ duration: 0.65, delay: 0.44, ease: easeWelcome }}
                className="hidden sm:block absolute -top-7 right-6 md:right-16 pointer-events-none"
              >
                <HandDrawnCrown className="w-11 h-9 opacity-95 vt-icon-loop" />
              </motion.div>

              <h1 className="text-[clamp(2.15rem,4.5vw,4rem)] font-extrabold leading-[1.04] tracking-tight text-white [text-wrap:balance]">
                <motion.span
                  initial={{ opacity: 0, y: 24 }}
                  animate={entered ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
                  transition={{ duration: 0.6, delay: 0.14, ease: easeWelcome }}
                  className="block"
                >
                  Your Digital World.
                </motion.span>
                <motion.span
                  initial={{ opacity: 0, y: 24 }}
                  animate={entered ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
                  transition={{ duration: 0.6, delay: 0.24, ease: easeWelcome }}
                  className="block"
                >
                  Your Problems.
                </motion.span>
                <span className="relative inline-block w-fit mt-1 -rotate-1 pb-2">
                  <motion.span
                    initial={{ clipPath: 'inset(-18% 100% -22% -4%)' }}
                    animate={
                      entered
                        ? { clipPath: 'inset(-18% -6% -22% -4%)' }
                        : { clipPath: 'inset(-18% 100% -22% -4%)' }
                    }
                    transition={{ duration: 1.35, delay: 0.36, ease: [0.35, 0.1, 0.25, 1] }}
                    className="font-script block text-[clamp(2.85rem,5.8vw,5.1rem)] font-bold text-[#145BFF] leading-[0.98] pr-2 drop-shadow-[0_0_24px_rgba(20,91,255,0.55)]"
                  >
                    Our Solutions.
                  </motion.span>

                  {/* Animated hand-drawn underline finishing right after the pencil stroke */}
                  <svg
                    viewBox="0 0 340 18"
                    fill="none"
                    className="pointer-events-none absolute -bottom-0.5 left-1 w-[96%] h-3 sm:h-4 overflow-visible"
                    aria-hidden="true"
                  >
                    <motion.path
                      d="M4 11 C88 4, 210 15, 334 6"
                      stroke="#287BFF"
                      strokeWidth="3.2"
                      strokeLinecap="round"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={
                        entered
                          ? { pathLength: 1, opacity: [0, 1, 0.92] }
                          : { pathLength: 0, opacity: 0 }
                      }
                      transition={{ duration: 0.55, delay: 1.65, ease: 'easeOut' }}
                    />
                  </svg>

                  {/* Travelling pencil stylus nib synchronized to the leading ink edge */}
                  <motion.span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-[14px] sm:bottom-[20px] z-30 -translate-x-[5px]"
                    initial={{ left: '0%', opacity: 0, y: 0, rotate: -10 }}
                    animate={
                      entered
                        ? {
                            left: '100%',
                            y: [0, -8, 3, -9, 2, -7, -14],
                            rotate: [-10, -4, -12, -3, -11, -5, -18],
                            opacity: [0, 1, 1, 1, 1, 1, 0],
                          }
                        : { left: '0%', opacity: 0 }
                    }
                    transition={{
                      left: { duration: 1.35, delay: 0.36, ease: [0.35, 0.1, 0.25, 1] },
                      y: { duration: 1.35, delay: 0.36, times: [0, 0.16, 0.34, 0.52, 0.72, 0.88, 1] },
                      rotate: { duration: 1.35, delay: 0.36, times: [0, 0.16, 0.34, 0.52, 0.72, 0.88, 1] },
                      opacity: { duration: 1.38, delay: 0.34, times: [0, 0.08, 0.25, 0.55, 0.8, 0.92, 1] },
                    }}
                  >
                    <svg
                      width="36"
                      height="36"
                      viewBox="0 0 36 36"
                      fill="none"
                      className="w-8 h-8 sm:w-10 sm:h-10 drop-shadow-[0_0_14px_rgba(40,123,255,0.95)]"
                    >
                      {/* Glowing writing spark at the pencil tip */}
                      <circle cx="5" cy="31" r="3" fill="#93C5FD" />
                      {/* Pencil body */}
                      <path
                        d="M7 29L10.5 20.5L26.5 4.5C27.9 3.1 30.1 3.1 31.5 4.5C32.9 5.9 32.9 8.1 31.5 9.5L15.5 25.5L7 29Z"
                        fill="#0E296B"
                        stroke="#FFFFFF"
                        strokeWidth="2"
                        strokeLinejoin="round"
                      />
                      {/* Wood cone & ferrule accent */}
                      <path
                        d="M10.5 20.5L15.5 25.5"
                        stroke="#38BDF8"
                        strokeWidth="1.9"
                        strokeLinecap="round"
                      />
                      <path
                        d="M23.5 7.5L28.5 12.5"
                        stroke="#287BFF"
                        strokeWidth="1.9"
                        strokeLinecap="round"
                      />
                    </svg>
                  </motion.span>
                </span>
              </h1>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={entered ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
              transition={{ duration: 0.58, delay: 0.44, ease: easeWelcome }}
              className="font-script mt-3 sm:mt-4 text-2xl sm:text-3xl text-white/95 tracking-wide"
            >
              Connect. &nbsp;Discover. &nbsp;Resolve.
            </motion.p>

            {/* Primary & Secondary CTAs (button:nth-of-type(1) is Focus Mode Selector 3) */}
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={
                entered ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 20, scale: 0.96 }
              }
              transition={{ duration: 0.6, delay: 0.54, ease: easeWelcome }}
              className="mt-5 sm:mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4"
            >
              <button
                type="button"
                onClick={scrollToPlatforms}
                className="vt-btn-premium group inline-flex items-center justify-center gap-3.5 rounded-full pl-5 pr-2 py-2 text-sm font-bold tracking-wide text-white whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#287BFF]"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#287BFF]/25 text-[#93C5FD] transition-transform duration-300 group-hover:rotate-12">
                  <Sparkles className="w-3.5 h-3.5 vt-star-twinkle" />
                </span>
                <span className="bg-gradient-to-r from-white via-[#E0EEFF] to-white bg-clip-text text-transparent">
                  Explore Solutions
                </span>
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#38BDF8] via-[#145BFF] to-[#0E3FE6] text-white shadow-[0_0_20px_rgba(40,123,255,0.85)] transition-transform duration-200 group-hover:translate-x-1">
                  <ArrowRight className="w-4 h-4 text-white" />
                </span>
              </button>

              <Link
                to="/support"
                className="vt-btn-outline-glow inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-[#07090F]/92 px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#145BFF]/15 whitespace-nowrap shrink-0"
              >
                <span>Get Assistance</span>
                <ArrowRight className="w-4 h-4 text-[#287BFF]" />
              </Link>
            </motion.div>
          </div>

          {/* RIGHT SIDE (Desktop) / TOP UPFRONT (Mobile): Portrait + Polaroid + Twinkling Stars */}
          <div className="order-1 lg:order-2 lg:col-span-6 relative flex items-center justify-center min-h-[250px] sm:min-h-[420px] lg:min-h-[560px]">
            <motion.div
              initial={{ opacity: 0, scale: 0.88 }}
              animate={entered ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.88 }}
              transition={{ duration: 0.65, delay: 0.56, ease: easeWelcome }}
              className="hidden sm:block absolute top-6 right-[26%] z-20 pointer-events-none"
            >
              <HandDrawnArrow className="w-24 h-20 opacity-90" />
            </motion.div>

            {/* Twinkling stars ("mit mit") staggered across the hero sky */}
            <div className="absolute top-8 left-3 sm:top-12 sm:left-10 z-20 vt-star-twinkle-fast pointer-events-none">
              <SparkleStar className="w-4 h-4 sm:w-5 sm:h-5 drop-shadow-[0_0_10px_rgba(40,123,255,0.9)]" />
            </div>
            <div
              className="absolute bottom-16 left-5 sm:bottom-24 sm:left-14 z-20 vt-star-twinkle pointer-events-none"
              style={{ animationDelay: '0.7s' }}
            >
              <SparkleStar className="w-3.5 h-3.5 sm:w-4 sm:h-4 drop-shadow-[0_0_8px_rgba(255,255,255,0.85)]" />
            </div>
            <div
              className="absolute top-1/2 right-1/3 z-20 vt-star-twinkle-slow pointer-events-none"
              style={{ animationDelay: '1.3s' }}
            >
              <SparkleStar className="w-4 h-4 drop-shadow-[0_0_10px_rgba(40,123,255,0.9)]" />
            </div>
            <div
              className="absolute top-4 right-10 sm:top-10 sm:right-20 z-20 vt-star-twinkle-fast pointer-events-none"
              style={{ animationDelay: '0.4s' }}
            >
              <SparkleStar className="w-3 h-3 sm:w-4 sm:h-4 drop-shadow-[0_0_8px_rgba(147,197,253,0.9)]" />
            </div>
            <div
              className="hidden sm:block absolute bottom-10 right-16 z-20 vt-star-twinkle pointer-events-none"
              style={{ animationDelay: '1.6s' }}
            >
              <SparkleStar className="w-3.5 h-3.5 drop-shadow-[0_0_10px_rgba(40,123,255,0.9)]" />
            </div>
            <div
              className="hidden md:block absolute top-[28%] left-2 z-20 vt-star-twinkle-slow pointer-events-none"
              style={{ animationDelay: '0.9s' }}
            >
              <SparkleStar className="w-2.5 h-2.5 drop-shadow-[0_0_6px_rgba(255,255,255,0.9)]" />
            </div>

            {/* Main Hero Portrait with smooth Welcome reveal */}
            <motion.div
              initial={{ opacity: 0, y: 28, scale: 0.94 }}
              animate={
                entered ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 28, scale: 0.94 }
              }
              transition={{ duration: 0.72, delay: 0.18, ease: easeWelcome }}
              className="relative z-10 w-[200px] sm:w-[330px] md:w-[400px] -ml-10 sm:-ml-12 lg:-ml-16"
            >
              <div className="relative overflow-hidden hero-portrait-mask">
                <img
                  src="/assets/versee-portrait.png"
                  alt="Portrait of Versee Tirtho holding his smartphone in a red plaid shirt"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-cover select-none"
                />
              </div>
            </motion.div>

            {/* Secondary Tilted Polaroid Photograph */}
            <motion.div
              initial={{ opacity: 0, rotate: -18, x: 26, scale: 0.9 }}
              animate={
                entered
                  ? { opacity: 1, rotate: -8, x: 0, scale: 1 }
                  : { opacity: 0, rotate: -18, x: 26, scale: 0.9 }
              }
              transition={{ duration: 0.72, delay: 0.4, ease: easeWelcome }}
              className="absolute right-2 sm:right-0 md:-right-2 bottom-2 sm:bottom-auto sm:top-[22%] z-20 w-[98px] sm:w-[165px] md:w-[205px] rounded-[4px] bg-[#F4F3EE] p-1.5 sm:p-2.5 pb-2 sm:pb-4 shadow-[0_18px_36px_rgba(0,0,0,0.82)] transition-transform duration-300 hover:-rotate-3 hover:scale-[1.03]"
            >
              <div
                className="absolute -top-2 right-2 sm:-top-3 sm:right-3 h-3.5 w-9 sm:h-5 sm:w-14 rotate-[26deg] bg-[#145BFF]/90 shadow-sm"
                aria-hidden="true"
              />
              <div className="overflow-hidden bg-[#101014] aspect-square">
                <img
                  src="/assets/versee-polaroid-photo.png"
                  alt="Candid close-up Polaroid of Versee Tirtho wearing glasses"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
              <p className="font-script mt-1 sm:mt-2.5 text-center text-xs sm:text-lg md:text-xl font-bold text-[#101014] leading-none">
                Just a dreamer... :)
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
