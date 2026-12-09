import React from 'react';
import { Link } from 'react-router-dom';
import { SeoHead } from '../components/ui/SeoHead';

export function TermsPage() {
  return (
    <>
      <SeoHead
        title="Terms and Conditions — Versee Tirtho"
        description="Terms of service governing the use of the Versee Tirtho digital guidance and support request platform."
      />

      <div className="relative z-10 mx-auto max-w-[900px] px-5 py-12 md:px-10 md:py-20">
        <div className="vt-slash-header rounded-3xl p-6 sm:p-9">
          <div className="relative z-10">
            <p className="text-xs font-semibold tracking-[0.22em] text-[#287BFF] uppercase">
              Legal &amp; Trust
            </p>
            <h1 className="mt-2 text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
              Terms and Conditions
            </h1>
            <p className="mt-3 text-xs text-[#A5A5A5]">Effective Date: 2026</p>
          </div>
        </div>

        <div className="vt-panel mt-8 space-y-8 rounded-2xl p-6 md:p-10 text-sm leading-relaxed text-[#A5A5A5]">
          <section>
            <h2 className="text-lg font-bold text-white">1. Scope of Guidance</h2>
            <p className="mt-2">
              Versee Tirtho provides informational and personalized digital guidance to help users
              understand common challenges on Facebook, Instagram, TikTok, YouTube, and Snapchat.
              Our service is strictly advisory and educational.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white">2. No Affiliation With Social Platforms</h2>
            <p className="mt-2">
              Versee Tirtho is not an official representative, partner, or support channel of Meta,
              TikTok, Google, YouTube, or Snap Inc. All trademarks and platform icons belong to
              their respective owners.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white">3. No Guarantee of Platform Decisions</h2>
            <p className="mt-2">
              Submitting a support request or receiving guidance does not guarantee account
              recovery, reinstatement, monetization approval, ad account reactivation, or
              verification badges. All enforcement and appeal outcomes are made solely by the
              respective social media platform.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white">4. Account Security Responsibility</h2>
            <p className="mt-2">
              You agree never to share passwords, verification OTP codes, backup recovery codes, or
              private authentication tokens through any form or message on this site. You remain
              solely responsible for maintaining the security of your accounts.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white">5. Acceptable Use</h2>
            <p className="mt-2">
              You agree to provide accurate information when submitting requests and not to misuse
              our support intake forms for spam, automated scraping, or unlawful requests.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white">6. Contact</h2>
            <p className="mt-2">
              Questions regarding these terms may be sent through our{' '}
              <Link to="/contact" className="text-[#287BFF] underline">
                Contact page
              </Link>
              .
            </p>
          </section>
        </div>
      </div>
    </>
  );
}
