import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, ShieldAlert } from 'lucide-react';
import { useCatalog } from '../../context/CatalogContext';
import type { PlatformConfig } from '../../data/platforms';
import { InstagramIcon, PlatformBrandIcon } from '../icons/PlatformIcons';

function PlatformCard({ platform, index }: { platform: PlatformConfig; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.06, 0.24) }}
      className="h-full"
    >
      <Link
        to={`/platforms/${platform.id}`}
        className="vt-panel-interactive group flex h-full flex-col justify-between overflow-hidden rounded-2xl p-6 hover:-translate-y-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#145BFF]"
      >
        <div
          className="pointer-events-none absolute -top-6 right-5 h-32 w-14 -skew-x-[20deg] opacity-25 transition-opacity duration-300 group-hover:opacity-60"
          style={{
            background:
              'linear-gradient(180deg, rgba(40,123,255,0.85) 0%, rgba(20,91,255,0.18) 65%, transparent 100%)',
          }}
          aria-hidden="true"
        />
        <div
          className={
            index % 2 === 0
              ? 'vt-torn-corner-blue transition-opacity duration-300 group-hover:opacity-65'
              : 'vt-torn-corner transition-opacity duration-300 group-hover:opacity-65'
          }
          aria-hidden="true"
        />

        <div className="relative z-10">
          <div className="flex items-start justify-between gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-[#050505]/95 p-1.5 transition-transform duration-200 group-hover:scale-110 group-hover:border-[#287BFF]/70 shadow-[0_0_20px_rgba(20,91,255,0.2)]">
              <PlatformBrandIcon
                platformId={platform.iconKey || platform.id}
                animateLoop
                loopIndex={index}
                className="w-10 h-10"
              />
            </div>

            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#287BFF]/35 bg-[#145BFF]/10 text-[#287BFF] transition-all duration-200 group-hover:translate-x-1 group-hover:border-[#145BFF] group-hover:bg-[#145BFF] group-hover:text-white">
              <ArrowRight className="w-4 h-4" />
            </span>
          </div>

          <h3 className="mt-6 text-xl font-bold tracking-tight text-white">{platform.name}</h3>
          <p className="mt-1 text-xs font-medium text-[#287BFF]">{platform.tagline}</p>
          <p className="mt-3 text-sm leading-relaxed text-[#A5A5A5]">{platform.description}</p>
        </div>

        <div className="relative z-10 mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-xs text-[#A5A5A5]">
          <span className="tabular-nums">{platform.problems.length} issue categories</span>
          <span className="font-semibold text-white transition-colors group-hover:text-[#287BFF]">
            Select issues
          </span>
        </div>
      </Link>
    </motion.div>
  );
}

export function PlatformShowcase() {
  const { platforms } = useCatalog();

  return (
    <section id="platforms-section" className="relative z-10 py-16 md:py-24">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#050505] to-transparent"
        aria-hidden="true"
      />
      <div className="relative z-10 mx-auto max-w-[1360px] px-5 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <p className="text-xs font-semibold tracking-[0.22em] text-[#287BFF] uppercase">
              Platform Problem Centers
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-white [text-wrap:balance]">
              What&apos;s Troubling You?
            </h2>
            <p className="mt-3 max-w-xl text-base text-[#A5A5A5]">
              Choose your platform and find the right guidance for your problem.
            </p>
          </div>

          <Link
            to="/platforms"
            className="vt-btn-outline-glow inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0B0D14]/85 px-5 py-2.5 text-sm font-semibold text-white hover:text-white whitespace-nowrap shrink-0 self-start md:self-auto"
          >
            <span>View all platforms</span>
            <ArrowRight className="w-4 h-4 text-[#287BFF]" />
          </Link>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {platforms.map((platform, index) => (
            <PlatformCard key={platform.id} platform={platform} index={index} />
          ))}
        </div>

        {/* Dedicated Instagram Account Suspended Priority Solution Section */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="vt-slash-header mt-10 rounded-3xl p-6 sm:p-8 lg:p-10"
        >
          <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-start gap-4 sm:gap-5 max-w-3xl">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#E1306C]/45 bg-[#050505]/95 p-1.5 shadow-[0_0_24px_rgba(225,48,108,0.28)]">
                <InstagramIcon className="w-10 h-10 vt-icon-loop" />
              </div>

              <div>
                <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-[#FF5E99] uppercase">
                  <ShieldAlert className="w-4 h-4 text-[#FF5E99] vt-icon-loop" />
                  <span>Priority Solution</span>
                </div>
                <h3 className="mt-1.5 text-2xl sm:text-3xl font-extrabold tracking-tight text-white [text-wrap:balance]">
                  Instagram Account Suspended?
                </h3>
                <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#A5A5A5]">
                  Got a 180-day suspension warning, sudden policy disablement, or stuck selfie/ID
                  verification check on Instagram? Get step-by-step appeal preparation and direct
                  WhatsApp follow-up guidance before deadlines run out.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                to="/support?platform=Instagram&problem=Instagram%20Account%20Suspended"
                className="vt-btn-glow inline-flex items-center gap-2.5 rounded-full bg-[#145BFF] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#287BFF] whitespace-nowrap"
              >
                <span>Fix Suspended Instagram</span>
                <ArrowRight className="w-4 h-4 text-white" />
              </Link>
              <Link
                to="/platforms/instagram"
                className="vt-btn-outline-glow inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#050505]/85 px-5 py-3 text-sm font-medium text-white whitespace-nowrap"
              >
                <span>All Instagram Issues</span>
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
