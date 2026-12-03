'use client';

import React, { useState } from 'react';
import Link from 'next/link';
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
  RotateCw,
  CheckCircle2,
} from 'lucide-react';
import { PRODUCTS, ProductItem } from '@/data/products';
import FlipCard from '@/components/ui/FlipCard';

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

function getAccentHex(accent: ProductItem['accent']) {
  switch (accent) {
    case 'red':
      return '#E11D48';
    case 'purple':
      return '#7C3AED';
    case 'green':
      return '#059669';
    default:
      return '#0284C7';
  }
}

export default function ProductsSection() {
  const [selectedFamily, setSelectedFamily] = useState<string>('All');
  const visibleProducts =
    selectedFamily === 'All' ? PRODUCTS : PRODUCTS.filter((p) => p.family === selectedFamily);

  return (
    <section id="products" className="py-12 md:py-16 bg-[#EEF4FC]/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
          <div>
            <span className="text-xs font-mono uppercase tracking-[0.15em] text-[#0284C7] font-bold">
              Our Platform · Interactive 3D Flip Cards
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold text-slate-900 mt-1.5">
              Enterprise Appliances &amp; Cloud Modules
            </h2>
          </div>

          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#0284C7] hover:text-slate-900 font-semibold transition-colors"
          >
            <span>Explore Full Platform</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Family Filter */}
        <div className="flex flex-wrap gap-2 mb-6">
          {FAMILIES.map((family) => {
            const active = selectedFamily === family;
            return (
              <button
                key={family}
                type="button"
                onClick={() => setSelectedFamily(family)}
                className={`px-3.5 py-2 rounded-xl text-xs font-mono uppercase tracking-wider border transition-all ${
                  active
                    ? 'bg-gradient-to-r from-[#0A9CFF] to-[#2563EB] text-white border-[#0A9CFF] font-bold shadow-[0_6px_18px_rgba(10,156,255,0.28),inset_0_1px_0_rgba(255,255,255,0.4)]'
                    : 'glossy-pill text-slate-700 hover:text-slate-900 hover:border-[#0A9CFF]/50'
                }`}
              >
                {family}
              </button>
            );
          })}
        </div>

        {/* 3D Interactive Flip Cards Grid (Hover on desktop + Tap/Enter on touch/keyboard) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {visibleProducts.map((prod) => {
            const accentHex = getAccentHex(prod.accent);
            return (
              <div key={prod.slug} className="product-blade">
                <FlipCard
                  heightClass="h-[315px]"
                  accentColor={accentHex}
                  ariaLabel={`${prod.shortName} interactive card. Activate to flip for capabilities.`}
                  front={
                    <>
                      <div>
                        <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-slate-200/80">
                          <div className="flex items-center gap-2">
                            <span style={{ color: accentHex }}>{getProductIcon(prod.slug)}</span>
                            <span className="text-[10px] font-mono text-slate-500 font-semibold">
                              {prod.numberTag.split(' / ')[0]}
                            </span>
                          </div>
                          <div className="flex items-center gap-1" aria-hidden="true">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
                            <span className="w-1.5 h-1.5 rounded-full bg-slate-300" />
                          </div>
                        </div>

                        <span className="text-[10px] font-mono uppercase tracking-wider font-bold" style={{ color: accentHex }}>
                          {prod.family}
                        </span>
                        <h3 className="text-base font-bold text-slate-900 leading-snug mt-1 mb-2">
                          {prod.shortName}
                        </h3>
                        <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                          {prod.tagline}
                        </p>
                      </div>

                      <div className="space-y-3">
                        <div className="flex flex-wrap gap-1">
                          {prod.models.slice(0, 2).map((model) => (
                            <span
                              key={model}
                              className="text-[10px] font-mono text-slate-700 bg-sky-50/90 border border-sky-200/70 px-2 py-0.5 rounded"
                            >
                              {model}
                            </span>
                          ))}
                        </div>
                        <div className="pt-2.5 border-t border-slate-200/80 flex items-center justify-between text-[11px] font-mono font-semibold text-[#0284C7]">
                          <span>Flip for architecture</span>
                          <RotateCw className="w-3.5 h-3.5" />
                        </div>
                      </div>
                    </>
                  }
                  back={
                    <>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between pb-2 border-b border-slate-200/80">
                          <span className="text-xs font-bold text-slate-900">{prod.shortName}</span>
                          <span className="text-[10px] font-mono font-bold" style={{ color: accentHex }}>
                            CAPABILITIES
                          </span>
                        </div>

                        <ul className="space-y-2">
                          {prod.capabilities.slice(0, 3).map((cap) => (
                            <li key={cap} className="flex items-start gap-2 text-[11px] text-slate-700 leading-snug">
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#059669] shrink-0 mt-0.5" />
                              <span className="line-clamp-2">{cap}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <Link
                        href={`/products/${prod.slug}`}
                        className="w-full py-2.5 px-3 rounded-xl bg-gradient-to-r from-[#0A9CFF] to-[#2563EB] hover:brightness-110 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-all glossy-btn-primary"
                      >
                        <span>Explore Product</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </>
                  }
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
