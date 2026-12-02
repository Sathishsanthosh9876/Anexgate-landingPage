import React from 'react';
import Link from 'next/link';
import { ExternalLink, Building2, Shield, Cpu, PackageCheck, ArrowRight } from 'lucide-react';
import { GROUP_COMPANIES, GroupCompany } from '@/data/ecosystem';

function getCompanyIcon(id: string) {
  switch (id) {
    case 'ssspl':
      return <Building2 className="w-5 h-5 text-[#8B5CF6]" />;
    case 'anexsecure':
      return <Shield className="w-5 h-5 text-[#E11D48]" />;
    case 'anextech':
      return <Cpu className="w-5 h-5 text-[#8B5CF6]" />;
    case 'anexvm':
      return <PackageCheck className="w-5 h-5 text-[#10B981]" />;
    case 'anexgate':
    default:
      return <Shield className="w-5 h-5 text-[#38BDF8]" />;
  }
}

export default function GroupEcosystemSection() {
  const sisterCompanies: GroupCompany[] = GROUP_COMPANIES.filter((g) => g.id !== 'anexgate');

  return (
    <section id="group-companies" className="reveal-section py-16 md:py-24 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <span className="text-xs font-mono uppercase tracking-[0.15em] text-[#8B5CF6] font-semibold">
              Corporate Group Ecosystem
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold text-white mt-2">
              Part of the SSSPL Technology Group
            </h2>
          </div>
          <Link
            href="/ecosystem"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#38BDF8] hover:text-white transition-colors"
          >
            <span>Explore Group &amp; Partner Program</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Parent & Sister Entities Diagram Layout */}
        <div className="p-6 rounded-2xl cyber-card border-[#0A9CFF]/30 mb-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-2xl">
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#38BDF8]">
              Primary Networking &amp; Cybersecurity Brand
            </span>
            <h3 className="text-xl font-bold text-white">AnexGATE (anexgate.com)</h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Delivers dedicated firewalls, SD-WAN routers, VPN concentrators, cloud management, captive portal AAA,
              and OT defense—alongside distinct sister organizations under the Smile Security &amp; Surveillance Pvt. Ltd.
              group umbrella.
            </p>
          </div>
          <Link
            href="/about"
            className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-[#0A9CFF] text-white hover:text-[#05070B] text-xs font-bold shrink-0 transition-colors"
          >
            Group Architecture
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {sisterCompanies.map((company) => (
            <div
              key={company.id}
              className="p-5 rounded-2xl cyber-card flex flex-col justify-between space-y-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center">
                    {getCompanyIcon(company.id)}
                  </div>
                  <span className="text-[10px] font-mono text-slate-300 bg-white/5 border border-white/10 px-2 py-0.5 rounded">
                    {company.relationship === 'Parent & Integration Entity' ? 'Parent Entity' : 'Sister Brand'}
                  </span>
                </div>

                <h3 className="text-base font-bold text-white">{company.name}</h3>
                <p className="text-[11px] font-mono text-[#38BDF8] mt-0.5 mb-2">{company.focus}</p>
                <p className="text-xs text-slate-300 leading-relaxed">{company.description}</p>
              </div>

              <a
                href={company.url}
                target="_blank"
                rel="noopener noreferrer"
                className="pt-3 border-t border-white/10 inline-flex items-center justify-between text-xs font-mono text-[#38BDF8] hover:text-white transition-colors"
              >
                <span>{company.domain}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
