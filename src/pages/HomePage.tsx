import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, Compass, Layers, Shield, Users } from 'lucide-react';
import { useCatalog } from '../context/CatalogContext';
import { CallbackForm } from '../components/contact/CallbackForm';
import { ContactChannelsGrid } from '../components/contact/ContactChannelsGrid';
import { FaqAccordion } from '../components/faq/FaqAccordion';
import { HeroSection } from '../components/hero/HeroSection';
import { SparkleStar } from '../components/icons/PlatformIcons';
import { smoothScrollToElement } from '../components/layout/SmoothScroll';
import { PlatformShowcase } from '../components/platforms/PlatformShowcase';
import { SeoHead } from '../components/ui/SeoHead';

const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'Choose Your Platform',
    description: 'Select Instagram, Facebook, TikTok, YouTube, or Snapchat.',
  },
  {
    step: '02',
    title: 'Identify Your Problem',
    description: 'Find the specific issue you are experiencing, including suspended accounts.',
  },
  {
    step: '03',
    title: 'Submit Your Request',
    description: 'Provide the relevant details and your active WhatsApp number.',
  },
  {
    step: '04',
    title: 'Get Personal Assistance',
    description: 'The Versee Tirtho team reviews your request and contacts you directly.',
  },
];

const WHY_CHOOSE_ITEMS = [
  {
    title: 'Personalized Guidance',
    description: 'Every issue deserves individual attention.',
    icon: Compass,
    iconColor: '#287BFF',
    ringStyle: 'border-[#287BFF]/45 bg-[#145BFF]/18',
  },
  {
    title: 'Multiple Platforms',
    description: 'Guidance for five major social media platforms in one place.',
    icon: Layers,
    iconColor: '#FF4D8D',
    ringStyle: 'border-[#FF4D8D]/45 bg-[#FF4D8D]/15',
  },
  {
    title: 'Simple Process',
    description: 'An easy-to-follow support request experience.',
    icon: Shield,
    iconColor: '#22C55E',
    ringStyle: 'border-[#22C55E]/45 bg-[#22C55E]/15',
  },
  {
    title: 'Human Assistance',
    description: 'Get the opportunity to discuss your issue directly with the team.',
    icon: Users,
    iconColor: '#F59E0B',
    ringStyle: 'border-[#F59E0B]/45 bg-[#F59E0B]/15',
  },
];

export function HomePage() {
  const location = useLocation();
  const { faqs } = useCatalog();

  useEffect(() => {
    if (location.hash === '#how-it-works') {
      const target = document.getElementById('how-it-works');
      if (target) {
        setTimeout(() => smoothScrollToElement(target), 100);
      }
    }
  }, [location.hash]);

  return (
    <>
      <SeoHead
        title="Versee Tirtho — Digital Support & Solution Platform"
        description="Your Digital Problems, Our Guidance. Choose Instagram, Facebook, TikTok, YouTube, or Snapchat to explore problem categories and submit a personalized support request."
      />

      {/* 1. Hero Section */}
      <HeroSection />

      {/* 2. Social Media Platforms Section */}
      <PlatformShowcase />

      {/* 3. How It Works Section */}
      <section id="how-it-works" className="relative z-10 py-16 md:py-24">
        <div className="vt-wave-line mx-auto mb-16 max-w-[1360px]" aria-hidden="true" />
        <div className="mx-auto max-w-[1360px] px-5 md:px-10">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="max-w-2xl"
          >
            <p className="text-xs font-semibold tracking-[0.22em] text-[#287BFF] uppercase">
              How It Works
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-white [text-wrap:balance]">
              Getting Help Is Simple.
            </h2>
            <p className="mt-3 text-base text-[#A5A5A5]">
              Navigate digital challenges through a clear four-step guided workflow.
            </p>
          </motion.div>

          <div className="relative mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            <div
              className="hidden lg:block absolute top-11 left-[12%] right-[12%] h-px bg-gradient-to-r from-transparent via-[#287BFF]/60 to-transparent"
              aria-hidden="true"
            />

            {HOW_IT_WORKS_STEPS.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="vt-panel overflow-hidden rounded-2xl p-6"
              >
                <div
                  className="pointer-events-none absolute -top-6 right-5 h-24 w-10 -skew-x-[20deg] opacity-25"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(40,123,255,0.8) 0%, transparent 100%)',
                  }}
                  aria-hidden="true"
                />
                <div
                  className={idx % 2 === 0 ? 'vt-torn-corner' : 'vt-torn-corner-blue'}
                  aria-hidden="true"
                />
                <div className="relative z-10 flex items-center justify-between">
                  <span
                    className={`font-mono-tabular inline-flex h-11 w-11 items-center justify-center rounded-xl border text-sm font-bold vt-icon-loop vt-icon-loop-delay-${idx} ${
                      idx % 2 === 0
                        ? 'border-[#287BFF]/55 bg-[#145BFF]/20 text-[#287BFF]'
                        : 'border-[#38BDF8]/45 bg-[#38BDF8]/15 text-[#38BDF8]'
                    }`}
                  >
                    {item.step}
                  </span>
                  <span className="text-xs font-medium text-[#A5A5A5]">Step {item.step}</span>
                </div>
                <h3 className="relative z-10 mt-6 text-lg font-bold text-white">{item.title}</h3>
                <p className="relative z-10 mt-2 text-sm leading-relaxed text-[#A5A5A5]">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. About Section */}
      <section className="relative z-10 py-16 md:py-24">
        <div className="vt-wave-line mx-auto mb-16 max-w-[1360px]" aria-hidden="true" />
        <div className="mx-auto max-w-[1360px] px-5 md:px-10">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Portrait Column */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-5 relative flex justify-center"
            >
              <div
                className="absolute -inset-6 rounded-3xl pointer-events-none"
                style={{
                  background:
                    'radial-gradient(circle at 50% 45%, rgba(20,91,255,0.22) 0%, transparent 68%)',
                }}
                aria-hidden="true"
              />
              <div className="vt-panel relative w-full max-w-[400px] overflow-hidden rounded-2xl bg-[#050505]">
                <img
                  src="/assets/aistudio/file_0000000028748208954e4be2ba5c8742_6cb463ce.png"
                  alt="Versee Tirtho sitting by a tall window in black attire — Digital Creator and Independent Guide"
                  loading="lazy"
                  className="relative z-10 block aspect-[4/5] w-full object-cover object-center"
                />
                <div className="vt-signature-plate relative z-20 border-t border-white/25 px-5 py-3.5 flex items-center justify-between gap-4">
                  <div className="relative z-10 flex items-center gap-3 min-w-0">
                    <img
                      src="/assets/icons/vt-signature-black.png"
                      alt="Versee Tirtho Signature"
                      className="h-9 sm:h-11 w-auto max-w-[230px] object-contain select-none"
                      draggable={false}
                    />
                  </div>
                  <div className="relative z-10 flex items-center gap-2 shrink-0">
                    <span className="text-[11px] font-bold tracking-[0.14em] text-[#050914]/90 uppercase">
                      Creator
                    </span>
                    <SparkleStar className="w-4 h-4 vt-star-twinkle-fast" />
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Bio Column */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="lg:col-span-7"
            >
              <p className="text-xs font-semibold tracking-[0.22em] text-[#287BFF] uppercase">
                About Versee Tirtho
              </p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-white [text-wrap:balance]">
                Meet Versee Tirtho.
              </h2>
              <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#A5A5A5]">
                Behind every digital challenge is a person looking for the right direction. Versee
                Tirtho is focused on helping social media users understand common platform-related
                issues and navigate possible solutions through personalized guidance.
              </p>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#A5A5A5]">
                Whether you are an everyday creator facing an unexpected restriction or a business
                owner trying to make sense of complex login checkpoints, our goal is to replace
                confusion with clear, human-centered direction.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/contact"
                  className="vt-btn-glow inline-flex items-center gap-2.5 rounded-full bg-[#145BFF] px-7 py-3 text-sm font-semibold text-white hover:bg-[#287BFF] whitespace-nowrap"
                >
                  <span>Let&apos;s Connect</span>
                  <ArrowRight className="w-4 h-4 text-white" />
                </Link>
                <Link
                  to="/about"
                  className="vt-btn-outline-glow inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#080A10]/85 px-6 py-3 text-sm font-medium text-white whitespace-nowrap"
                >
                  <span>Read Full Story</span>
                  <ArrowRight className="w-4 h-4 text-[#287BFF]" />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 5. Why Choose Us Section */}
      <section className="relative z-10 py-16 md:py-24">
        <div className="vt-wave-line mx-auto mb-16 max-w-[1360px]" aria-hidden="true" />
        <div className="mx-auto max-w-[1360px] px-5 md:px-10">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="max-w-2xl"
          >
            <p className="text-xs font-semibold tracking-[0.22em] text-[#287BFF] uppercase">
              Our Approach
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-white [text-wrap:balance]">
              Why Connect With Versee Tirtho?
            </h2>
          </motion.div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE_ITEMS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                  className="vt-panel overflow-hidden rounded-2xl p-6"
                >
                  <div
                    className={idx % 2 === 1 ? 'vt-torn-corner' : 'vt-torn-corner-blue'}
                    aria-hidden="true"
                  />
                  <span
                    className={`relative z-10 inline-flex h-11 w-11 items-center justify-center rounded-xl border vt-icon-loop vt-icon-loop-delay-${idx} ${item.ringStyle}`}
                  >
                    <Icon className="w-5 h-5" style={{ color: item.iconColor }} />
                  </span>
                  <h3 className="relative z-10 mt-5 text-lg font-bold text-white">{item.title}</h3>
                  <p className="relative z-10 mt-2 text-sm leading-relaxed text-[#A5A5A5]">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. FAQ Section */}
      <section className="relative z-10 py-16 md:py-24">
        <div className="vt-wave-line mx-auto mb-16 max-w-[1360px]" aria-hidden="true" />
        <div className="mx-auto max-w-[1360px] px-5 md:px-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-4"
            >
              <p className="text-xs font-semibold tracking-[0.22em] text-[#287BFF] uppercase">
                Questions &amp; Answers
              </p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-white [text-wrap:balance]">
                Frequently Asked Questions
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#A5A5A5]">
                Clear, transparent answers about how Versee Tirtho works, what platforms we cover,
                and how we protect your privacy.
              </p>
              <Link
                to="/faq"
                className="vt-btn-outline-glow mt-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#080A10]/85 px-5 py-2.5 text-sm font-semibold text-white"
              >
                <span>Open full FAQ center</span>
                <ArrowRight className="w-4 h-4 text-[#287BFF]" />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: 0.06 }}
              className="lg:col-span-8"
            >
              <FaqAccordion items={faqs} />
            </motion.div>
          </div>
        </div>
      </section>

      {/* 7. Contact & Callback Section */}
      <section className="relative z-10 py-16 md:py-24">
        <div className="vt-wave-line mx-auto mb-16 max-w-[1360px]" aria-hidden="true" />
        <div className="mx-auto max-w-[1360px] px-5 md:px-10">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="max-w-2xl"
          >
            <p className="text-xs font-semibold tracking-[0.22em] text-[#287BFF] uppercase">
              Direct Reach
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-white [text-wrap:balance]">
              Let&apos;s Solve Your Digital Challenges.
            </h2>
            <p className="mt-3 text-base text-[#A5A5A5]">
              Have a question or need personalized guidance? Reach out and tell us what you&apos;re
              experiencing.
            </p>
          </motion.div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-6"
            >
              <ContactChannelsGrid />
            </motion.div>
            <motion.div
              id="callback-form-panel"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="lg:col-span-6"
            >
              <CallbackForm />
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
