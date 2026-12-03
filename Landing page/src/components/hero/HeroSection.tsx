'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ShieldCheck, ArrowRight, Router, Layers, Lock } from 'lucide-react';
import HeroCanvasBg from '@/components/hero/HeroCanvasBg';
import HeroRightVisual, { HeroFocusMode } from '@/components/hero/HeroRightVisual';

const HERO_LENSES: {
  id: HeroFocusMode;
  label: string;
  icon: React.ReactNode;
}[] = [
  { id: 'usg', label: 'Perimeter USG', icon: <Lock className="w-3.5 h-3.5" /> },
  { id: 'sdwan', label: 'ACE SD-WAN', icon: <Router className="w-3.5 h-3.5" /> },
  { id: 'cloud', label: 'Cloud & Access', icon: <Layers className="w-3.5 h-3.5" /> },
];

export default function HeroSection() {
  const [focusMode, setFocusMode] = useState<HeroFocusMode>('usg');

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduced) {
      const ctx = gsap.context(() => {
        gsap.from('.hero-mask-line', {
          clipPath: 'inset(0 0 100% 0)',
          y: 26,
          opacity: 0,
          duration: 0.72,
          stagger: 0.09,
          ease: 'power3.out',
          clearProps: 'clipPath,transform,opacity',
        });
        gsap.from('.hero-fade-item', {
          y: 18,
          opacity: 0,
          duration: 0.6,
          delay: 0.14,
          stagger: 0.08,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        });
      });
      return () => ctx.revert();
    }
  }, []);

  return (
    <section
      id="home"
      className="relative overflow-hidden gradient-hero-glow pt-8 pb-10 md:pt-12 md:pb-12 flex flex-col justify-between"
    >
      {/* Full-Bleed Animated Fiber Constellation Canvas Backdrop */}
      <HeroCanvasBg />

      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-10 my-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        {/* Left Editorial Command Column */}
        <div className="lg:col-span-6 space-y-6">
          <div className="hero-fade-item inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/15">
            <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
            <span className="text-[11px] font-mono tracking-[0.14em] uppercase text-[#38BDF8] font-semibold">
              Make in India Class-1 OEM · Engineered Since 2004
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl xl:text-[60px] font-extrabold tracking-tight text-white leading-[1.04]">
            <span className="hero-mask-line block">Secure Every</span>
            <span className="hero-mask-line block">Connection.</span>
            <span className="hero-mask-line block text-gradient-tricolor mt-1">Empower Every Network.</span>
          </h1>

          <p className="hero-fade-item text-sm sm:text-base md:text-lg text-slate-300 leading-relaxed max-w-xl">
            Intelligent networking and cybersecurity solutions engineered to connect, protect and simplify modern
            digital infrastructure across enterprises, dispersed branches, and industrial networks.
          </p>

          {/* Interactive Hardware/Stack Architecture Lens Switcher */}
          <div className="hero-fade-item space-y-2 pt-1">
            <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-slate-400 block">
              Inspect Live Appliance Architecture
            </span>
            <div className="flex flex-wrap gap-2">
              {HERO_LENSES.map((lens) => {
                const active = lens.id === focusMode;
                return (
                  <button
                    key={lens.id}
                    type="button"
                    onClick={() => setFocusMode(lens.id)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors ${
                      active
                        ? 'bg-[#0C172B] text-white border-[#38BDF8] shadow-[0_0_18px_rgba(56,189,248,0.22)]'
                        : 'bg-white/[0.03] text-slate-300 border-white/10 hover:text-white'
                    }`}
                  >
                    <span className={active ? 'text-[#38BDF8]' : 'text-slate-400'}>{lens.icon}</span>
                    <span>{lens.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Primary & Secondary CTAs */}
          <div className="hero-fade-item flex flex-wrap items-center gap-3.5 pt-1">
            <Link
              href="/solutions"
              className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#0A9CFF] via-[#6D28D9] to-[#E11D48] text-white font-bold text-xs sm:text-sm inline-flex items-center gap-2 hover:brightness-110 transition-all shadow-[0_0_28px_rgba(10,156,255,0.34)]"
            >
              <span>Explore Our Solutions</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/about"
              className="px-6 py-3.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.09] text-white font-semibold text-xs sm:text-sm inline-flex items-center gap-2 border border-white/15 hover:border-[#38BDF8]/50 transition-colors"
            >
              <ShieldCheck className="w-4 h-4 text-[#38BDF8]" />
              <span>Who We Are</span>
            </Link>
          </div>
        </div>

        {/* Right Replaced Visual: AnexGATE Hardware & Live Telemetry Infographic */}
        <div className="lg:col-span-6 hero-fade-item">
          <HeroRightVisual mode={focusMode} />
        </div>
      </div>

      {/* Bottom Portfolio + Group Anchor Strip */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-10 mt-8 pt-4 border-t border-white/10 grid grid-cols-2 lg:grid-cols-4 gap-4 hero-fade-item">
        <div>
          <span className="text-xs font-mono text-[#E11D48] font-bold block">USG AG25–AG5000+</span>
          <span className="text-[11px] text-slate-400">Next-Generation UTM Firewalls</span>
        </div>
        <div>
          <span className="text-xs font-mono text-[#38BDF8] font-bold block">ACE SD-WAN &amp; VPN Hubs</span>
          <span className="text-[11px] text-slate-400">Multi-WAN + Dual 4G LTE Failover</span>
        </div>
        <div>
          <span className="text-xs font-mono text-[#10B981] font-bold block">Cloud &amp; Captive Suite</span>
          <span className="text-[11px] text-slate-400">AnexConnect · AnexHub · AnexShield · AnexSPOT</span>
        </div>
        <div>
          <span className="text-xs font-mono text-[#8B5CF6] font-bold block">SSSPL Group Capabilities</span>
          <span className="text-[11px] text-slate-400">AnexSECURE · AnexTECH · AnexVM</span>
        </div>
      </div>
    </section>
  );
}
