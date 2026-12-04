import React from 'react';
import Link from 'next/link';
import { FileText, BookOpen, ArrowRight } from 'lucide-react';
import { COMPANY_INFO } from '@/data/ecosystem';

const VERIFIED_RESOURCES = [
  {
    code: 'DOC-01',
    type: 'Technical Docs Hub',
    title: `AnexGATE Engineering Manuals (${COMPANY_INFO.docsDomain})`,
    detail: 'Official appliance deployment guides, VPN rule walkthroughs, and configuration standards.',
    href: '/resources',
    cta: 'Open Docs Index',
  },
  {
    code: 'DOC-02',
    type: 'Hardware Datasheets',
    title: 'USG (AG25–AG5000 Plus), ACE SD-WAN & VPN Series Specs',
    detail: 'Verified model specification PDFs available directly upon engineering consultation.',
    href: '/work-with-us',
    cta: 'Request Official Specs',
  },
  {
    code: 'DOC-03',
    type: 'Client Software',
    title: 'Windows, macOS, Android & iOS VPN Clients + AnexDebug',
    detail: 'Cross-platform remote client utilities and diagnostic toolkits documented within Briefs & Docs.',
    href: '/resources',
    cta: 'Browse Architecture Briefs',
  },
];

export default function ResourcesTeaserSection() {
  return (
    <section id="resources-teaser" className="py-12 md:py-16 bg-[#EEF4FC]/80 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-7">
          <div>
            <span className="text-xs sm:text-sm font-mono uppercase tracking-[0.15em] text-[#0284C7] font-bold">
              Architecture Briefs &amp; Technical Library
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold text-slate-900 mt-1.5">
              Verified Manuals &amp; Specification Index
            </h2>
          </div>

          <Link
            href="/resources"
            className="inline-flex items-center gap-2 text-sm font-mono uppercase tracking-wider text-[#0284C7] hover:text-slate-900 font-semibold transition-colors"
          >
            <span>Explore Full Library</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="space-y-3">
          {VERIFIED_RESOURCES.map((res) => (
            <div
              key={res.code}
              className="ledger-row-item cmd-ledger-row px-5 py-4 flex flex-col md:flex-row md:items-center justify-between gap-3"
            >
              <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5">
                <span className="text-sm font-mono font-bold text-[#0284C7] shrink-0">{res.code}</span>
                <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase text-slate-700 glossy-pill px-3 py-1 rounded-md w-fit shrink-0">
                  {res.code === 'DOC-01' ? (
                    <BookOpen className="w-3.5 h-3.5 text-[#059669]" />
                  ) : (
                    <FileText className="w-3.5 h-3.5 text-[#7C3AED]" />
                  )}
                  <span>{res.type}</span>
                </span>
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-slate-900">{res.title}</h3>
                  <p className="text-sm text-slate-600 mt-0.5">{res.detail}</p>
                </div>
              </div>

              <Link
                href={res.href}
                className="inline-flex items-center gap-1.5 text-sm font-mono font-bold text-[#0284C7] hover:text-slate-900 shrink-0"
              >
                <span>{res.cta}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
