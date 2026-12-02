import React from 'react';
import Link from 'next/link';
import { FileText, BookOpen, ExternalLink, ArrowRight } from 'lucide-react';
import { COMPANY_INFO } from '@/data/ecosystem';

const VERIFIED_RESOURCES = [
  {
    type: 'Technical Docs Hub',
    title: 'AnexGATE Product Documentation Portal',
    detail: 'Official appliance setup manuals, VPN setup walkthroughs, and policy guides.',
    href: COMPANY_INFO.docsUrl,
    external: true,
  },
  {
    type: 'Datasheet Series',
    title: 'USG (AG25–AG5000 Plus) & ACE SD-WAN Specifications',
    detail: 'Official hardware datasheets available from AnexGATE downloads & engineering request.',
    href: '/resources',
    external: false,
  },
  {
    type: 'Utility & Clients',
    title: 'Cross-Platform VPN Clients & Diagnostic Utilities',
    detail: 'Windows, macOS, Android & iOS VPN client software alongside AnexDebug tools.',
    href: '/resources',
    external: false,
  },
];

export default function ResourcesTeaserSection() {
  return (
    <section id="resources-teaser" className="reveal-section py-16 md:py-20 bg-[#070A12] border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <span className="text-xs font-mono uppercase tracking-[0.15em] text-[#38BDF8] font-semibold">
              Technical Documentation &amp; Datasheets
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold text-white mt-2">
              Verified Technical Resources
            </h2>
          </div>

          <Link
            href="/resources"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#38BDF8] hover:text-white transition-colors"
          >
            <span>Browse Resources Directory</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {VERIFIED_RESOURCES.map((res) => (
            <div key={res.title} className="p-6 rounded-2xl cyber-card flex flex-col justify-between space-y-4">
              <div>
                <span className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-[#38BDF8] bg-[#0A9CFF]/10 border border-[#0A9CFF]/30 px-2.5 py-0.5 rounded">
                  {res.external ? <BookOpen className="w-3 h-3" /> : <FileText className="w-3 h-3" />}
                  {res.type}
                </span>
                <h3 className="text-base font-bold text-white mt-3 mb-2">{res.title}</h3>
                <p className="text-xs text-slate-300 leading-relaxed">{res.detail}</p>
              </div>

              {res.external ? (
                <a
                  href={res.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pt-3 border-t border-white/10 inline-flex items-center justify-between text-xs font-mono text-[#38BDF8] hover:text-white"
                >
                  <span>Visit docs.anexgate.com</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              ) : (
                <Link
                  href={res.href}
                  className="pt-3 border-t border-white/10 inline-flex items-center justify-between text-xs font-mono text-[#38BDF8] hover:text-white"
                >
                  <span>View Resource Library</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
