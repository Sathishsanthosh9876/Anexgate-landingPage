'use client';

import React, { useEffect, useState } from 'react';
import { GraduationCap, Layers, Network, Calculator, ArrowUpRight } from 'lucide-react';
import { ANEXDRAW_URL } from '@/data/ecosystem';

const LAB_MODULES = [
  {
    tag: 'MODULE 01',
    accent: '#0284C7',
    bgTint: 'from-sky-50/90 to-white',
    href: ANEXDRAW_URL,
    icon: Layers,
    title: '197 Topology Templates',
    description:
      'Explore interactive cybersecurity, SD-WAN, SOC, IoT/SCADA, VLSI, and enterprise infrastructure blueprints inside AnexDRAW.',
  },
  {
    tag: 'MODULE 02',
    accent: '#059669',
    bgTint: 'from-emerald-50/90 to-white',
    href: ANEXDRAW_URL,
    icon: Network,
    title: 'Packet Walkthrough & Quiz',
    description:
      'Trace live animated packet flow hop-by-hop across gateways and firewalls, then test mastery with built-in click-to-reveal quizzes.',
  },
  {
    tag: 'MODULE 03',
    accent: '#7C3AED',
    bgTint: 'from-violet-50/90 to-white',
    href: ANEXDRAW_URL,
    icon: Calculator,
    title: 'CIDR & Auto-Topology Lab',
    description:
      'Calculate IPv4 subnets and standard ports, generate diagrams directly from text/Mermaid/PlantUML, and export high-res visuals.',
  },
];

export default function LearningLabIntroSection() {
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % LAB_MODULES.length);
    }, 3000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section
      id="learning-lab-intro"
      className="py-12 md:py-16 bg-[#F4F8FD] relative overflow-hidden"
      style={{
        backgroundImage: 'radial-gradient(ellipse at 18% 50%, rgba(124,58,237,0.08), transparent 55%)',
      }}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Clean Borderless Editorial Pillar */}
        <div className="lg:col-span-4 space-y-4">
          <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-mono uppercase tracking-[0.15em] text-[#7C3AED] font-bold bg-violet-50/90 border border-violet-200/80 px-3.5 py-1.5 rounded-full shadow-sm">
            <GraduationCap className="w-4 h-4" />
            <span>AnexDRAW Learning Lab</span>
          </span>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 leading-[1.08]">
            Understand the Network.{' '}
            <span className="text-gradient-tricolor block mt-1">Learn Inside AnexDRAW.</span>
          </h2>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Built openly for college students, diploma learners, and network engineers—step directly into our
            interactive AnexDRAW Studio for guided packet walkthroughs, architecture templates, quizzes, and CIDR tools.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href={ANEXDRAW_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#0A9CFF] text-white font-bold text-sm sm:text-base inline-flex items-center gap-2 hover:brightness-110 transition-all glossy-btn-primary"
            >
              <span>Launch AnexDRAW Learning Lab</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Right: 3 Clean Animated Visual Cards */}
        <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-5 items-stretch">
          {LAB_MODULES.map((mod, idx) => {
            const Icon = mod.icon;
            const isActive = idx === activeIdx;
            return (
              <div
                key={mod.tag}
                onMouseEnter={() => setActiveIdx(idx)}
                className={`group rounded-3xl border border-white/95 bg-gradient-to-b ${mod.bgTint} backdrop-blur-xl p-5 flex flex-col justify-between h-full transition-all duration-500 ${
                  isActive
                    ? '-translate-y-1.5 shadow-[0_22px_48px_-12px_rgba(15,23,42,0.15),inset_0_1.5px_0_rgba(255,255,255,1)]'
                    : 'shadow-[0_12px_32px_-12px_rgba(15,23,42,0.08),inset_0_1.5px_0_rgba(255,255,255,1)] hover:-translate-y-1'
                }`}
                style={{ borderTop: `3.5px solid ${mod.accent}` }}
              >
                <div className="space-y-4">
                  {/* Top Header */}
                  <div className="flex items-center justify-between">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center bg-white border border-slate-200/70 shadow-sm group-hover:scale-110 transition-transform duration-300"
                      style={{ color: mod.accent }}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-mono font-bold text-slate-500">{mod.tag}</span>
                  </div>

                  {/* Mini Animated Visual Box */}
                  <div className="h-28 rounded-2xl bg-white/95 border border-slate-200/80 p-3 flex items-center justify-center overflow-hidden shadow-inner relative">
                    {idx === 0 && (
                      <svg viewBox="0 0 220 84" className="w-full h-full" aria-hidden="true">
                        <path
                          d="M40,42 L110,20 L180,42 L110,64 Z"
                          fill="#E0F2FE"
                          stroke="#0284C7"
                          strokeWidth="1.5"
                          strokeDasharray="4 3"
                          className="animate-packet-dash"
                        />
                        <circle cx="40" cy="42" r="8" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2" />
                        <circle cx="110" cy="20" r="8" fill="#0284C7" />
                        <circle cx="180" cy="42" r="8" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2" />
                        <circle cx="110" cy="64" r="8" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2" />
                        <text x="110" y="45" textAnchor="middle" fill="#0284C7" fontSize="9" fontWeight="800" fontFamily="monospace">
                          197+ TEMPLATES
                        </text>
                      </svg>
                    )}
                    {idx === 1 && (
                      <svg viewBox="0 0 220 84" className="w-full h-full" aria-hidden="true">
                        <line x1="30" y1="42" x2="190" y2="42" stroke="#D1FAE5" strokeWidth="4" strokeLinecap="round" />
                        <line
                          x1="30"
                          y1="42"
                          x2="190"
                          y2="42"
                          stroke="#059669"
                          strokeWidth="2.5"
                          strokeDasharray="8 6"
                          className="animate-packet-dash"
                        />
                        <rect x="16" y="28" width="32" height="28" rx="6" fill="#FFFFFF" stroke="#059669" strokeWidth="1.8" />
                        <text x="32" y="45" textAnchor="middle" fill="#059669" fontSize="9" fontWeight="700" fontFamily="monospace">PC</text>
                        <rect x="92" y="24" width="36" height="36" rx="8" fill="#ECFDF5" stroke="#059669" strokeWidth="2" />
                        <text x="110" y="45" textAnchor="middle" fill="#059669" fontSize="9" fontWeight="800" fontFamily="monospace">FW</text>
                        <rect x="172" y="28" width="32" height="28" rx="6" fill="#FFFFFF" stroke="#059669" strokeWidth="1.8" />
                        <text x="188" y="45" textAnchor="middle" fill="#059669" fontSize="9" fontWeight="700" fontFamily="monospace">✓</text>
                      </svg>
                    )}
                    {idx === 2 && (
                      <svg viewBox="0 0 220 84" className="w-full h-full" aria-hidden="true">
                        <rect x="14" y="12" width="192" height="60" rx="8" fill="#F5F3FF" stroke="#7C3AED" strokeOpacity="0.4" />
                        <text x="26" y="32" fill="#7C3AED" fontSize="9.5" fontWeight="700" fontFamily="monospace">
                          $ cidr 192.168.1.0/24
                        </text>
                        <text x="26" y="48" fill="#475569" fontSize="8.5" fontFamily="monospace">
                          Hosts: 254 · Mask: .255.0
                        </text>
                        <text x="26" y="62" fill="#059669" fontSize="8.5" fontWeight="700" fontFamily="monospace">
                          → Auto-Topology Ready ✓
                        </text>
                      </svg>
                    )}
                  </div>

                  {/* Title & Description */}
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-slate-900">{mod.title}</h3>
                    <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">{mod.description}</p>
                  </div>
                </div>

                {/* Footer Link */}
                <a
                  href={mod.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pt-4 mt-5 border-t border-slate-200/80 inline-flex items-center justify-between text-xs sm:text-sm font-mono font-bold text-[#0284C7] hover:text-slate-900 transition-colors"
                >
                  <span>Open in AnexDRAW</span>
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
