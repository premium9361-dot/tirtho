import React from 'react';
import { Link } from 'react-router-dom';
import { SeoHead } from '../components/ui/SeoHead';

export function PrivacyPolicyPage() {
  return (
    <>
      <SeoHead
        title="Privacy Policy — Versee Tirtho"
        description="How Versee Tirtho collects, uses, protects, and deletes customer support and callback request information."
      />

      <div className="relative z-10 mx-auto max-w-[900px] px-5 py-12 md:px-10 md:py-20">
        <div className="vt-slash-header rounded-3xl p-6 sm:p-9">
          <div className="relative z-10">
            <p className="text-xs font-semibold tracking-[0.22em] text-[#287BFF] uppercase">
              Legal &amp; Trust
            </p>
            <h1 className="mt-2 text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
              Privacy Policy
            </h1>
            <p className="mt-3 text-xs text-[#A5A5A5]">Effective Date: 2026</p>
          </div>
        </div>

        <div className="vt-panel mt-8 space-y-8 rounded-2xl p-6 md:p-10 text-sm leading-relaxed text-[#A5A5A5]">
          <section>
            <h2 className="text-lg font-bold text-white">1. Information We Collect</h2>
            <p className="mt-2">
              When you submit a support request or callback request through Versee Tirtho, we
              collect only the details you voluntarily provide: your full name, active WhatsApp or
              contact number, country, selected social media platform, problem category, issue
              description, and preferred contact method.
            </p>
            <p className="mt-2 text-white/90">
              We never ask for and strictly forbid submitting passwords, one-time passcodes (OTP),
              two-factor recovery keys, or authentication tokens.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white">2. Why We Collect Support Information</h2>
            <p className="mt-2">
              Your request information is collected solely to review the digital challenge you
              described, assign a tracking Reference ID, and contact you through the communication
              method you selected.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white">3. How Your Information Is Used</h2>
            <p className="mt-2">
              We use your contact details exclusively to communicate with you regarding your
              submitted support or callback request. We do not sell, rent, or trade personal
              information to third-party advertisers or data brokers.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white">4. How Information Is Protected</h2>
            <p className="mt-2">
              Support and callback records are stored in a secured cloud database governed by
              strict role-based access rules. Public visitors cannot read, search, or access
              submissions made by other users. Only verified authorized administrators can review
              and update active cases.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white">
              5. Requesting Access or Deletion of Your Data
            </h2>
            <p className="mt-2">
              You may request access to, correction of, or permanent deletion of your submitted
              support records at any time by contacting us via our{' '}
              <Link to="/contact" className="text-[#287BFF] underline">
                Contact page
              </Link>{' '}
              and providing your Reference ID.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white">6. Independent Service Notice</h2>
            <p className="mt-2">
              Versee Tirtho is an independent digital guidance service and is not affiliated with,
              endorsed by, or officially connected to Meta, TikTok, Google, YouTube, or Snap Inc.
            </p>
          </section>
        </div>
      </div>
    </>
  );
}
