import React, { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Lock, Search } from 'lucide-react';
import { useCatalog } from '../context/CatalogContext';
import { getPlatformById } from '../data/platforms';
import { PlatformBrandIcon } from '../components/icons/PlatformIcons';
import { SeoHead } from '../components/ui/SeoHead';

export function PlatformDetailPage() {
  const { platformId } = useParams<{ platformId: string }>();
  const navigate = useNavigate();
  const { platforms } = useCatalog();
  const platform = getPlatformById(platformId, platforms);
  const [filter, setFilter] = useState('');

  if (!platform) {
    return (
      <div className="relative z-10 mx-auto max-w-[900px] px-5 py-20 text-center">
        <h1 className="text-3xl font-extrabold text-white">Platform Not Found</h1>
        <p className="mt-3 text-sm text-[#A5A5A5]">
          Please choose one of our supported social media platforms.
        </p>
        <Link
          to="/platforms"
          className="vt-btn-glow mt-6 inline-flex items-center gap-2 rounded-full bg-[#145BFF] px-6 py-3 text-sm font-semibold text-white"
        >
          View All Platforms
        </Link>
      </div>
    );
  }

  const filteredProblems = platform.problems.filter((p) => {
    const q = filter.trim().toLowerCase();
    if (!q) return true;
    return p.title.toLowerCase().includes(q) || p.summary.toLowerCase().includes(q);
  });

  return (
    <>
      <SeoHead
        title={`${platform.name} Solutions — Versee Tirtho Problem Center`}
        description={`Select your ${platform.name} issue category and submit a guided support request with Versee Tirtho.`}
      />

      <div className="relative z-10 mx-auto max-w-[1360px] px-5 py-12 md:px-10 md:py-16">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/platforms"
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#A5A5A5] hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-[#287BFF]" />
            <span>Back to All Platforms</span>
          </Link>

          {/* Platform quick switcher */}
          <div className="flex flex-wrap items-center gap-1.5 rounded-xl border border-white/10 bg-[#101014] p-1">
            {platforms.map((p) => {
              const active = p.id === platform.id;
              return (
                <Link
                  key={p.id}
                  to={`/platforms/${p.id}`}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-[#145BFF] text-white'
                      : 'text-[#A5A5A5] hover:text-white'
                  }`}
                >
                  {p.name}
                </Link>
              );
            })}
          </div>
        </div>

        {/* Header */}
        <div className="vt-slash-header mt-8 rounded-3xl p-6 md:p-10">
          <div className="relative z-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="flex items-start gap-5">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-[#050505] p-1.5">
                <PlatformBrandIcon
                  platformId={platform.iconKey || platform.id}
                  animateLoop
                  className="w-11 h-11"
                />
              </div>
              <div>
                <p className="text-xs font-semibold tracking-[0.2em] text-[#287BFF] uppercase">
                  {platform.name} Problem Center
                </p>
                <h1 className="mt-1 text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                  {platform.name} Solutions
                </h1>
                <p className="mt-2 max-w-2xl text-sm sm:text-base text-[#A5A5A5]">
                  {platform.helpScope}
                </p>
              </div>
            </div>

            <div className="w-full md:w-72 shrink-0">
              <label htmlFor="category-filter" className="sr-only">
                Filter {platform.name} problem categories
              </label>
              <div className="relative">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#287BFF]" />
                <input
                  id="category-filter"
                  type="search"
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                  placeholder={`Filter ${platform.name} issues...`}
                  className="w-full rounded-full border border-white/15 bg-[#050505]/90 pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-[#A5A5A5]/60 focus:border-[#287BFF] focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div className="relative z-10 mt-6 flex items-center gap-2.5 border-t border-white/10 pt-5 text-xs text-[#A5A5A5]">
            <Lock className="w-4 h-4 text-[#287BFF] shrink-0 vt-icon-loop" />
            <span>
              Click any problem category below to launch your guided support request. Never share
              passwords, OTP codes, or recovery keys.
            </span>
          </div>
        </div>

        {/* Problem Categories Grid */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProblems.map((problem, index) => (
            <motion.button
              key={problem.id}
              type="button"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.35, delay: Math.min(index * 0.03, 0.21) }}
              onClick={() =>
                navigate(
                  `/support?platform=${encodeURIComponent(platform.name)}&problem=${encodeURIComponent(problem.title)}`
                )
              }
              className="vt-panel-interactive group flex flex-col justify-between overflow-hidden rounded-2xl p-6 text-left hover:-translate-y-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#145BFF]"
            >
              <div
                className={index % 2 === 0 ? 'vt-torn-corner-blue' : 'vt-torn-corner'}
                aria-hidden="true"
              />
              <div className="relative z-10">
                <div className="flex items-start justify-between gap-3">
                  <span className="font-mono-tabular text-xs font-medium text-[#287BFF]">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <ArrowRight className="w-4 h-4 text-[#287BFF] transition-transform duration-200 group-hover:translate-x-1" />
                </div>
                <h2 className="mt-3 text-lg font-bold text-white">{problem.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-[#A5A5A5]">{problem.summary}</p>
              </div>

              <div className="relative z-10 mt-5 border-t border-white/10 pt-3.5">
                <p className="text-xs leading-relaxed text-[#A5A5A5]/85">
                  <span className="font-semibold text-white">Helpful note:</span>{' '}
                  {problem.preparationTip}
                </p>
              </div>
            </motion.button>
          ))}
        </div>

        {filteredProblems.length === 0 && (
          <div className="vt-panel mt-8 rounded-2xl p-8 text-center">
            <p className="text-sm text-[#A5A5A5]">
              No problem category matches &ldquo;{filter}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => setFilter('')}
              className="vt-btn-outline-glow mt-4 rounded-full border border-white/15 px-5 py-2 text-xs font-semibold text-white cursor-pointer"
            >
              Show All {platform.name} Categories
            </button>
          </div>
        )}
      </div>
    </>
  );
}
