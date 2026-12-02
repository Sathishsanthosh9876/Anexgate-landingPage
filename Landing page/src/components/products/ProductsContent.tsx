'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { PRODUCTS, ProductItem } from '@/data/products';
import {
  ShieldCheck,
  Router,
  Lock,
  Cloud,
  Zap,
  Globe,
  Wifi,
  Cpu,
  ArrowRight,
  Layers,
} from 'lucide-react';

const FAMILIES = ['All', 'Firewalls & Gateways', 'SD-WAN & VPN', 'Cloud & Access', 'Industrial OT'] as const;

function getProductIcon(slug: string) {
  switch (slug) {
    case 'usg':
      return <ShieldCheck className="w-5 h-5" />;
    case 'ace-sdwan':
      return <Router className="w-5 h-5" />;
    case 'vpn-concentrators':
      return <Lock className="w-5 h-5" />;
    case 'anexconnect':
      return <Cloud className="w-5 h-5" />;
    case 'anexhub':
      return <Zap className="w-5 h-5" />;
    case 'anexshield':
      return <Globe className="w-5 h-5" />;
    case 'anexspot':
      return <Wifi className="w-5 h-5" />;
    default:
      return <Cpu className="w-5 h-5" />;
  }
}

function getAccentBadge(accent: ProductItem['accent']) {
  switch (accent) {
    case 'red':
      return 'text-[#E11D48] bg-[#E11D48]/10 border-[#E11D48]/30';
    case 'purple':
      return 'text-[#8B5CF6] bg-[#8B5CF6]/10 border-[#8B5CF6]/30';
    case 'green':
      return 'text-[#10B981] bg-[#10B981]/10 border-[#10B981]/30';
    default:
      return 'text-[#38BDF8] bg-[#0A9CFF]/10 border-[#0A9CFF]/30';
  }
}

export default function ProductsContent() {
  const [selectedFamily, setSelectedFamily] = useState<string>('All');
  const filtered =
    selectedFamily === 'All' ? PRODUCTS : PRODUCTS.filter((p) => p.family === selectedFamily);

  return (
    <main id="main-content" className="min-h-screen bg-[#05070B] text-slate-100 cyber-grid pt-12 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="max-w-3xl mb-10">
          <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.15em] text-[#38BDF8] bg-[#0A9CFF]/10 border border-[#0A9CFF]/30 px-3 py-1 rounded-full">
            <Layers className="w-3.5 h-3.5" />
            <span>AnexGATE Product Portfolio</span>
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mt-4">
            Every Layer, <span className="text-gradient-tricolor">Working As One.</span>
          </h1>
          <p className="mt-4 text-slate-300 text-sm sm:text-base leading-relaxed">
            Explore indigenous Unified Security Gateways (USG), ACE SD-WAN routers, VPN Concentrators, cloud
            management utilities, captive portal AAA, and OT isolation architectures.
          </p>
        </div>

        {/* Family Filter */}
        <div className="flex flex-wrap gap-2 mb-8">
          {FAMILIES.map((family) => {
            const active = selectedFamily === family;
            return (
              <button
                key={family}
                type="button"
                onClick={() => setSelectedFamily(family)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold border transition-all ${
                  active
                    ? 'bg-[#0A9CFF] text-[#05070B] border-[#38BDF8]'
                    : 'bg-white/[0.04] text-slate-300 border-white/10 hover:text-white'
                }`}
              >
                {family}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((prod) => (
            <Link
              key={prod.slug}
              href={`/products/${prod.slug}`}
              className="group p-6 rounded-2xl cyber-card flex flex-col justify-between space-y-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[#38BDF8]">
                    {getProductIcon(prod.slug)}
                  </div>
                  <span className={`text-[10px] font-mono uppercase px-2.5 py-1 rounded-full border ${getAccentBadge(prod.accent)}`}>
                    {prod.family}
                  </span>
                </div>

                <h2 className="text-lg font-bold text-white group-hover:text-[#38BDF8] transition-colors mb-2">
                  {prod.name}
                </h2>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4">
                  {prod.tagline}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {prod.models.slice(0, 3).map((m) => (
                    <span
                      key={m}
                      className="text-[10px] font-mono text-slate-300 bg-[#070B14] border border-white/10 px-2 py-0.5 rounded"
                    >
                      {m}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono text-[#38BDF8]">
                <span className="font-semibold">Explore Product</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
