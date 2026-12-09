import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { SeoHead } from '../components/ui/SeoHead';

export function NotFoundPage() {
  return (
    <>
      <SeoHead
        title="Page Not Found — Versee Tirtho"
        description="The requested page could not be found on the Versee Tirtho Digital Support Platform."
      />
      <div className="relative z-10 flex min-h-[70vh] items-center justify-center px-5 py-20">
        <div className="vt-slash-header w-full max-w-xl rounded-3xl p-8 sm:p-12 text-center">
          <div className="relative z-10 flex flex-col items-center">
            <p className="font-mono-tabular text-sm font-semibold tracking-[0.25em] text-[#287BFF]">
              404
            </p>
            <h1 className="mt-3 text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
              Page Not Found
            </h1>
            <p className="mt-3 max-w-md text-sm sm:text-base text-[#A5A5A5]">
              The page you are looking for may have moved or does not exist. Explore our supported
              platforms or return to the homepage.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/"
                className="vt-btn-glow inline-flex items-center gap-2 rounded-full bg-[#145BFF] px-6 py-3 text-sm font-semibold text-white hover:bg-[#287BFF]"
              >
                <ArrowLeft className="w-4 h-4 text-white" />
                <span>Back to Home</span>
              </Link>
              <Link
                to="/platforms"
                className="vt-btn-outline-glow inline-flex items-center rounded-full border border-white/15 bg-[#050505]/75 px-6 py-3 text-sm font-medium text-white"
              >
                Browse Platforms
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
