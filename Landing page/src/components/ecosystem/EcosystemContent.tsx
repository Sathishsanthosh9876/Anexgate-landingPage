import React from 'react';
import Link from 'next/link';
import { PARTNER_PROGRAM_TIERS } from '@/data/ecosystem';
import { Network, Handshake, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function EcosystemContent() {
  return (
    <main id="main-content" className="min-h-screen bg-[#F4F8FD] text-slate-900 cyber-grid pt-10 pb-16">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10">
          <span className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-[0.15em] text-[#0284C7] glossy-pill px-3 py-1 rounded-full">
            <Network className="w-3.5 h-3.5" />
            <span>Partner &amp; OEM Ecosystem</span>
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 mt-4">
            AnexGATE Authorized <span className="text-gradient-tricolor">Partner Network</span>
          </h1>
          <p className="mt-4 text-slate-600 text-sm sm:text-base leading-relaxed">
            AnexGATE partners with telecom operators, managed service providers, and system integrators across India to
            deliver indigenous Make-in-India firewalls, bonded Multi-WAN SD-WAN, and centralized cloud networking.
          </p>
        </div>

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
                  <p className="text-xs font-mono font-semibold text-[#7C3AED] mb-4">{tier.audience}</p>
                  <ul className="space-y-2.5">
                    {tier.benefits.map((b) => (
                      <li key={b} className="flex items-start gap-2 text-sm text-slate-600 leading-relaxed">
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
