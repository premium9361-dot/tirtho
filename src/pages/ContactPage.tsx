import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { CallbackForm } from '../components/contact/CallbackForm';
import { ContactChannelsGrid } from '../components/contact/ContactChannelsGrid';
import { SeoHead } from '../components/ui/SeoHead';

export function ContactPage() {
  return (
    <>
      <SeoHead
        title="Contact Versee Tirtho — Request Personalized Assistance"
        description="Reach out to Versee Tirtho or submit a callback request for guidance with Facebook, Instagram, TikTok, YouTube, or Snapchat issues."
      />

      <div className="relative z-10 mx-auto max-w-[1360px] px-5 py-12 md:px-10 md:py-20">
        <div className="vt-slash-header rounded-3xl p-6 sm:p-9">
          <div className="relative z-10 max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.22em] text-[#287BFF] uppercase">
              Contact &amp; Callback
            </p>
            <h1 className="mt-2 text-3xl sm:text-5xl font-extrabold tracking-tight text-white [text-wrap:balance]">
              Let&apos;s Solve Your Digital Challenges.
            </h1>
            <p className="mt-3 text-base text-[#A5A5A5]">
              Have a question or need personalized guidance? Reach out and tell us what you&apos;re
              experiencing.
            </p>
          </div>
        </div>

        <div id="social" className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6 space-y-6">
            <ContactChannelsGrid />

            <div className="vt-panel rounded-2xl p-6">
              <h2 className="text-base font-bold text-white">Need Full Issue Intake?</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[#A5A5A5]">
                If you are reporting a disabled account, monetization review, or copyright notice,
                our 5-step Support Request form lets you select your exact platform problem category
                and generates a Reference ID.
              </p>
              <Link
                to="/support"
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#287BFF] hover:text-white transition-colors"
              >
                <span>Open 5-Step Support Request</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div id="callback-form-panel" className="lg:col-span-6">
            <CallbackForm />
          </div>
        </div>
      </div>
    </>
  );
}
