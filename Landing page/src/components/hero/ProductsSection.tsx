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
} from 'lucide-react';
import { PRODUCTS, ProductItem } from '@/data/products';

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
    case 'ot-security':
    default:
      return <Cpu className="w-5 h-5" />;
  }
}

function getAccentStyles(accent: ProductItem['accent']) {
  switch (accent) {
    case 'red':
      return {
        border: 'hover:border-[#E11D48]/60',
        badge: 'text-[#E11D48] bg-[#E11D48]/10 border-[#E11D48]/30',
        icon: 'text-[#E11D48] bg-[#E11D48]/10 border-[#E11D48]/25',
      };
    case 'purple':
      return {
        border: 'hover:border-[#8B5CF6]/60',
        badge: 'text-[#8B5CF6] bg-[#8B5CF6]/10 border-[#8B5CF6]/30',
        icon: 'text-[#8B5CF6] bg-[#8B5CF6]/10 border-[#8B5CF6]/25',
      };
    case 'green':
      return {
        border: 'hover:border-[#10B981]/60',
        badge: 'text-[#10B981] bg-[#10B981]/10 border-[#10B981]/30',
        icon: 'text-[#10B981] bg-[#10B981]/10 border-[#10B981]/25',
      };
    case 'blue':
    default:
      return {
        border: 'hover:border-[#0A9CFF]/60',
        badge: 'text-[#38BDF8] bg-[#0A9CFF]/10 border-[#0A9CFF]/30',
        icon: 'text-[#38BDF8] bg-[#0A9CFF]/10 border-[#0A9CFF]/25',
      };
  }
}

export default function ProductsSection() {
  const [selectedFamily, setSelectedFamily] = useState<string>('All');
  const visibleProducts =
    selectedFamily === 'All' ? PRODUCTS : PRODUCTS.filter((p) => p.family === selectedFamily);

  return (
    <section id="products" className="reveal-section py-16 md:py-24 bg-[#070A12] border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div>
            <span className="text-xs font-mono uppercase tracking-[0.15em] text-[#38BDF8] font-semibold">
              Verified Portfolio · Explore Our Products
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold text-white mt-2">
              Enterprise Appliances &amp; Cloud Platforms
            </h2>
          </div>

          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#38BDF8] hover:text-white transition-colors"
          >
            <span>View Full Product Matrix</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Category Filter Strip */}
        <div className="flex flex-wrap gap-2 mb-8">
          {FAMILIES.map((family) => {
            const active = selectedFamily === family;
            return (
              <button
                key={family}
                type="button"
                onClick={() => setSelectedFamily(family)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold border transition-all ${
                  active
                    ? 'bg-[#0A9CFF] text-[#05070B] border-[#38BDF8]'
                    : 'bg-white/[0.03] text-slate-300 border-white/10 hover:text-white hover:bg-white/[0.08]'
                }`}
              >
                {family}
              </button>
            );
          })}
        </div>

        {/* Horizontal snap on mobile + crisp structured showcase on desktop */}
        <div className="flex lg:grid lg:grid-cols-4 gap-5 overflow-x-auto lg:overflow-visible pb-4 lg:pb-0 snap-x snap-mandatory">
          {visibleProducts.map((prod) => {
            const styles = getAccentStyles(prod.accent);
            return (
              <article
                key={prod.slug}
                className={`min-w-[275px] sm:min-w-[300px] lg:min-w-0 snap-start rounded-2xl cyber-card ${styles.border} p-5 flex flex-col justify-between`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className={`w-10 h-10 rounded-xl border flex items-center justify-center ${styles.icon}`}>
                      {getProductIcon(prod.slug)}
                    </div>
                    <span className={`text-[10px] font-mono uppercase px-2.5 py-0.5 rounded-full border ${styles.badge}`}>
                      {prod.family}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-white leading-snug mb-2">
                    {prod.shortName}
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed mb-4">
                    {prod.tagline}
                  </p>

                  {/* Key hardware/edition indicator */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {prod.models.slice(0, 2).map((model) => (
                      <span
                        key={model}
                        className="text-[10px] font-mono text-slate-300 bg-white/5 border border-white/10 px-2 py-0.5 rounded"
                      >
                        {model}
                      </span>
                    ))}
                  </div>
                </div>

                <Link
                  href={`/products/${prod.slug}`}
                  className="pt-3 border-t border-white/10 flex items-center justify-between text-xs font-mono font-semibold text-[#38BDF8] hover:text-white transition-colors"
                >
                  <span>Explore Product</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
