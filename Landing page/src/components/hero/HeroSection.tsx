'use client';

import React, { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import gsap from 'gsap';
import { ShieldCheck, ArrowRight, Radio, Rotate3D } from 'lucide-react';

const ThreeScene = dynamic(() => import('@/components/ThreeScene'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center rounded-2xl border border-white/10 bg-[#080D17]/80">
      <div className="text-xs font-mono text-slate-400">Loading 3D Network Mesh...</div>
    </div>
  ),
});

export default function HeroSection() {
  const [enable3D, setEnable3D] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const wideEnough = window.innerWidth >= 768;
    setEnable3D(!reduced && wideEnough);

    if (!reduced) {
      const ctx = gsap.context(() => {
        gsap.from('.hero-stagger', {
          y: 18,
          opacity: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });
      });
      return () => ctx.revert();
    }
  }, []);

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-white/10 gradient-hero-glow pt-12 pb-16 md:pt-20 md:pb-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Messaging */}
        <div className="lg:col-span-6 space-y-6">
          <div className="hero-stagger inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10">
            <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
            <span className="text-[11px] font-mono tracking-[0.14em] uppercase text-[#38BDF8] font-semibold">
              Make in India Class-1 OEM · Engineered Since 2004
            </span>
          </div>

          <h1 className="hero-stagger text-3xl sm:text-5xl xl:text-6xl font-extrabold tracking-tight text-white leading-[1.06]">
            Secure Every Connection.{' '}
            <span className="text-gradient-tricolor block sm:inline">Empower Every Network.</span>
          </h1>

          <p className="hero-stagger text-sm sm:text-base md:text-lg text-slate-300 leading-relaxed max-w-xl">
            Intelligent networking and cybersecurity solutions engineered to connect, protect and simplify modern
            digital infrastructure across enterprises, branches, and operational environments.
          </p>

          <div className="hero-stagger flex flex-wrap items-center gap-3.5 pt-2">
            <Link
              href="/solutions"
              className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#0A9CFF] via-[#6D28D9] to-[#E11D48] text-white font-bold text-xs sm:text-sm inline-flex items-center gap-2 hover:brightness-110 transition-all shadow-[0_0_26px_rgba(10,156,255,0.35)]"
            >
              <span>Explore Our Solutions</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/about"
              className="px-6 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 text-white font-semibold text-xs sm:text-sm inline-flex items-center gap-2 border border-white/15 hover:border-[#38BDF8]/50 transition-all"
            >
              <ShieldCheck className="w-4 h-4 text-[#38BDF8]" />
              <span>Discover AnexGATE</span>
            </Link>
          </div>

          {/* Grounded Capabilities Strip */}
          <div className="hero-stagger pt-4 grid grid-cols-3 gap-3 max-w-lg border-t border-white/10">
            <div>
              <span className="text-xs font-mono text-[#E11D48] font-bold block">USG AG25–AG5000</span>
              <span className="text-[11px] text-slate-400">Next-Gen UTM Firewall</span>
            </div>
            <div>
              <span className="text-xs font-mono text-[#38BDF8] font-bold block">ACE SD-WAN</span>
              <span className="text-[11px] text-slate-400">Multi-WAN + LTE Failover</span>
            </div>
            <div>
              <span className="text-xs font-mono text-[#10B981] font-bold block">VPN &amp; Cloud NMS</span>
              <span className="text-[11px] text-slate-400">AnexConnect &amp; AnexHub</span>
            </div>
          </div>
        </div>

        {/* Right 3D Interactive Scene / Accessible Fallback */}
        <div className="lg:col-span-6">
          <div className="relative h-[340px] sm:h-[420px] lg:h-[470px] rounded-2xl border border-white/10 bg-[#070B14]/85 overflow-hidden cmd-animated-border shadow-2xl">
            <div className="absolute top-3.5 left-4 z-10 flex items-center gap-2 px-3 py-1 rounded-full bg-[#05070B]/85 border border-white/10 text-[10px] font-mono text-slate-200">
              <Radio className="w-3 h-3 text-[#10B981]" />
              <span>ANEXGATE SECURITY FABRIC</span>
            </div>

            {enable3D ? (
              <>
                <ThreeScene />
                <div className="absolute bottom-3 right-4 z-10 pointer-events-none flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#05070B]/80 border border-white/10 text-[10px] font-mono text-slate-300">
                  <Rotate3D className="w-3.5 h-3.5 text-[#38BDF8]" />
                  <span>Drag to orbit · Hover nodes</span>
                </div>
              </>
            ) : (
              /* Accessible Lightweight Topology Fallback for Mobile / Reduced Motion */
              <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
                <svg viewBox="0 0 360 220" className="w-full max-w-[340px] h-auto" aria-hidden="true">
                  <circle cx="180" cy="110" r="78" fill="none" stroke="rgba(10,156,255,0.22)" strokeDasharray="4 4" />
                  <line x1="180" y1="110" x2="64" y2="52" stroke="#0A9CFF" strokeWidth="1.5" strokeOpacity="0.65" />
                  <line x1="180" y1="110" x2="296" y2="52" stroke="#8B5CF6" strokeWidth="1.5" strokeOpacity="0.65" />
                  <line x1="180" y1="110" x2="64" y2="170" stroke="#10B981" strokeWidth="1.5" strokeOpacity="0.65" />
                  <line x1="180" y1="110" x2="296" y2="170" stroke="#E11D48" strokeWidth="1.5" strokeOpacity="0.65" />
                  <circle cx="180" cy="110" r="24" fill="#0B1324" stroke="#0A9CFF" strokeWidth="2" />
                  <text x="180" y="113" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="bold">USG</text>
                  <circle cx="64" cy="52" r="14" fill="#0B1324" stroke="#38BDF8" strokeWidth="1.5" />
                  <text x="64" y="55" textAnchor="middle" fill="#CBD5E1" fontSize="7">ACE</text>
                  <circle cx="296" cy="52" r="14" fill="#0B1324" stroke="#8B5CF6" strokeWidth="1.5" />
                  <text x="296" y="55" textAnchor="middle" fill="#CBD5E1" fontSize="7">NMS</text>
                  <circle cx="64" cy="170" r="14" fill="#0B1324" stroke="#10B981" strokeWidth="1.5" />
                  <text x="64" y="173" textAnchor="middle" fill="#CBD5E1" fontSize="7">VPN</text>
                  <circle cx="296" cy="170" r="14" fill="#0B1324" stroke="#E11D48" strokeWidth="1.5" />
                  <text x="296" y="173" textAnchor="middle" fill="#CBD5E1" fontSize="7">OT</text>
                </svg>
                <p className="text-xs text-slate-300 mt-2">
                  Unified Security Gateways · ACE SD-WAN · VPN Hubs · AnexConnect
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
