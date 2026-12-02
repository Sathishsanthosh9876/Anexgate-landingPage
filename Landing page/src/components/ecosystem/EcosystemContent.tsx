import React from 'react';
import Link from 'next/link';
import { GROUP_COMPANIES, PARTNER_PROGRAM_TIERS } from '@/data/ecosystem';
import { Network, Handshake, ExternalLink, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function EcosystemContent() {
  return (
    <main id="main-content" className="min-h-screen bg-[#05070B] text-slate-100 cyber-grid pt-12 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="max-w-3xl mb-14">
          <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.15em] text-[#38BDF8] bg-[#0A9CFF]/10 border border-[#0A9CFF]/30 px-3 py-1 rounded-full">
            <Network className="w-3.5 h-3.5" />
            <span>Ecosystem &amp; Channel Network</span>
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mt-4">
            Group Brands &amp; <span className="text-gradient-tricolor">Channel Alliances</span>
          </h1>
          <p className="mt-4 text-slate-300 text-sm sm:text-base leading-relaxed">
            Explore how AnexGATE operates alongside parent entity SSSPL and specialized sister companies
            AnexSECURE, AnexTECH, and AnexVM—plus our structured Channel Partner Program for SIs, MSPs, and ISPs.
          </p>
        </div>

        {/* Verified Group Companies */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-white mb-6">Group Business Ecosystem</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {GROUP_COMPANIES.map((company) => (
              <div key={company.id} className="p-6 rounded-2xl cyber-card flex flex-col justify-between space-y-4">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#38BDF8] bg-[#0A9CFF]/10 border border-[#0A9CFF]/30 px-2.5 py-0.5 rounded">
                    {company.relationship}
                  </span>
                  <h3 className="text-lg font-bold text-white mt-3">{company.name}</h3>
                  <p className="text-[11px] font-mono text-slate-400 mb-2">{company.focus}</p>
                  <p className="text-xs text-slate-300 leading-relaxed">{company.description}</p>
                </div>

                <a
                  href={company.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pt-3 border-t border-white/10 inline-flex items-center justify-between text-xs font-mono text-[#38BDF8] hover:text-white"
                >
                  <span>{company.domain}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* Channel Partner Program */}
        <section className="mb-14">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#10B981] mb-2">
            <Handshake className="w-4 h-4" />
            <span>Partner With AnexGATE</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-6">
            Authorized Channel, ISP &amp; Integration Programs
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PARTNER_PROGRAM_TIERS.map((tier) => (
              <div key={tier.title} className="p-6 rounded-2xl cyber-card cyber-card-purple flex flex-col justify-between">
                <div>
                  <h3 className="text-base font-bold text-white mb-1">{tier.title}</h3>
                  <p className="text-[11px] font-mono text-[#8B5CF6] mb-4">{tier.audience}</p>
                  <ul className="space-y-2.5">
                    {tier.benefits.map((b) => (
                      <li key={b} className="flex items-start gap-2 text-xs text-slate-300 leading-relaxed">
                        <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="p-8 rounded-2xl cyber-card text-center">
          <h2 className="text-2xl font-bold text-white mb-2">Become an AnexGATE Channel Partner</h2>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto mb-6">
            Connect with our Bengaluru channel team for pre-sales solution architecture, margin structures, and
            regional integration support.
          </p>
          <Link
            href="/work-with-us"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#0A9CFF] via-[#6D28D9] to-[#E11D48] text-white font-bold text-xs sm:text-sm hover:brightness-110 transition-all"
          >
            <span>Work With Our Team</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </main>
  );
}
