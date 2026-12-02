import React from 'react';
import Link from 'next/link';
import { Building2, Shield, Cpu, MapPin, ArrowRight } from 'lucide-react';
import { COMPANY_INFO } from '@/data/ecosystem';

export default function TrustIntroSection() {
  return (
    <section className="py-12 md:py-16 bg-[#070B14] border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-3">
            <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#38BDF8] font-semibold">
              Indian Engineering · Established {COMPANY_INFO.foundedYear}
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white leading-tight">
              Built Under <span className="text-gradient-cyan">SSSPL</span> for Mission-Critical Networks
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Founded in {COMPANY_INFO.foundedYear} by {COMPANY_INFO.founderAndMd} and operating under{' '}
              <strong className="text-white">{COMPANY_INFO.parentCompany}</strong>, AnexGATE owns end-to-end
              design, firmware development, and support for enterprise cybersecurity and SD-WAN appliances.
            </p>
            <div className="pt-1">
              <Link
                href="/about"
                className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#38BDF8] hover:text-white transition-colors"
              >
                <span>About AnexGATE &amp; SSSPL Group</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            <div className="p-4 rounded-xl cyber-card">
              <Shield className="w-5 h-5 text-[#E11D48] mb-2.5" />
              <div className="text-sm font-bold text-white">Since {COMPANY_INFO.foundedYear}</div>
              <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                Continuous focus on indigenous network security appliances &amp; software.
              </p>
            </div>

            <div className="p-4 rounded-xl cyber-card cyber-card-green">
              <Cpu className="w-5 h-5 text-[#10B981] mb-2.5" />
              <div className="text-sm font-bold text-white">Class-1 OEM</div>
              <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                Aligned with Make in India domestic value-addition &amp; GeM procurement.
              </p>
            </div>

            <div className="p-4 rounded-xl cyber-card cyber-card-purple">
              <Building2 className="w-5 h-5 text-[#8B5CF6] mb-2.5" />
              <div className="text-sm font-bold text-white">In-House R&amp;D</div>
              <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                Direct Bengaluru engineering escalation &amp; custom security software control.
              </p>
            </div>

            <div className="p-4 rounded-xl cyber-card">
              <MapPin className="w-5 h-5 text-[#38BDF8] mb-2.5" />
              <div className="text-sm font-bold text-white">Bengaluru &amp; Delhi</div>
              <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                Dedicated Indian headquarters, branch office, sales &amp; technical support desks.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
