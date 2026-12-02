'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { SOLUTIONS } from '@/data/solutions';
import { ArrowRight, Layers } from 'lucide-react';

export default function SolutionsContent() {
  const categories = ['All', ...Array.from(new Set(SOLUTIONS.map((s) => s.category)))];
  const [selectedCat, setSelectedCat] = useState('All');

  const visible =
    selectedCat === 'All' ? SOLUTIONS : SOLUTIONS.filter((s) => s.category === selectedCat);

  return (
    <main id="main-content" className="min-h-screen bg-[#05070B] text-slate-100 cyber-grid pt-12 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="max-w-3xl mb-10">
          <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.15em] text-[#8B5CF6] bg-[#8B5CF6]/10 border border-[#8B5CF6]/30 px-3 py-1 rounded-full">
            <Layers className="w-3.5 h-3.5" />
            <span>Verified AnexGATE Solutions</span>
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mt-4">
            Our <span className="text-gradient-tricolor">Security &amp; Networking</span> Solutions
          </h1>
          <p className="mt-4 text-slate-300 text-sm sm:text-base leading-relaxed">
            Explore 13 solution architectures spanning multi-WAN SD-WAN, perimeter UTM, SASE, Zero-Touch
            Deployment, VPN concentration, guest Wi-Fi AAA, AI-powered DLP, and OT/SCADA defense.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCat(cat)}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold border transition-all ${
                selectedCat === cat
                  ? 'bg-[#8B5CF6] text-white border-[#8B5CF6]'
                  : 'bg-white/[0.04] text-slate-300 border-white/10 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visible.map((sol) => (
            <Link
              key={sol.slug}
              href={`/solutions/${sol.slug}`}
              className="group p-6 rounded-2xl cyber-card flex flex-col justify-between space-y-5"
            >
              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#38BDF8] bg-[#0A9CFF]/10 px-2.5 py-1 rounded border border-[#0A9CFF]/30">
                  {sol.numberTag}
                </span>
                <h2 className="text-lg font-bold text-white mt-3 mb-2 group-hover:text-[#38BDF8] transition-colors">
                  {sol.title}
                </h2>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4">
                  {sol.summary}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {sol.products.slice(0, 3).map((p) => (
                    <span
                      key={p}
                      className="text-[10px] font-mono text-slate-300 bg-[#070B14] border border-white/10 px-2 py-0.5 rounded"
                    >
                      {p}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-white/10 text-xs font-mono text-[#38BDF8]">
                <span className="font-semibold">Discover How It Works</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
