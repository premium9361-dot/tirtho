import React from 'react';
import { SparkleStar } from '../icons/PlatformIcons';

const DUST_PARTICLES = [
  { left: '6%', top: '16%', size: 2.5, blue: false, delay: '0s', duration: '2.6s' },
  { left: '14%', top: '44%', size: 2, blue: true, delay: '0.7s', duration: '3.1s' },
  { left: '24%', top: '76%', size: 3, blue: true, delay: '1.2s', duration: '2.4s' },
  { left: '36%', top: '18%', size: 2, blue: false, delay: '1.9s', duration: '3.4s' },
  { left: '49%', top: '34%', size: 2.5, blue: true, delay: '0.3s', duration: '2.9s' },
  { left: '62%', top: '19%', size: 3, blue: true, delay: '1.5s', duration: '2.7s' },
  { left: '72%', top: '58%', size: 2, blue: false, delay: '2.1s', duration: '3.5s' },
  { left: '84%', top: '26%', size: 2.5, blue: true, delay: '0.9s', duration: '2.5s' },
  { left: '91%', top: '68%', size: 3, blue: false, delay: '1.7s', duration: '3.0s' },
  { left: '19%', top: '89%', size: 2.5, blue: true, delay: '2.4s', duration: '2.8s' },
  { left: '54%', top: '82%', size: 2, blue: false, delay: '0.5s', duration: '3.2s' },
  { left: '78%', top: '88%', size: 2.5, blue: true, delay: '1.4s', duration: '2.6s' },
];

const TWINKLE_GLOW_STARS = [
  { left: '9%', top: '28%', sizeClass: 'w-3 h-3', speedClass: 'vt-star-twinkle-fast', delay: '0.2s' },
  { left: '44%', top: '14%', sizeClass: 'w-2.5 h-2.5', speedClass: 'vt-star-twinkle-slow', delay: '1.1s' },
  { left: '79%', top: '36%', sizeClass: 'w-3.5 h-3.5', speedClass: 'vt-star-twinkle', delay: '0.6s' },
  { left: '88%', top: '78%', sizeClass: 'w-3 h-3', speedClass: 'vt-star-twinkle-fast', delay: '1.7s' },
];

export function BackgroundCanvas() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#050505]"
      style={{ transform: 'translateZ(0)' }}
      aria-hidden="true"
    >
      {/* Seamless lower-pages & inner-pages brush-stroke background */}
      <div
        className="absolute inset-0 opacity-[0.44]"
        style={{
          WebkitMaskImage:
            'radial-gradient(ellipse 92% 86% at 50% 50%, rgba(0,0,0,1) 24%, rgba(0,0,0,0.72) 60%, rgba(0,0,0,0) 98%)',
          maskImage:
            'radial-gradient(ellipse 92% 86% at 50% 50%, rgba(0,0,0,1) 24%, rgba(0,0,0,0.72) 60%, rgba(0,0,0,0) 98%)',
        }}
      >
        <img
          src="/assets/aistudio/6c3825119a854415addb88490edf5d11_3ca55c4e.jpg"
          alt=""
          className="absolute inset-y-0 left-0 h-full w-full lg:w-[68%] object-cover object-center select-none"
          style={{
            WebkitMaskImage:
              'linear-gradient(90deg, transparent 0%, #000 18%, #000 68%, transparent 100%)',
            maskImage:
              'linear-gradient(90deg, transparent 0%, #000 18%, #000 68%, transparent 100%)',
          }}
        />
        <img
          src="/assets/aistudio/6c3825119a854415addb88490edf5d11_3ca55c4e.jpg"
          alt=""
          className="hidden lg:block absolute inset-y-0 right-0 h-full w-[68%] rotate-180 object-cover object-center select-none"
          style={{
            WebkitMaskImage:
              'linear-gradient(90deg, transparent 0%, #000 32%, #000 84%, transparent 100%)',
            maskImage:
              'linear-gradient(90deg, transparent 0%, #000 32%, #000 84%, transparent 100%)',
          }}
        />
      </div>

      {/* Smooth 4-edge obsidian vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 84% 78% at 50% 48%, rgba(5,5,5,0.52) 0%, rgba(5,5,5,0.74) 68%, rgba(5,5,5,0.96) 100%)',
        }}
      />
      <div
        className="absolute inset-x-0 top-0 h-32"
        style={{
          background: 'linear-gradient(to bottom, #050505 0%, transparent 100%)',
        }}
      />
      <div
        className="absolute inset-x-0 bottom-0 h-32"
        style={{
          background: 'linear-gradient(to top, #050505 0%, transparent 100%)',
        }}
      />

      {/* GPU-composited twinkling ambient starfield */}
      <div>
        {DUST_PARTICLES.map((p, idx) => (
          <span
            key={idx}
            className={`animate-float-slow absolute rounded-full ${
              p.blue
                ? 'bg-[#68A8FF] shadow-[0_0_8px_rgba(40,123,255,0.9)]'
                : 'bg-white shadow-[0_0_6px_rgba(255,255,255,0.75)]'
            }`}
            style={{
              left: p.left,
              top: p.top,
              width: `${p.size}px`,
              height: `${p.size}px`,
              animationDelay: p.delay,
              animationDuration: p.duration,
            }}
          />
        ))}

        {TWINKLE_GLOW_STARS.map((star, idx) => (
          <div
            key={`star-${idx}`}
            className={`hidden sm:block absolute ${star.speedClass}`}
            style={{ left: star.left, top: star.top, animationDelay: star.delay }}
          >
            <SparkleStar className={star.sizeClass} />
          </div>
        ))}
      </div>
    </div>
  );
}
