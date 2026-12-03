import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Mail, Phone, MapPin } from 'lucide-react';
import { COMPANY_INFO, GROUP_COMPANIES, OFFICE_LOCATIONS, ANEXDRAW_URL } from '@/data/ecosystem';

export default function Footer() {
  const sisterBrands = GROUP_COMPANIES.filter((g) => g.id !== 'anexgate');

  return (
    <footer className="bg-gradient-to-b from-[#EDF3FC] to-[#E4EDF9] text-slate-600 border-t border-slate-200/90 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8">
        {/* Brand Identity & Unified Group References (All links stay within AnexGATE) */}
        <div className="lg:col-span-4 space-y-3.5">
          <Link href="/" className="inline-flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg p-[1.5px] bg-gradient-to-br from-[#0A9CFF] via-[#7C3AED] to-[#E11D48] shadow-sm">
              <div className="w-full h-full bg-white rounded-[7px] flex items-center justify-center p-1">
                <Image
                  src="/anexgate-symbol.png"
                  alt="AnexGATE symbol"
                  width={24}
                  height={24}
                  className="object-contain"
                />
              </div>
            </div>
            <div>
              <span className="text-xl font-extrabold text-slate-900 block leading-none">
                Anex<span className="text-gradient-tricolor">GATE</span>
              </span>
              <span className="text-[10px] font-mono text-[#0284C7] font-semibold uppercase tracking-wider">
                {COMPANY_INFO.websiteDomain}
              </span>
            </div>
          </Link>

          <p className="text-xs text-slate-600 leading-relaxed max-w-sm">
            Flagship networking &amp; cybersecurity platform under{' '}
            <strong className="text-slate-900">{COMPANY_INFO.parentCompany}</strong> since {COMPANY_INFO.foundedYear},
            uniting enterprise connectivity with specialized sister capabilities across AnexSECURE, AnexTECH, and AnexVM.
          </p>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glossy-pill text-[10px] font-mono font-semibold text-[#059669]">
            <span className="w-2 h-2 rounded-full bg-[#10B981]" />
            {COMPANY_INFO.oemClassification.toUpperCase()}
          </div>

          <div className="pt-1">
            <p className="text-[11px] font-mono uppercase tracking-wider text-slate-500 mb-2">
              Group Companies &amp; Sister Entities
            </p>
            <div className="flex flex-wrap gap-2">
              {sisterBrands.map((brand) => (
                <Link
                  key={brand.id}
                  href={brand.internalHref}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md glossy-pill hover:border-[#0A9CFF]/50 text-[11px] text-slate-700 hover:text-[#0284C7] transition-colors"
                >
                  <span className="font-semibold">{brand.name}</span>
                  <span className="text-[10px] font-mono text-slate-500">({brand.domain})</span>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Platform */}
        <div className="lg:col-span-2">
          <h3 className="text-xs font-bold font-mono uppercase tracking-wider text-slate-900 mb-3.5">
            Our Platform
          </h3>
          <ul className="space-y-2 text-xs">
            <li><Link href="/products/usg" className="hover:text-[#0284C7] transition-colors">Unified Security Gateway</Link></li>
            <li><Link href="/products/ace-sdwan" className="hover:text-[#0284C7] transition-colors">ACE SD-WAN Router</Link></li>
            <li><Link href="/products/vpn-concentrators" className="hover:text-[#0284C7] transition-colors">VPN Concentrators</Link></li>
            <li><Link href="/products/anexconnect" className="hover:text-[#0284C7] transition-colors">AnexConnect NMS</Link></li>
            <li><Link href="/products/anexhub" className="hover:text-[#0284C7] transition-colors">AnexHub (Zero-Touch)</Link></li>
            <li><Link href="/products/anexshield" className="hover:text-[#0284C7] transition-colors">AnexShield</Link></li>
            <li><Link href="/products/anexspot" className="hover:text-[#0284C7] transition-colors">AnexSPOT AAA</Link></li>
          </ul>
        </div>

        {/* Solutions & Academy */}
        <div className="lg:col-span-3">
          <h3 className="text-xs font-bold font-mono uppercase tracking-wider text-slate-900 mb-3.5">
            Solutions &amp; Learning
          </h3>
          <ul className="space-y-2 text-xs">
            <li><Link href="/solutions/sd-wan" className="hover:text-[#0284C7] transition-colors">SD-WAN &amp; Branch Continuity</Link></li>
            <li><Link href="/solutions/unified-threat-management" className="hover:text-[#0284C7] transition-colors">Unified Threat Management</Link></li>
            <li><Link href="/solutions/sase" className="hover:text-[#0284C7] transition-colors">SASE &amp; Remote Access</Link></li>
            <li><Link href="/solutions/iot-ot-scada-security" className="hover:text-[#0284C7] transition-colors">IoT / OT / SCADA Defense</Link></li>
            <li><Link href="/industries" className="hover:text-[#0284C7] transition-colors">Industries We Empower</Link></li>
            <li>
              <a
                href={ANEXDRAW_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#0284C7] transition-colors"
              >
                Learning Lab (AnexDRAW Studio)
              </a>
            </li>
            <li><Link href="/resources" className="hover:text-[#0284C7] transition-colors">Architecture Briefs &amp; Docs</Link></li>
          </ul>
        </div>

        {/* Verified Contacts & Offices */}
        <div className="lg:col-span-3">
          <h3 className="text-xs font-bold font-mono uppercase tracking-wider text-slate-900 mb-3.5">
            Reach Our Teams
          </h3>
          <div className="space-y-2.5 text-xs text-slate-600">
            {OFFICE_LOCATIONS.map((loc) => (
              <div key={loc.label} className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#E11D48] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-900 block text-[11px]">
                    {loc.label} ({loc.city})
                  </strong>
                  <span className="text-[11px] text-slate-600 leading-relaxed">{loc.address}</span>
                </div>
              </div>
            ))}

            <div className="flex items-center gap-2 pt-1">
              <Phone className="w-4 h-4 text-[#0284C7] shrink-0" />
              <div className="flex flex-wrap gap-x-3 gap-y-1">
                <a href="tel:+919066764493" className="hover:text-slate-900 font-medium transition-colors">
                  Sales: {COMPANY_INFO.salesPhone}
                </a>
                <a href="tel:+919986464197" className="hover:text-slate-900 font-medium transition-colors">
                  Support: {COMPANY_INFO.supportPhone}
                </a>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-[#7C3AED] shrink-0" />
              <div className="flex flex-wrap gap-x-3 gap-y-1">
                <a href={`mailto:${COMPANY_INFO.salesEmail}`} className="hover:text-slate-900 font-medium transition-colors">
                  {COMPANY_INFO.salesEmail}
                </a>
                <a href={`mailto:${COMPANY_INFO.infoEmail}`} className="hover:text-slate-900 font-medium transition-colors">
                  {COMPANY_INFO.infoEmail}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-slate-300/70 bg-[#DCE6F5]/70 backdrop-blur-md py-4 px-4 sm:px-6 lg:px-10">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] font-mono text-slate-600">
          <div>
            © 2006–2026 ANEXGATE · SMILE SECURITY &amp; SURVEILLANCE PVT. LTD. (SSSPL) · ALL RIGHTS RESERVED
          </div>
          <div className="flex flex-wrap items-center justify-center gap-5">
            <Link href="/about" className="hover:text-slate-900 transition-colors">Who We Are</Link>
            <Link href="/ecosystem" className="hover:text-slate-900 transition-colors">Group Ecosystem</Link>
            <Link href="/privacy-policy" className="hover:text-slate-900 transition-colors">Privacy Policy</Link>
            <Link href="/terms-and-conditions" className="hover:text-slate-900 transition-colors">Terms &amp; Conditions</Link>
            <Link href="/work-with-us" className="hover:text-slate-900 transition-colors">Collaborate With Us</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
