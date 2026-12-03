import React from 'react';
import { GraduationCap, Layers, Network, Calculator, ArrowUpRight } from 'lucide-react';
import { ANEXDRAW_URL } from '@/data/ecosystem';

const LAB_SHOWCASE_TILES = [
  {
    stepOffset: 'lg:mt-0',
    tag: 'MODULE 01',
    accent: '#0284C7',
    wash: 'linear-gradient(155deg, rgba(255,255,255,0.94), rgba(232,244,255,0.88))',
    href: ANEXDRAW_URL,
    icon: <Layers className="w-6 h-6 text-[#0284C7]" />,
    title: '197 Topology Templates',
    description:
      'Explore interactive cybersecurity, SD-WAN, SOC, IoT/SCADA, VLSI, and enterprise infrastructure blueprints inside AnexDRAW.',
  },
  {
    stepOffset: 'lg:mt-3',
    tag: 'MODULE 02',
    accent: '#059669',
    wash: 'linear-gradient(155deg, rgba(255,255,255,0.94), rgba(232,251,244,0.88))',
    href: ANEXDRAW_URL,
    icon: <Network className="w-6 h-6 text-[#059669]" />,
    title: 'Packet Walkthrough & Quiz',
    description:
      'Trace live animated packet flow hop-by-hop across gateways and firewalls, then test mastery with built-in click-to-reveal quizzes.',
  },
  {
    stepOffset: 'lg:mt-6',
    tag: 'MODULE 03',
    accent: '#7C3AED',
    wash: 'linear-gradient(155deg, rgba(255,255,255,0.94), rgba(242,237,255,0.88))',
    href: ANEXDRAW_URL,
    icon: <Calculator className="w-6 h-6 text-[#7C3AED]" />,
    title: 'CIDR & Auto-Topology Lab',
    description:
      'Calculate IPv4 subnets and standard ports, generate diagrams directly from text/Mermaid/PlantUML, and export high-res visuals.',
  },
];

export default function LearningLabIntroSection() {
  return (
    <section
      id="learning-lab-intro"
      className="py-12 md:py-16 bg-[#F4F8FD] relative overflow-hidden"
      style={{
        backgroundImage: 'radial-gradient(ellipse at 18% 50%, rgba(124,58,237,0.08), transparent 55%)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Clean Borderless Editorial Pillar */}
        <div className="lg:col-span-5 space-y-4">
          <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.15em] text-[#7C3AED] font-bold bg-violet-50/90 border border-violet-200/80 px-3 py-1 rounded-full shadow-sm">
            <GraduationCap className="w-4 h-4" />
            <span>AnexDRAW Learning Lab</span>
          </span>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 leading-[1.08]">
            Understand the Network.{' '}
            <span className="text-gradient-tricolor block mt-1">Learn Inside AnexDRAW.</span>
          </h2>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Built openly for college students, diploma learners, and network engineers—step directly into our
            interactive AnexDRAW Studio for guided packet walkthroughs, architecture templates, quizzes, and CIDR tools.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href={ANEXDRAW_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#0A9CFF] text-white font-bold text-xs sm:text-sm inline-flex items-center gap-2 hover:brightness-110 transition-all glossy-btn-primary"
            >
              <span>Launch AnexDRAW Learning Lab</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Right Diagonal Stepped Showcase Tiles (.lab-step-tile rises stepped from bottom, Zero Hover) */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-5 items-start">
          {LAB_SHOWCASE_TILES.map((tile) => (
            <div
              key={tile.tag}
              className={`lab-step-tile ${tile.stepOffset} rounded-2xl border border-white backdrop-blur-xl p-6 flex flex-col justify-between min-h-[260px] shadow-[0_14px_36px_-12px_rgba(15,23,42,0.12),inset_0_1.5px_0_rgba(255,255,255,1)]`}
              style={{ background: tile.wash, borderTopColor: tile.accent, borderTopWidth: '3px' }}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  {tile.icon}
                  <span className="text-[10px] font-mono text-slate-500 font-semibold">{tile.tag}</span>
                </div>
                <h3 className="text-lg font-bold text-slate-900">{tile.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{tile.description}</p>
              </div>

              <a
                href={tile.href}
                target="_blank"
                rel="noopener noreferrer"
                className="pt-4 mt-4 border-t border-slate-200/80 inline-flex items-center justify-between text-xs font-mono font-bold text-[#0284C7] hover:text-slate-900 transition-colors"
              >
                <span>Open in AnexDRAW</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
