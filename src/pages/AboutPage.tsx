import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, Compass, Lock, MessageSquare } from 'lucide-react';
import { SparkleStar } from '../components/icons/PlatformIcons';
import { SeoHead } from '../components/ui/SeoHead';

export function AboutPage() {
  return (
    <>
      <SeoHead
        title="About Versee Tirtho — Personal Digital Guidance"
        description="Learn about Versee Tirtho, an independent creator and digital support platform helping users navigate social media challenges across major networks."
      />

      <div className="relative z-10 mx-auto max-w-[1360px] px-5 py-12 md:px-10 md:py-20">
        <div className="vt-slash-header rounded-3xl p-6 sm:p-10 lg:p-12">
          <div className="relative z-10 grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-7"
            >
              <p className="text-xs font-semibold tracking-[0.22em] text-[#287BFF] uppercase">
                Personal Story &amp; Mission
              </p>
              <h1 className="mt-2 text-4xl sm:text-5xl font-extrabold tracking-tight text-white [text-wrap:balance]">
                Meet Versee Tirtho.
              </h1>
              <p className="font-script mt-3 text-3xl text-[#287BFF]">
                Your Digital Problems, Our Guidance.
              </p>
              <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#A5A5A5]">
                Behind every digital challenge is a person looking for the right direction. Versee
                Tirtho is focused on helping social media users understand common platform-related
                issues and navigate possible solutions through personalized guidance.
              </p>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#A5A5A5]">
                Social platforms change policies, security checkpoints, and creator rules constantly.
                When an account is unexpectedly suspended, restricted, or demonetized, finding clear
                next steps can feel overwhelming. This platform brings structured issue categories
                and human-centered guidance together in one calm, focused space.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/support"
                  className="vt-btn-glow inline-flex items-center gap-2 rounded-full bg-[#145BFF] px-7 py-3 text-sm font-semibold text-white hover:bg-[#287BFF]"
                >
                  <span>Submit Support Request</span>
                  <ArrowRight className="w-4 h-4 text-white" />
                </Link>
                <Link
                  to="/contact"
                  className="vt-btn-outline-glow inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#050505]/75 px-6 py-3 text-sm font-medium text-white"
                >
                  <span>Let&apos;s Connect</span>
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="lg:col-span-5 flex justify-center"
            >
              <div className="relative w-full max-w-[420px]">
                <div
                  className="absolute -inset-6 rounded-3xl pointer-events-none"
                  style={{
                    background:
                      'radial-gradient(circle at 50% 45%, rgba(20,91,255,0.24) 0%, transparent 68%)',
                  }}
                  aria-hidden="true"
                />
                <div className="vt-panel relative overflow-hidden rounded-2xl">
                  <div
                    className="pointer-events-none absolute -top-8 right-6 z-0 h-56 w-20 -skew-x-[20deg] opacity-40"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(20,91,255,0.85) 0%, rgba(14,63,230,0.25) 70%, transparent 100%)',
                    }}
                    aria-hidden="true"
                  />
                  <div className="vt-torn-corner z-20" aria-hidden="true" />
                  <img
                    src="/assets/versee-portrait.png"
                    alt="Portrait of Versee Tirtho"
                    referrerPolicy="no-referrer"
                    className="relative z-10 w-full h-auto object-cover"
                  />
                </div>

                {/* Tilted Polaroid badge */}
                <div className="hidden sm:block absolute -bottom-6 -right-4 z-20 w-36 rotate-[6deg] rounded bg-[#F4F3EE] p-2 pb-3 shadow-2xl">
                  <img
                    src="/assets/versee-polaroid-photo.png"
                    alt="Versee Tirtho candid snapshot"
                    referrerPolicy="no-referrer"
                    className="aspect-square w-full object-cover"
                  />
                  <p className="font-script mt-1.5 text-center text-base font-bold text-[#101014]">
                    Just a dreamer... :)
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Guiding Principles */}
        <div className="mt-20">
          <div className="vt-wave-line mb-14" aria-hidden="true" />
          <div className="flex items-center gap-2.5">
            <SparkleStar className="w-4 h-4 vt-icon-loop" />
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              How We Work With You
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45 }}
              className="vt-panel overflow-hidden rounded-2xl p-7"
            >
              <div className="vt-torn-corner-blue" aria-hidden="true" />
              <span className="relative z-10 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#287BFF]/45 bg-[#145BFF]/18 vt-icon-loop">
                <Compass className="w-5 h-5 text-[#287BFF]" />
              </span>
              <h3 className="relative z-10 mt-4 text-lg font-bold text-white">Clear Direction</h3>
              <p className="relative z-10 mt-2 text-sm leading-relaxed text-[#A5A5A5]">
                Every platform has its own terminology and recovery workflow. We organize problems
                by platform so you can pinpoint what happened quickly.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="vt-panel overflow-hidden rounded-2xl p-7"
            >
              <div className="vt-torn-corner" aria-hidden="true" />
              <span className="relative z-10 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#22C55E]/45 bg-[#22C55E]/15 vt-icon-loop vt-icon-loop-delay-1">
                <Lock className="w-5 h-5 text-[#22C55E]" />
              </span>
              <h3 className="relative z-10 mt-4 text-lg font-bold text-white">Security First</h3>
              <p className="relative z-10 mt-2 text-sm leading-relaxed text-[#A5A5A5]">
                We never ask for your password, two-factor OTP codes, or recovery backup codes.
                Your credentials always stay strictly private to you.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: 0.16 }}
              className="vt-panel overflow-hidden rounded-2xl p-7"
            >
              <div className="vt-torn-corner-blue" aria-hidden="true" />
              <span className="relative z-10 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#F59E0B]/45 bg-[#F59E0B]/15 vt-icon-loop vt-icon-loop-delay-2">
                <MessageSquare className="w-5 h-5 text-[#F59E0B]" />
              </span>
              <h3 className="relative z-10 mt-4 text-lg font-bold text-white">
                Honest Expectations
              </h3>
              <p className="relative z-10 mt-2 text-sm leading-relaxed text-[#A5A5A5]">
                Versee Tirtho is an independent guidance service. Final platform decisions remain
                with Meta, TikTok, Google/YouTube, or Snap Inc.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </>
  );
}
