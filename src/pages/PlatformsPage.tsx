import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, Search } from 'lucide-react';
import { useCatalog } from '../context/CatalogContext';
import { PlatformBrandIcon } from '../components/icons/PlatformIcons';
import { SeoHead } from '../components/ui/SeoHead';

export function PlatformsPage() {
  const { platforms } = useCatalog();
  const [searchQuery, setSearchQuery] = useState('');

  const matchingProblems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const results: Array<{
      platformId: string;
      platformName: string;
      title: string;
      summary: string;
    }> = [];
    for (const p of platforms) {
      for (const prob of p.problems) {
        if (
          prob.title.toLowerCase().includes(q) ||
          prob.summary.toLowerCase().includes(q) ||
          p.name.toLowerCase().includes(q)
        ) {
          results.push({
            platformId: p.id,
            platformName: p.name,
            title: prob.title,
            summary: prob.summary,
          });
        }
      }
    }
    return results;
  }, [platforms, searchQuery]);

  return (
    <>
      <SeoHead
        title="All Platforms — Versee Tirtho Digital Solutions"
        description="Browse platform-specific problem centers for Instagram, Facebook, TikTok, YouTube, and Snapchat."
      />

      <div className="relative z-10 mx-auto max-w-[1360px] px-5 py-12 md:px-10 md:py-20">
        <div className="vt-slash-header rounded-3xl p-6 sm:p-9 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="relative z-10">
            <p className="text-xs font-semibold tracking-[0.22em] text-[#287BFF] uppercase">
              Supported Networks
            </p>
            <h1 className="mt-2 text-3xl sm:text-5xl font-extrabold tracking-tight text-white [text-wrap:balance]">
              Choose Your Platform
            </h1>
            <p className="mt-3 max-w-2xl text-base text-[#A5A5A5]">
              Each social media platform has distinct problem categories and recovery flows. Select a
              platform below or search directly for the issue you are experiencing.
            </p>
          </div>

          <div className="relative z-10 w-full md:w-80">
            <label htmlFor="platform-problem-search" className="sr-only">
              Search social media problems
            </label>
            <div className="relative">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#287BFF]" />
              <input
                id="platform-problem-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search issues (e.g. suspended, hacked, 2FA)..."
                className="w-full rounded-full border border-white/15 bg-[#050505]/90 pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-[#A5A5A5]/60 focus:border-[#287BFF] focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Instant search results across all platforms */}
        {searchQuery.trim().length > 0 && (
          <div className="vt-panel overflow-hidden mt-8 rounded-2xl p-6">
            <div className="vt-torn-corner" aria-hidden="true" />
            <div className="relative z-10 flex items-center justify-between">
              <h2 className="text-sm font-semibold text-white">
                Matching Issues ({matchingProblems.length})
              </h2>
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="text-xs text-[#287BFF] hover:underline cursor-pointer"
              >
                Clear search
              </button>
            </div>

            {matchingProblems.length === 0 ? (
              <p className="relative z-10 mt-4 text-sm text-[#A5A5A5]">
                No matching category found. You can still submit a custom description under any
                platform&apos;s &ldquo;Other Problems&rdquo; option.
              </p>
            ) : (
              <div className="relative z-10 mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {matchingProblems.slice(0, 9).map((item) => (
                  <Link
                    key={`${item.platformId}-${item.title}`}
                    to={`/support?platform=${encodeURIComponent(item.platformName)}&problem=${encodeURIComponent(item.title)}`}
                    className="vt-btn-outline-glow rounded-xl border border-white/10 bg-[#050505] p-4"
                  >
                    <p className="text-xs font-medium text-[#287BFF]">{item.platformName}</p>
                    <p className="mt-1 text-sm font-bold text-white">{item.title}</p>
                    <p className="mt-1 text-xs text-[#A5A5A5] line-clamp-2">{item.summary}</p>
                  </Link>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Platform Directory Cards (Instagram first, live from backend catalog) */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {platforms.map((platform, idx) => (
            <motion.div
              key={platform.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.45, delay: Math.min(idx * 0.06, 0.24) }}
              className="vt-panel-interactive overflow-hidden rounded-2xl p-6 md:p-8 flex flex-col justify-between"
            >
              <div
                className="pointer-events-none absolute -top-6 right-8 h-36 w-16 -skew-x-[20deg] opacity-30"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(40,123,255,0.8) 0%, transparent 100%)',
                }}
                aria-hidden="true"
              />
              <div
                className={idx % 2 === 0 ? 'vt-torn-corner-blue' : 'vt-torn-corner'}
                aria-hidden="true"
              />
              <div className="relative z-10">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-white/15 bg-[#050505] p-1.5">
                      <PlatformBrandIcon
                        platformId={platform.iconKey || platform.id}
                        animateLoop
                        loopIndex={idx}
                        className="w-10 h-10"
                      />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-white">{platform.name}</h2>
                      <p className="text-xs font-medium text-[#287BFF]">{platform.tagline}</p>
                    </div>
                  </div>
                  <span className="tabular-nums text-xs text-[#A5A5A5]">
                    {platform.problems.length} categories
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#A5A5A5]">
                  {platform.description}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-xs text-[#A5A5A5]/90">
                  {platform.problems.slice(0, 5).map((prob, i) => (
                    <React.Fragment key={prob.id}>
                      {i > 0 && <span aria-hidden="true">·</span>}
                      <span>{prob.title}</span>
                    </React.Fragment>
                  ))}
                </div>
              </div>

              <div className="relative z-10 mt-7 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
                <Link
                  to={`/platforms/${platform.id}`}
                  className="vt-btn-glow inline-flex items-center gap-2 rounded-full bg-[#145BFF] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#287BFF]"
                >
                  <span>Open {platform.name} Problem Center</span>
                  <ArrowRight className="w-3.5 h-3.5 text-white" />
                </Link>
                <Link
                  to={`/support?platform=${encodeURIComponent(platform.name)}`}
                  className="vt-btn-outline-glow inline-flex items-center rounded-full border border-white/15 bg-[#050505]/70 px-5 py-2.5 text-xs font-medium text-white"
                >
                  Direct Support Form
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </>
  );
}
