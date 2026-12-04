import React from 'react';
import Link from 'next/link';
import { Building2, Shield, Cpu, MapPin, ArrowRight } from 'lucide-react';
import { COMPANY_INFO } from '@/data/ecosystem';

const HERITAGE_PILLARS = [
  {
    code: '01',
    accent: '#E11D48',
    icon: <Shield className="w-5 h-5 text-[#E11D48]" />,
    title: `Founded ${COMPANY_INFO.foundedYear}`,
    detail: 'Two decades focused on indigenous network security appliances & software.',
  },
  {
    code: '02',
    accent: '#10B981',
    icon: <Cpu className="w-5 h-5 text-[#10B981]" />,
    title: 'Class-1 OEM',
    detail: 'Aligned with Make in India domestic value-addition & GeM procurement.',
  },
  {
    code: '03',
    accent: '#8B5CF6',
    icon: <Building2 className="w-5 h-5 text-[#8B5CF6]" />,
    title: 'In-House R&D',
    detail: 'Direct Bengaluru engineering ownership of hardware, routing & UI software.',
  },
  {
    code: '04',
    accent: '#0284C7',
    icon: <MapPin className="w-5 h-5 text-[#0284C7]" />,
    title: 'Bengaluru & Delhi',
    detail: 'Headquarters & North India branch office with dedicated sales & support.',
  },
];

const MILESTONES = [
  { year: '2004', label: 'AnexGATE Founded', sub: 'Initiated by MD Rahul Gupta', color: '#E11D48' },
  { year: '2006+', label: 'SSSPL Integration Umbrella', sub: 'Bengaluru Corporate Platform', color: '#7C3AED' },
  { year: 'CLASS-1', label: 'Make in India OEM', sub: 'Domestic Hardware & R&D', color: '#059669' },
  { year: 'NOW', label: 'USG + ACE + Cloud Stack', sub: 'Perimeter, SD-WAN & Learning Lab', color: '#0284C7' },
];

export default function TrustIntroSection() {
  return (
    <section className="py-12 md:py-16 bg-[#EEF4FC]/80 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Typographic Manifesto */}
          <div className="lg:col-span-5 space-y-3.5 trust-manifesto">
            <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-mono uppercase tracking-[0.16em] text-[#0284C7] font-bold">
              <span className="w-6 h-px bg-[#0284C7]" />
              <span>Who We Are &amp; Origin</span>
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold text-slate-900 leading-tight">
              Flagship Cyber &amp; Edge Brand Under <span className="text-gradient-cyan">SSSPL</span>
            </h2>
            <p className="text-base sm:text-[17px] text-slate-600 leading-relaxed">
              Established in {COMPANY_INFO.foundedYear} by {COMPANY_INFO.founderAndMd} under{' '}
              <strong className="text-slate-900">{COMPANY_INFO.parentCompany}</strong>, AnexGATE anchors our group&apos;s
              networking &amp; cybersecurity engineering—alongside specialized sister initiatives in physical security
              (<strong className="text-slate-900">AnexSECURE</strong>), electronics manufacturing (<strong className="text-slate-900">AnexTECH</strong>), and automated logistics dimensioning (<strong className="text-slate-900">AnexVM</strong>).
            </p>
            <div className="pt-1">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-sm font-mono font-bold text-[#0284C7] hover:text-slate-900 transition-colors"
              >
                <span>Explore Who We Are</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Right Interlocking Architectural Monolith Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {HERITAGE_PILLARS.map((item) => (
              <div
                key={item.code}
                className="trust-pillar cmd-monolith relative p-6 rounded-2xl overflow-hidden"
              >
                <span
                  className="cmd-scan-line pointer-events-none absolute top-0 left-0 w-1/2 h-[2px]"
                  style={{ background: `linear-gradient(90deg, transparent, ${item.accent}, transparent)` }}
                  aria-hidden="true"
                />
                <span className="absolute top-3 right-3.5 text-xs font-mono text-slate-400 font-semibold">
                  +{item.code}
                </span>

                <div className="mb-3">{item.icon}</div>
                <h3 className="text-lg font-bold text-slate-900">{item.title}</h3>
                <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Visual Timeline Infographic Strip */}
        <div className="rounded-2xl glossy-surface p-5 sm:p-6">
          <div className="text-xs sm:text-sm font-mono uppercase tracking-[0.14em] text-slate-500 font-semibold mb-4">
            Evolution Infographic · Indigenous Security Timeline
          </div>
          <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="hidden lg:block absolute top-3.5 left-[8%] right-[8%] h-px bg-gradient-to-r from-[#E11D48] via-[#7C3AED] to-[#0284C7] opacity-45" aria-hidden="true" />
            {MILESTONES.map((ms) => (
              <div key={ms.year} className="relative flex flex-col items-start space-y-2">
                <div className="flex items-center gap-2.5">
                  <span
                    className="w-7 h-7 rounded-full bg-white border-2 flex items-center justify-center text-xs font-mono font-bold z-10 shadow-sm"
                    style={{ borderColor: ms.color, color: ms.color }}
                  >
                    ●
                  </span>
                  <span className="text-sm font-mono font-bold" style={{ color: ms.color }}>
                    {ms.year}
                  </span>
                </div>
                <div className="pl-9 sm:pl-0">
                  <h3 className="text-base font-bold text-slate-900">{ms.label}</h3>
                  <p className="text-sm text-slate-600">{ms.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
