import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';

declare global {
  interface Window {
    __vtIntroRevealed?: boolean;
  }
}

export function shouldPlaySnakeIntro(): boolean {
  if (typeof window === 'undefined') return false;
  if (window.__vtIntroRevealed) return false;
  const params = new URLSearchParams(window.location.search);
  if (params.get('autostart') === '1' || params.get('skipIntro') === '1') return false;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  return window.location.pathname === '/';
}

/**
 * 2.2-second VT Snake Logo Reveal Intro:
 * Traces the user's VT monogram like a glowing snake from start point to end (0.0s - 1.25s),
 * emits 'vt-intro-reveal' so the welcome stage animates forward as the curtain parts,
 * and glides smoothly into the top-left header logo corner at 2.2s.
 */
export function LogoIntroOverlay() {
  const location = useLocation();
  const [visible, setVisible] = useState(() => shouldPlaySnakeIntro());

  const [phase, setPhase] = useState<'trace' | 'fly' | 'done'>('trace');
  const [targetDelta, setTargetDelta] = useState({ x: -580, y: -390, scale: 0.16 });

  useEffect(() => {
    if (!visible) {
      document.body.dataset.introState = 'done';
      if (typeof window !== 'undefined') {
        window.__vtIntroRevealed = true;
      }
      return;
    }

    document.body.dataset.introState = 'playing';

    const measureTarget = () => {
      const targetEl = document.getElementById('vt-header-logo-target');
      if (targetEl) {
        const rect = targetEl.getBoundingClientRect();
        const centerTargetX = rect.left + rect.width / 2;
        const centerTargetY = rect.top + rect.height / 2;
        const viewportCenterX = window.innerWidth / 2;
        const viewportCenterY = window.innerHeight / 2;
        const baseWidth = window.innerWidth < 640 ? 200 : 280;
        const scale = Math.max(0.14, Math.min(0.28, rect.width / baseWidth));
        setTargetDelta({
          x: centerTargetX - viewportCenterX,
          y: centerTargetY - viewportCenterY,
          scale,
        });
      }
    };

    measureTarget();

    // 1.25s: snake draw finishes -> part curtain & trigger synchronized welcome hero entrance
    const flyTimer = window.setTimeout(() => {
      measureTarget();
      window.__vtIntroRevealed = true;
      window.dispatchEvent(new CustomEvent('vt-intro-reveal'));
      setPhase('fly');
    }, 1250);

    // 2.20s: lands cleanly in header corner and releases page
    const doneTimer = window.setTimeout(() => {
      setPhase('done');
      setVisible(false);
      document.body.dataset.introState = 'done';
    }, 2200);

    return () => {
      window.clearTimeout(flyTimer);
      window.clearTimeout(doneTimer);
    };
  }, [visible, location.pathname]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="vt-snake-intro"
          initial={{ opacity: 1 }}
          animate={{ opacity: phase === 'fly' ? 0 : 1 }}
          transition={
            phase === 'fly'
              ? { duration: 0.72, delay: 0.24, ease: [0.22, 1, 0.36, 1] }
              : { duration: 0.2 }
          }
          className="pointer-events-none fixed inset-0 z-[100] flex items-center justify-center bg-[#050505]"
          aria-hidden="true"
        >
          {/* Ambient cobalt aura */}
          <motion.div
            initial={{ opacity: 0.2, scale: 0.85 }}
            animate={{
              opacity: phase === 'fly' ? 0 : 0.75,
              scale: phase === 'fly' ? 0.4 : 1.08,
            }}
            transition={{ duration: 0.95, ease: 'easeOut' }}
            className="absolute h-64 w-64 rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(20,91,255,0.34) 0%, rgba(20,91,255,0.06) 55%, transparent 75%)',
            }}
          />

          {/* Centered VT logo container that traces like a snake then lands on #vt-header-logo-target at 2.2s */}
          <motion.div
            initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
            animate={
              phase === 'fly'
                ? {
                    x: targetDelta.x,
                    y: targetDelta.y,
                    scale: targetDelta.scale,
                    opacity: 1,
                  }
                : { x: 0, y: 0, scale: 1, opacity: 1 }
            }
            transition={{
              duration: 0.92,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative flex items-center justify-center w-[200px] sm:w-[280px] aspect-[1.74/1]"
            style={{ willChange: 'transform, opacity' }}
          >
            {/* Snake Path Drawing Layer matching exact VT geometry */}
            <svg
              viewBox="0 0 855 491"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="absolute inset-0 h-full w-full overflow-visible"
            >
              <defs>
                <linearGradient id="vt-snake-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="65%" stopColor="#82B6FF" />
                  <stop offset="100%" stopColor="#145BFF" />
                </linearGradient>
              </defs>

              {/* Snake Stroke 1: V left upper corner down to tip and diagonally up */}
              <motion.path
                d="M78 48 L382 430 L570 198"
                stroke="url(#vt-snake-grad)"
                strokeWidth="44"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0, opacity: 1 }}
                animate={{ pathLength: 1, opacity: phase === 'fly' ? 0 : 1 }}
                transition={{
                  pathLength: { duration: 0.72, ease: [0.42, 0, 0.2, 1] },
                  opacity: { duration: 0.28 },
                }}
              />

              {/* Snake Stroke 2: Sweeping inner T blade arcing across to sharp right tip */}
              <motion.path
                d="M312 222 C376 144 414 58 468 58 L774 58"
                stroke="url(#vt-snake-grad)"
                strokeWidth="42"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0, opacity: 1 }}
                animate={{ pathLength: 1, opacity: phase === 'fly' ? 0 : 1 }}
                transition={{
                  pathLength: { duration: 0.68, delay: 0.42, ease: [0.22, 1, 0.36, 1] },
                  opacity: { duration: 0.28 },
                }}
              />
            </svg>

            {/* User's Exact VT Logo Image cross-fading to crisp 100% solid */}
            <motion.img
              src="/assets/icons/vt-logo.png"
              alt="Versee Tirtho"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.42, delay: 0.85, ease: 'easeOut' }}
              className="relative z-10 h-full w-full object-contain drop-shadow-[0_0_24px_rgba(40,123,255,0.55)]"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
