import React from 'react';
import Link from 'next/link';
import { GROUP_COMPANIES, PARTNER_PROGRAM_TIERS } from '@/data/ecosystem';
import { Network, Handshake, ArrowRight, CheckCircle2, Mail } from 'lucide-react';

export default function EcosystemContent() {
  return (
    <main id="main-content" className="min-h-screen bg-[#F4F8FD] text-slate-900 cyber-grid pt-10 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="max-w-3xl mb-10">
          <span className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-[0.15em] text-[#0284C7] glossy-pill px-3 py-1 rounded-full">
            <Network className="w-3.5 h-3.5" />
            <span>Unified Group Ecosystem</span>
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 mt-4">
            One Group Platform Across <span className="text-gradient-tricolor">Five Brands</span>
          </h1>
          <p className="mt-4 text-slate-600 text-sm sm:text-base leading-relaxed">
            AnexGATE anchors the networking and cybersecurity stack within Smile Security &amp; Surveillance Pvt. Ltd.
            (SSSPL), operating alongside our sister divisions—<strong className="text-slate-900">AnexSECURE</strong>,{' '}
            <strong className="text-slate-900">AnexTECH</strong>, and <strong className="text-slate-900">AnexVM</strong>—and
            our authorized channel partner network.
          </p>
        </div>

        {/* Group Ecosystem Overview (Anchored IDs — Zero External Links) */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Group Business Ecosystem</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {GROUP_COMPANIES.map((company) => (
              <div
                key={company.id}
                id={company.id}
                className="scroll-mt-24 p-6 rounded-2xl cyber-card flex flex-col justify-between space-y-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-[#0284C7] bg-sky-50 border border-sky-200/80 px-2.5 py-0.5 rounded">
                      {company.relationship}
                    </span>
                    <span className="text-[10px] font-mono text-slate-600 glossy-pill px-2.5 py-0.5 rounded-full">
                      {company.domain}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mt-3">{company.name}</h3>
                  <p className="text-[11px] font-mono text-slate-500 mb-2">{company.focus}</p>
                  <p className="text-xs text-slate-600 leading-relaxed">{company.description}</p>
                </div>

                <div className="pt-3 border-t border-slate-200/80 flex items-center justify-between gap-2 text-xs font-mono">
                  <a
                    href={`mailto:${company.contactEmail}`}
                    className="inline-flex items-center gap-1.5 text-slate-600 hover:text-slate-900 transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5 text-[#0284C7]" />
                    <span>{company.contactEmail}</span>
                  </a>
                  <Link href="/work-with-us" className="text-[#0284C7] hover:text-slate-900 font-semibold inline-flex items-center gap-1">
                    <span>Collaborate</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Channel Partner Program */}
        <section className="mb-10">
          <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-[#059669] mb-2">
            <Handshake className="w-4 h-4" />
            <span>Partner With AnexGATE</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-6">
            Authorized Channel, ISP &amp; Integration Programs
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PARTNER_PROGRAM_TIERS.map((tier) => (
              <div key={tier.title} className="p-6 rounded-2xl cyber-card cyber-card-purple flex flex-col justify-between">
                <div>
                  <h3 className="text-base font-bold text-slate-900 mb-1">{tier.title}</h3>
                  <p className="text-[11px] font-mono font-semibold text-[#7C3AED] mb-4">{tier.audience}</p>
                  <ul className="space-y-2.5">
                    {tier.benefits.map((b) => (
                      <li key={b} className="flex items-start gap-2 text-xs text-slate-600 leading-relaxed">
                        <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" />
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
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Collaborate Across Our Partner Ecosystem</h2>
          <p className="text-xs sm:text-sm text-slate-600 max-w-xl mx-auto mb-6">
            Engage our Bengaluru channel and pre-sales architects for solution sizing, commercial onboarding, and
            multi-site deployment support.
          </p>
          <Link
            href="/work-with-us"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#0A9CFF] via-[#7C3AED] to-[#E11D48] text-white font-bold text-xs sm:text-sm hover:brightness-110 transition-all glossy-btn-primary"
          >
            <span>Collaborate With Us</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </main>
  );
}
