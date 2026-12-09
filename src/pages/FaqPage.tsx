import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useCatalog } from '../context/CatalogContext';
import type { FaqItem } from '../data/faqs';
import { FaqAccordion } from '../components/faq/FaqAccordion';
import { SeoHead } from '../components/ui/SeoHead';

const CATEGORIES: Array<'All' | FaqItem['category']> = ['All', 'Service', 'Process', 'Security'];

export function FaqPage() {
  const { faqs } = useCatalog();
  const [category, setCategory] = useState<'All' | FaqItem['category']>('All');

  const visibleItems =
    category === 'All' ? faqs : faqs.filter((item) => item.category === category);

  return (
    <>
      <SeoHead
        title="Frequently Asked Questions — Versee Tirtho"
        description="Read answers about supported social media platforms, support request privacy, WhatsApp contact methods, and independent guidance."
      />

      <div className="relative z-10 mx-auto max-w-[1040px] px-5 py-12 md:px-10 md:py-20">
        <div className="vt-slash-header rounded-3xl p-6 sm:p-9 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="relative z-10">
            <p className="text-xs font-semibold tracking-[0.22em] text-[#287BFF] uppercase">
              Transparency &amp; Guidance
            </p>
            <h1 className="mt-2 text-3xl sm:text-5xl font-extrabold tracking-tight text-white [text-wrap:balance]">
              Frequently Asked Questions
            </h1>
            <p className="mt-3 max-w-2xl text-base text-[#A5A5A5]">
              Everything you should know before submitting a support request to Versee Tirtho.
            </p>
          </div>

          <div className="relative z-10 inline-flex items-center gap-1 rounded-xl border border-white/10 bg-[#050505]/85 p-1 self-start">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  category === cat
                    ? 'bg-[#145BFF] text-white'
                    : 'text-[#A5A5A5] hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10">
          <FaqAccordion items={visibleItems} />
        </div>

        <div className="vt-panel overflow-hidden mt-12 rounded-2xl p-7 md:p-9 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="vt-torn-corner-blue" aria-hidden="true" />
          <div className="relative z-10">
            <h2 className="text-xl font-bold text-white">Still have a specific issue?</h2>
            <p className="mt-1 text-sm text-[#A5A5A5]">
              Start a guided support request or send us a callback note.
            </p>
          </div>
          <div className="relative z-10 flex flex-wrap items-center gap-3 shrink-0">
            <Link
              to="/support"
              className="vt-btn-glow inline-flex items-center gap-2 rounded-full bg-[#145BFF] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#287BFF]"
            >
              <span>Submit Support Request</span>
              <ArrowRight className="w-4 h-4 text-white" />
            </Link>
            <Link
              to="/contact"
              className="vt-btn-outline-glow inline-flex items-center rounded-full border border-white/15 bg-[#050505]/75 px-5 py-2.5 text-sm font-medium text-white"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
