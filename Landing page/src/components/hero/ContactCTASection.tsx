import React from 'react';
import Link from 'next/link';
import { PhoneCall, ArrowRight } from 'lucide-react';
import { COMPANY_INFO } from '@/data/ecosystem';

export default function ContactCTASection() {
  return (
    <section
      id="contact"
      className="py-14 md:py-20 bg-[#05070B] relative overflow-hidden"
      style={{
        background:
          'radial-gradient(ellipse at 50% 0%, rgba(10, 156, 255, 0.16) 0%, rgba(139, 92, 246, 0.1) 38%, rgba(5, 7, 11, 1) 80%)',
      }}
    >
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-20" aria-hidden="true">
        <div className="w-[560px] h-[560px] rounded-full border border-dashed border-[#38BDF8]/40 animate-spin-slow" />
      </div>

      <div className="cta-horizon relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-10 text-center space-y-5">
        <span className="inline-block text-xs font-mono uppercase tracking-[0.18em] text-[#38BDF8] font-semibold">
          Collaborate With AnexGATE
        </span>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-white leading-tight">
          Let&apos;s Build a More Secure, Connected Future.
        </h2>
        <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
          Collaborate with our Bengaluru engineering and solution architects across SSSPL, AnexSECURE, AnexTECH, and
          AnexVM for appliance sizing, official specifications, proof-of-concept pilots, or channel partnerships.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-1">
          <Link
            href="/work-with-us"
            className="px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#0A9CFF] via-[#6D28D9] to-[#E11D48] text-white font-bold text-xs sm:text-sm inline-flex items-center gap-2 hover:brightness-110 transition-all shadow-[0_0_26px_rgba(10,156,255,0.34)]"
          >
            <span>Collaborate With Us</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <a
            href={`tel:${COMPANY_INFO.salesPhone.replace(/\s+/g, '')}`}
            className="px-6 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-white font-semibold text-xs sm:text-sm inline-flex items-center gap-2 transition-colors"
          >
            <PhoneCall className="w-4 h-4 text-[#10B981]" />
            <span>Speak With Sales · {COMPANY_INFO.salesPhone}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
