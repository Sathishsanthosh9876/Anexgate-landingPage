import React from 'react';
import Link from 'next/link';
import { Building2, Shield, Cpu, PackageCheck, ArrowRight } from 'lucide-react';
import { GROUP_COMPANIES, GroupCompany } from '@/data/ecosystem';

function getCompanyVisual(id: string) {
  switch (id) {
    case 'ssspl':
      return { icon: <Building2 className="w-5 h-5 text-[#7C3AED]" />, capColor: '#7C3AED' };
    case 'anexsecure':
      return { icon: <Shield className="w-5 h-5 text-[#E11D48]" />, capColor: '#E11D48' };
    case 'anextech':
      return { icon: <Cpu className="w-5 h-5 text-[#0284C7]" />, capColor: '#0284C7' };
    case 'anexvm':
    default:
      return { icon: <PackageCheck className="w-5 h-5 text-[#059669]" />, capColor: '#059669' };
  }
}

export default function GroupEcosystemSection() {
  const sisterCompanies: GroupCompany[] = GROUP_COMPANIES.filter((g) => g.id !== 'anexgate');

  return (
    <section id="group-companies" className="py-12 md:py-16 bg-[#F4F8FD]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-7">
          <div>
            <span className="text-xs sm:text-sm font-mono uppercase tracking-[0.15em] text-[#7C3AED] font-bold">
              Unified Enterprise Architecture
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold text-slate-900 mt-1.5">
              One Parent Ecosystem · Five Specialized Pillars
            </h2>
          </div>
          <Link
            href="/ecosystem"
            className="inline-flex items-center gap-2 text-sm font-mono uppercase tracking-wider text-[#0284C7] hover:text-slate-900 font-semibold transition-colors"
          >
            <span>Explore Group Structure</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Central Anchor Hub */}
        <div className="p-6 rounded-t-3xl rounded-b-lg glossy-surface border-[#0A9CFF]/30 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="space-y-1.5 max-w-3xl">
            <span className="text-xs font-mono uppercase tracking-wider text-[#0284C7] font-semibold">
              Primary Networking &amp; Cybersecurity Flagship · anexgate.com
            </span>
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900">AnexGATE Core Platform</h3>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Anchored within the <strong className="text-slate-900">Smile Security &amp; Surveillance Pvt. Ltd. (SSSPL)</strong>{' '}
              group—unifying cyber defense alongside <strong className="text-slate-900">AnexSECURE</strong>,{' '}
              <strong className="text-slate-900">AnexTECH</strong>, and <strong className="text-slate-900">AnexVM</strong>{' '}
              as specialized divisions inside this unified showcase.
            </p>
          </div>
          <Link
            href="/about"
            className="px-6 py-3 rounded-full bg-gradient-to-r from-[#0A9CFF] to-[#2563EB] hover:brightness-110 text-white text-sm font-bold shrink-0 transition-all glossy-btn-primary"
          >
            Who We Are
          </Link>
        </div>

        {/* Animated SVG Bus Connector Infographic on Desktop */}
        <div className="hidden lg:block w-full h-9 overflow-hidden" aria-hidden="true">
          <svg viewBox="0 0 1200 36" preserveAspectRatio="none" className="w-full h-full">
            <path d="M600,0 V16 H150 V36 M600,16 H450 V36 M600,16 H750 V36 M600,16 H1050 V36" fill="none" stroke="#0284C7" strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="5 5" className="animate-packet-dash" />
            <circle cx="600" cy="16" r="4" fill="#0284C7" />
            <circle cx="150" cy="16" r="3" fill="#7C3AED" />
            <circle cx="450" cy="16" r="3" fill="#E11D48" />
            <circle cx="750" cy="16" r="3" fill="#0284C7" />
            <circle cx="1050" cy="16" r="3" fill="#059669" />
          </svg>
        </div>

        {/* Internal Group Pillars (Zero Off-Site Redirects) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-4 lg:mt-0">
          {sisterCompanies.map((company) => {
            const vis = getCompanyVisual(company.id);
            return (
              <div
                key={company.id}
                className="eco-node-card rounded-2xl glossy-surface overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="h-1.5 w-full" style={{ backgroundColor: vis.capColor }} />
                  <div className="p-5 space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      {vis.icon}
                      <span className="text-xs font-mono text-slate-600 glossy-pill px-2.5 py-0.5 rounded-full">
                        {company.domain}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-slate-900">{company.name}</h3>
                    <p className="text-xs font-mono font-semibold text-[#0284C7]">{company.focus}</p>
                    <p className="text-sm text-slate-600 leading-relaxed">{company.description}</p>
                  </div>
                </div>

                <Link
                  href={company.internalHref}
                  className="mx-5 mb-4 pt-3 border-t border-slate-200/80 inline-flex items-center justify-between text-xs sm:text-sm font-mono font-semibold text-[#0284C7] hover:text-slate-900 transition-colors"
                >
                  <span>Inspect Group Capability</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
