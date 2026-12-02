import React from 'react';
import Link from 'next/link';
import { PhoneCall, ArrowRight } from 'lucide-react';
import { COMPANY_INFO } from '@/data/ecosystem';

export default function ContactCTASection() {
  return (
    <section
      id="contact"
      className="py-16 md:py-24 relative overflow-hidden"
      style={{
        background:
          'radial-gradient(ellipse at 50% 0%, rgba(10, 156, 255, 0.16) 0%, rgba(139, 92, 246, 0.1) 35%, rgba(5, 7, 11, 0.98) 78%)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
        <div className="space-y-3 max-w-2xl">
          <span className="text-xs font-mono uppercase tracking-[0.15em] text-[#38BDF8] font-semibold">
            Next Steps With AnexGATE
          </span>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
            Let&apos;s Build a More Secure, Connected Future.
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            Speak with our Bengaluru engineering and solutions architects for appliance sizing, official hardware
            datasheets, POC evaluations, or partner onboarding.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3.5 shrink-0">
          <Link
            href="/work-with-us"
            className="px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#0A9CFF] via-[#6D28D9] to-[#E11D48] text-white font-bold text-xs sm:text-sm inline-flex items-center gap-2 hover:brightness-110 transition-all shadow-[0_0_26px_rgba(10,156,255,0.3)]"
          >
            <span>Work With Our Team</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <a
            href={`tel:${COMPANY_INFO.salesPhone.replace(/\s+/g, '')}`}
            className="px-5 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-white font-semibold text-xs sm:text-sm inline-flex items-center gap-2 transition-colors"
          >
            <PhoneCall className="w-4 h-4 text-[#10B981]" />
            <span>{COMPANY_INFO.salesPhone}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
