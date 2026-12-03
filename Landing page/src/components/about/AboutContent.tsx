import React from 'react';
import Link from 'next/link';
import { ShieldCheck, Target, Building2, MapPin, Award, ArrowRight } from 'lucide-react';
import { COMPANY_INFO, GROUP_COMPANIES, OFFICE_LOCATIONS } from '@/data/ecosystem';

export default function AboutContent() {
  return (
    <main id="main-content" className="min-h-screen bg-[#05070B] text-slate-100 cyber-grid pt-10 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="max-w-3xl mb-10">
          <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.15em] text-[#38BDF8] bg-[#0A9CFF]/10 border border-[#0A9CFF]/30 px-3 py-1 rounded-full">
            Who We Are · Established {COMPANY_INFO.foundedYear}
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mt-4 leading-tight">
            Indigenous Networking &amp; Cyber Engineering Built Under{' '}
            <span className="text-gradient-tricolor">SSSPL</span>
          </h1>
          <p className="mt-4 text-slate-300 text-sm sm:text-base leading-relaxed">
            Founded in {COMPANY_INFO.foundedYear} by {COMPANY_INFO.founderAndMd} and headquartered in Bengaluru,{' '}
            <strong className="text-white">{COMPANY_INFO.brandName}</strong> serves as the flagship networking and
            cybersecurity platform under <strong className="text-white">{COMPANY_INFO.parentCompany}</strong>—connecting
            Make-in-India Class-1 OEM appliances with sister capabilities spanning <strong className="text-slate-100">AnexSECURE</strong>,{' '}
            <strong className="text-slate-100">AnexTECH</strong>, and <strong className="text-slate-100">AnexVM</strong>.
          </p>
        </div>

        {/* Verified Fact Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          <div className="p-5 rounded-2xl cyber-card border-t-2 border-t-[#0A9CFF]">
            <p className="text-[11px] font-mono text-[#38BDF8] uppercase mb-1">Heritage</p>
            <p className="text-2xl font-extrabold text-white">Est. {COMPANY_INFO.foundedYear}</p>
            <p className="text-xs text-slate-300 mt-1">Founded by {COMPANY_INFO.founderAndMd} in India</p>
          </div>
          <div className="p-5 rounded-2xl cyber-card cyber-card-purple border-t-2 border-t-[#8B5CF6]">
            <p className="text-[11px] font-mono text-[#8B5CF6] uppercase mb-1">Parent Entity</p>
            <p className="text-2xl font-extrabold text-white">SSSPL Group</p>
            <p className="text-xs text-slate-300 mt-1">Smile Security &amp; Surveillance Pvt. Ltd.</p>
          </div>
          <div className="p-5 rounded-2xl cyber-card cyber-card-green border-t-2 border-t-[#10B981]">
            <p className="text-[11px] font-mono text-[#10B981] uppercase mb-1">OEM Status</p>
            <p className="text-2xl font-extrabold text-white">Class-1 OEM</p>
            <p className="text-xs text-slate-300 mt-1">Make in India &amp; GeM channel alignment</p>
          </div>
          <div className="p-5 rounded-2xl cyber-card cyber-card-red border-t-2 border-t-[#E11D48]">
            <p className="text-[11px] font-mono text-[#E11D48] uppercase mb-1">Technical Standards</p>
            <p className="text-2xl font-extrabold text-white">CE / FCC / UL</p>
            <p className="text-xs text-slate-300 mt-1">Plus RoHS compliance cited in datasheets*</p>
          </div>
        </div>

        {/* Mission & Ownership */}
        <section id="vision-mission" className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          <div className="p-7 rounded-2xl cyber-card cyber-card-purple">
            <div className="w-10 h-10 rounded-xl bg-[#8B5CF6]/10 text-[#8B5CF6] flex items-center justify-center mb-4">
              <Target className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-bold text-white mb-3">Our Engineering Mandate</h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Deliver resilient, enterprise-grade cybersecurity and multi-WAN networking tailored to the real-world
              telecom, compliance, and uptime requirements of modern distributed organizations—without fragmented foreign
              dependencies.
            </p>
          </div>

          <div className="p-7 rounded-2xl cyber-card">
            <div className="w-10 h-10 rounded-xl bg-[#0A9CFF]/10 text-[#38BDF8] flex items-center justify-center mb-4">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-bold text-white mb-3">End-to-End Platform Stewardship</h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              From hardware assembly and routing software to VPN clients, AnexConnect NMS, AnexHub zero-touch
              deployment, and direct Bengaluru &amp; Delhi engineering support, AnexGATE owns the complete lifecycle.
            </p>
          </div>
        </section>

        {/* Leadership */}
        <section id="leadership" className="mb-10 p-7 rounded-2xl cyber-card">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <span className="text-xs font-mono uppercase tracking-widest text-[#38BDF8]">
                Executive Leadership
              </span>
              <h2 className="text-2xl font-bold text-white">{COMPANY_INFO.founderAndMd} — Founder &amp; Managing Director</h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                A 1975 engineering graduate bringing over four decades of IT and technology industry experience,
                guiding Smile Security &amp; Surveillance Pvt. Ltd. (SSSPL) alongside AnexGATE, AnexSECURE, AnexTECH,
                and AnexVM across enterprise, public-sector, and industrial deployments.
              </p>
            </div>
            <Link
              href="/work-with-us"
              className="px-6 py-3 rounded-xl bg-[#0A9CFF] hover:bg-[#38BDF8] text-[#05070B] text-xs font-bold shrink-0 inline-flex items-center gap-2 transition-colors"
            >
              <span>Collaborate With Us</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>

        {/* Internal Group Architecture (Zero External Off-Site Redirects) */}
        <section id="group-companies" className="mb-10">
          <div className="mb-6">
            <span className="text-xs font-mono uppercase tracking-widest text-[#8B5CF6]">Unified Group Ecosystem</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">AnexGATE &amp; Group Divisions</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {GROUP_COMPANIES.map((company) => (
              <div key={company.id} className="p-6 rounded-2xl cyber-card flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <Building2 className="w-5 h-5 text-[#38BDF8]" />
                    <span className="text-[10px] font-mono text-slate-300 bg-white/5 border border-white/10 px-2.5 py-0.5 rounded">
                      {company.domain}
                    </span>
                  </div>
                  <span className="text-[10px] font-mono uppercase text-[#8B5CF6] block">{company.relationship}</span>
                  <h3 className="text-lg font-bold text-white mt-0.5">{company.name}</h3>
                  <p className="text-[11px] font-mono text-[#38BDF8] mb-2">{company.legalEntity}</p>
                  <p className="text-xs text-slate-300 leading-relaxed">{company.description}</p>
                </div>

                <Link
                  href={company.internalHref}
                  className="pt-3 border-t border-white/10 inline-flex items-center justify-between text-xs font-mono text-[#38BDF8] hover:text-white"
                >
                  <span>Inspect Ecosystem Role</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* Verified Offices */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {OFFICE_LOCATIONS.map((loc) => (
            <div key={loc.label} className="p-6 rounded-2xl cyber-card flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#E11D48] shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm font-bold text-white">
                  {loc.label} — {loc.city}
                </h3>
                <p className="text-xs text-slate-300 mt-1 leading-relaxed">{loc.address}</p>
              </div>
            </div>
          ))}
        </div>

        <p className="text-[11px] font-mono text-slate-400 flex items-center gap-2">
          <Award className="w-4 h-4 text-[#10B981] shrink-0" />
          <span>
            *Model-specific compliance certificates (CE Emission, FCC Class B, RoHS, UL/cUL) and tender-specific
            empanelment dossiers are furnished directly upon verification with AnexGATE Sales Engineering.
          </span>
        </p>
      </div>
    </main>
  );
}
