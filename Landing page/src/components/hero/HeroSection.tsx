'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import {
  ShieldCheck,
  ArrowRight,
  Sparkles,
  SlidersHorizontal,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
} from 'lucide-react';
import HeroLogoWaveBg from '@/components/hero/HeroLogoWaveBg';
import { HERO_BG_PRESETS, HeroBgPresetId } from '@/components/hero/heroBgPresets';

export default function HeroSection() {
  const [bgPreset, setBgPreset] = useState<HeroBgPresetId>(1);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [autoPlay, setAutoPlay] = useState(false);

  const cyclePreset = (delta: number) => {
    setBgPreset((prev) => {
      const next = ((prev - 1 + delta + HERO_BG_PRESETS.length) % HERO_BG_PRESETS.length) + 1;
      return next as HeroBgPresetId;
    });
  };

  useEffect(() => {
    if (!autoPlay) return;
    const timer = window.setInterval(() => {
      setBgPreset((prev) => (((prev % HERO_BG_PRESETS.length) + 1) as HeroBgPresetId));
    }, 3200);
    return () => window.clearInterval(timer);
  }, [autoPlay]);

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

  const currentMeta = HERO_BG_PRESETS[bgPreset - 1];

  return (
    <section
      id="home"
      className="relative overflow-hidden gradient-hero-glow min-h-[78vh] sm:min-h-[82vh] py-20 sm:py-28 flex items-center justify-center"
    >
      {/* Full-Screen 30-Style Futuristic Glossy Water, Wave & Optical Backdrops */}
      <HeroLogoWaveBg preset={bgPreset} />

      {/* Centered Minimal Hero Copy */}
      <div className="relative z-10 max-w-4xl mx-auto w-full px-5 sm:px-8 text-center flex flex-col items-center space-y-6 sm:space-y-7">
        <div className="hero-fade-item inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full glossy-pill">
          <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
          <span className="text-xs sm:text-sm font-mono tracking-[0.14em] uppercase text-[#0284C7] font-bold">
            Make in India Class-1 OEM · Since 2004
          </span>
        </div>

        <h1 className="text-4xl sm:text-6xl xl:text-[66px] font-extrabold tracking-tight text-slate-800 leading-[1.06]">
          <span className="hero-mask-line block">Secure Every Connection.</span>
          <span className="hero-mask-line block bg-gradient-to-r from-[#0284C7] via-[#4F46E5] to-[#7C3AED] bg-clip-text text-transparent mt-1.5">
            Empower Every Network.
          </span>
        </h1>

        <p className="hero-fade-item text-base sm:text-xl text-slate-600/95 leading-relaxed max-w-2xl">
          Intelligent networking and cybersecurity engineered for enterprises, dispersed branches,
          and industrial networks.
        </p>

        {/* Minimal Primary & Secondary CTAs */}
        <div className="hero-fade-item flex flex-wrap items-center justify-center gap-3.5 pt-2">
          <Link
            href="/solutions"
            className="px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#0284C7] via-[#2563EB] to-[#6D28D9] text-white font-bold text-sm sm:text-base inline-flex items-center gap-2 hover:brightness-105 transition-all shadow-[0_10px_28px_-6px_rgba(37,99,235,0.32),inset_0_1px_0_rgba(255,255,255,0.35)]"
          >
            <span>Explore Solutions</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/about"
            className="px-7 py-3.5 rounded-xl glossy-surface hover:bg-white text-slate-800 font-semibold text-sm sm:text-base inline-flex items-center gap-2 hover:border-[#0A9CFF]/50 transition-all"
          >
            <ShieldCheck className="w-4 h-4 text-[#0284C7]" />
            <span>Who We Are</span>
          </Link>
        </div>
      </div>

      {/* Right-Side Floating 20-Effect Futuristic Glossy Switcher */}
      <div className="hero-fade-item absolute right-3 sm:right-6 bottom-4 sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2 z-30 flex flex-col items-end gap-2">
        <div className="inline-flex items-center gap-1 p-1 rounded-full bg-white/92 backdrop-blur-2xl border border-white shadow-[0_12px_32px_rgba(15,23,42,0.14),inset_0_1px_0_rgba(255,255,255,1)]">
          <button
            type="button"
            onClick={() => cyclePreset(-1)}
            className="w-7 h-7 rounded-full flex items-center justify-center text-slate-600 hover:bg-sky-50 hover:text-[#0284C7] transition-colors"
            aria-label="Previous background design"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => setPickerOpen((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold text-slate-800 hover:text-[#0284C7] transition-colors"
            aria-expanded={pickerOpen}
            aria-label="Open 100 futuristic light background effects"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#0284C7]" />
            <span>FX {bgPreset}/100</span>
          </button>

          <button
            type="button"
            onClick={() => cyclePreset(1)}
            className="w-7 h-7 rounded-full flex items-center justify-center text-slate-600 hover:bg-sky-50 hover:text-[#0284C7] transition-colors"
            aria-label="Next background design"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => setAutoPlay((prev) => !prev)}
            className={`w-7 h-7 rounded-full flex items-center justify-center transition-colors ${
              autoPlay
                ? 'bg-[#0284C7] text-white shadow-sm'
                : 'text-slate-600 hover:bg-sky-50 hover:text-[#0284C7]'
            }`}
            aria-label={autoPlay ? 'Pause auto-cycle' : 'Auto-cycle all 100 effects'}
            title={autoPlay ? 'Pause auto-cycle' : 'Auto-cycle all 100 effects'}
          >
            {autoPlay ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
          </button>
        </div>

        {!pickerOpen && currentMeta && (
          <span className="hidden sm:inline-block px-3 py-1 rounded-full bg-white/85 backdrop-blur-md border border-white text-xs font-semibold text-slate-700 shadow-sm">
            {currentMeta.name}
          </span>
        )}

        {pickerOpen && (
          <div className="w-[340px] sm:w-[540px] p-3 rounded-2xl bg-white/95 backdrop-blur-2xl border border-white shadow-[0_24px_56px_rgba(15,23,42,0.18),inset_0_1px_0_rgba(255,255,255,1)]">
            <div className="px-2 py-1.5 flex items-center justify-between text-xs font-mono uppercase tracking-[0.12em] text-[#0284C7] font-bold border-b border-slate-200/70 mb-2">
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                100 Light Futuristic FX
              </span>
              <span className="text-slate-500">Active: #{bgPreset}</span>
            </div>

            <div className="max-h-80 overflow-y-auto grid grid-cols-2 sm:grid-cols-3 gap-1.5 pr-0.5">
              {HERO_BG_PRESETS.map((item) => {
                const active = item.id === bgPreset;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setBgPreset(item.id)}
                    className={`text-left px-2.5 py-2 rounded-xl transition-all flex items-center justify-between gap-1.5 ${
                      active
                        ? 'bg-gradient-to-r from-[#0A9CFF]/18 via-[#7C3AED]/10 to-white border border-[#0A9CFF]/45 text-slate-900 shadow-sm'
                        : 'bg-slate-50/70 hover:bg-sky-50/90 text-slate-700 border border-slate-200/50'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-bold truncate">
                        {item.id}. {item.name}
                      </div>
                    </div>
                    <span
                      className={`w-2 h-2 rounded-full shrink-0 border border-white shadow-sm ${
                        active ? 'bg-[#0284C7] shadow-[0_0_8px_#0284C7]' : 'bg-slate-300'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
