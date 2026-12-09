import React from 'react';
import { Sparkles } from 'lucide-react';
import type { PlatformId } from '../../data/platforms';

export function VerseeMonogram({ className = 'w-9 h-6' }: { className?: string }) {
  return (
    <img
      src="/assets/icons/vt-logo.png"
      alt="Versee Tirtho VT Monogram"
      className={`object-contain select-none ${className}`}
      draggable={false}
    />
  );
}

export function HandDrawnCrown({ className = 'w-11 h-9' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M8 34L12 14L24 25L34 8L43 25L55 15L50 36C37 33 21 33 8 34Z"
        stroke="#FFFFFF"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M11 41C24 39 38 39 51 42"
        stroke="#287BFF"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function HandDrawnArrow({ className = 'w-24 h-20' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 90"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 16C48 2 96 14 102 44C106 64 80 74 58 76"
        stroke="#FFFFFF"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <path
        d="M68 68L56 76.5L69 83"
        stroke="#287BFF"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SparkleStar({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 1L14.4 9.6L23 12L14.4 14.4L12 23L9.6 14.4L1 12L9.6 9.6L12 1Z"
        fill="#287BFF"
      />
    </svg>
  );
}

export function PaperPlaneDoodle({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M25 4L3 13L11.5 16.5L15 25L25 4Z"
        stroke="#287BFF"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <path d="M25 4L11.5 16.5" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function InstagramIcon({ className = 'w-7 h-7' }: { className?: string }) {
  return (
    <img
      src="/assets/icons/instagram.png"
      alt=""
      aria-hidden="true"
      draggable={false}
      className={`rounded-xl object-contain select-none ${className}`}
    />
  );
}

export function TikTokIcon({ className = 'w-7 h-7' }: { className?: string }) {
  return (
    <img
      src="/assets/icons/tiktok.png"
      alt=""
      aria-hidden="true"
      draggable={false}
      className={`rounded-xl object-contain select-none ${className}`}
    />
  );
}

export function FacebookIcon({ className = 'w-7 h-7' }: { className?: string }) {
  return (
    <img
      src="/assets/icons/facebook.png"
      alt=""
      aria-hidden="true"
      draggable={false}
      className={`rounded-xl object-contain select-none ${className}`}
    />
  );
}

export function YouTubeIcon({ className = 'w-7 h-7' }: { className?: string }) {
  return (
    <img
      src="/assets/icons/youtube.png"
      alt=""
      aria-hidden="true"
      draggable={false}
      className={`rounded-xl object-contain select-none ${className}`}
    />
  );
}

export function SnapchatIcon({ className = 'w-7 h-7' }: { className?: string }) {
  return (
    <img
      src="/assets/icons/snapchat.png"
      alt=""
      aria-hidden="true"
      draggable={false}
      className={`rounded-xl object-contain select-none ${className}`}
    />
  );
}

export function WhatsAppIcon({ className = 'w-7 h-7' }: { className?: string }) {
  return (
    <img
      src="/assets/icons/whatsapp.png"
      alt=""
      aria-hidden="true"
      draggable={false}
      className={`rounded-xl object-contain select-none ${className}`}
    />
  );
}

export function PlatformBrandIcon({
  platformId,
  className = 'w-8 h-8',
  animateLoop = false,
  loopIndex = 0,
}: {
  platformId: PlatformId;
  className?: string;
  animateLoop?: boolean;
  loopIndex?: number;
}) {
  const delayClass = animateLoop
    ? `vt-icon-loop vt-icon-loop-delay-${loopIndex % 5}`
    : '';
  const merged = `${className} ${delayClass}`.trim();

  switch (String(platformId).toLowerCase()) {
    case 'instagram':
      return <InstagramIcon className={merged} />;
    case 'facebook':
      return <FacebookIcon className={merged} />;
    case 'tiktok':
      return <TikTokIcon className={merged} />;
    case 'youtube':
      return <YouTubeIcon className={merged} />;
    case 'snapchat':
      return <SnapchatIcon className={merged} />;
    default:
      return (
        <span
          className={`inline-flex items-center justify-center rounded-xl bg-gradient-to-br from-[#145BFF] via-[#287BFF] to-[#7C3AED] text-white shadow-[0_0_16px_rgba(20,91,255,0.45)] ${merged}`}
          aria-hidden="true"
        >
          <Sparkles className="w-1/2 h-1/2 text-white" />
        </span>
      );
  }
}
