'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Building2, AlertTriangle, CheckCircle2, Cpu, ArrowRight } from 'lucide-react';
import { INDUSTRIES } from '@/data/industries';

export default function IndustrySolutionsSection() {
  const [selectedSlug, setSelectedSlug] = useState<string>(INDUSTRIES[0].slug);
  const current = INDUSTRIES.find((ind) => ind.slug === selectedSlug) || INDUSTRIES[0];

  return (
    <section id="industries" className="reveal-section py-16 md:py-24 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <span className="text-xs font-mono uppercase tracking-[0.15em] text-[#8B5CF6] font-semibold">
              Solutions By Industry
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold text-white mt-2">
              Select Your Sector Architecture
            </h2>
          </div>
          <p className="text-sm text-slate-300 max-w-md leading-relaxed">
            Switch industries to inspect sector-specific connectivity risks, compliance mandates, and matching
            AnexGATE platforms.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Interactive Industry Selector List */}
          <div className="lg:col-span-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-1 gap-2">
            {INDUSTRIES.map((ind) => {
              const active = ind.slug === current.slug;
              return (
                <button
                  key={ind.slug}
                  type="button"
                  onClick={() => setSelectedSlug(ind.slug)}
                  className={`text-left px-4 py-3 rounded-xl border transition-all flex items-center justify-between gap-2 ${
                    active
                      ? 'bg-[#0E182D] border-[#0A9CFF] text-white shadow-[0_0_20px_rgba(10,156,255,0.2)]'
                      : 'bg-white/[0.03] border-white/10 text-slate-300 hover:text-white hover:bg-white/[0.06]'
                  }`}
                >
                  <span className="text-xs sm:text-sm font-semibold truncate">{ind.name}</span>
                  <span
                    className={`w-2 h-2 rounded-full shrink-0 ${
                      active ? 'bg-[#10B981]' : 'bg-slate-600'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Live Dynamic Industry Architecture Panel */}
          <div className="lg:col-span-8 rounded-2xl cyber-card p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#38BDF8]">
                  {current.kicker}
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-white mt-1 flex items-center gap-2">
                  <Building2 className="w-5 h-5 text-[#8B5CF6]" />
                  <span>{current.name}</span>
                </h3>
              </div>
              <Link
                href={`/industries/${current.slug}`}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white/10 hover:bg-[#0A9CFF] text-white hover:text-[#05070B] text-xs font-bold transition-colors"
              >
                <span>Open Sector Blueprint</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <p className="text-sm text-slate-200 leading-relaxed">{current.summary}</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="p-4 rounded-xl bg-[#070B14] border border-white/10">
                <h4 className="text-xs font-mono uppercase tracking-wider text-[#E11D48] font-bold mb-3 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4" />
                  <span>Sector Challenges</span>
                </h4>
                <ul className="space-y-2">
                  {current.challenges.map((ch) => (
                    <li key={ch} className="text-xs text-slate-300 leading-relaxed flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#E11D48] shrink-0 mt-1.5" />
                      <span>{ch}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-4 rounded-xl bg-[#070B14] border border-white/10">
                <h4 className="text-xs font-mono uppercase tracking-wider text-[#10B981] font-bold mb-3 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>AnexGATE Solutions &amp; Fit</span>
                </h4>
                <ul className="space-y-2 mb-4">
                  {current.solutions.map((sol) => (
                    <li key={sol} className="text-xs text-slate-200 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] shrink-0" />
                      <span>{sol}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-3 border-t border-white/10">
                  <span className="text-[10px] font-mono uppercase text-slate-400 flex items-center gap-1.5 mb-2">
                    <Cpu className="w-3.5 h-3.5 text-[#38BDF8]" /> Recommended Stack
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {current.products.map((prod) => (
                      <span
                        key={prod}
                        className="px-2.5 py-1 rounded bg-[#0E182D] border border-[#0A9CFF]/30 text-[11px] font-mono text-[#38BDF8]"
                      >
                        {prod}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
