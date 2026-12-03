import React from 'react';
import Link from 'next/link';
import { BookOpen, FileText, ArrowRight, ArrowUpRight, Terminal } from 'lucide-react';
import { COMPANY_INFO, ANEXDRAW_URL } from '@/data/ecosystem';

const DOCUMENTATION_ITEMS = [
  {
    category: 'Official Portal Reference',
    title: `Product Documentation Index (${COMPANY_INFO.docsDomain})`,
    description:
      'Configuration procedures, IPsec/SSL VPN walkthroughs, multi-WAN routing setup, and policy administration references for AnexGATE appliances.',
    actionLabel: 'Practice in AnexDRAW Studio',
    href: ANEXDRAW_URL,
    external: true,
    status: 'TECHNICAL REFERENCE',
  },
  {
    category: 'USG Datasheets',
    title: 'Unified Security Gateway Series (AG25 – AG5000 Plus)',
    description:
      'Hardware specifications and model sizing matrices across tabletop SMB gateways and high-throughput data center firewalls.',
    actionLabel: 'Request AG Datasheets',
    href: '/work-with-us',
    status: 'OFFICIAL REQUEST',
  },
  {
    category: 'SD-WAN Datasheets',
    title: 'ACE SD-WAN Routers & AWP Variant Specifications',
    description:
      'Hardware specifications for ACE Classic, Classic Pro, Advanced, Pro Gigabit, and multi-SIM cellular LTE branch models.',
    actionLabel: 'Request ACE Datasheets',
    href: '/work-with-us',
    status: 'OFFICIAL REQUEST',
  },
  {
    category: 'VPN Concentrators',
    title: 'VPN 10 – VPN 500 Appliance Specifications',
    description:
      'Central VPN concentrator tunnel capacity and IPSec/SSL remote access specifications for enterprise headquarters.',
    actionLabel: 'Request VPN Datasheets',
    href: '/work-with-us',
    status: 'OFFICIAL REQUEST',
  },
  {
    category: 'Client Utilities',
    title: `Windows, macOS, Android & iOS VPN Clients + AnexDebug (${COMPANY_INFO.websiteDomain})`,
    description:
      'Cross-platform remote VPN client software, AnexDebug diagnostics, and Captive Portal detection tools available upon deployment onboarding.',
    actionLabel: 'Collaborate With Support',
    href: '/work-with-us',
    status: 'DEPLOYMENT SUITE',
  },
  {
    category: 'Hands-On Learning',
    title: 'AnexDRAW Learning Studio',
    description:
      'Interactive topology templates, animated packet walkthroughs, student quiz mode, and IPv4 CIDR calculator inside AnexDRAW.',
    actionLabel: 'Launch AnexDRAW Learning Lab',
    href: ANEXDRAW_URL,
    external: true,
    status: 'INTERACTIVE WEB',
  },
];

export default function ResourcesContent() {
  return (
    <main id="main-content" className="min-h-screen bg-[#F4F8FD] text-slate-900 cyber-grid pt-10 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="max-w-3xl mb-10">
          <span className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-[0.15em] text-[#0284C7] glossy-pill px-3 py-1 rounded-full">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Architecture Briefs &amp; Technical Documentation</span>
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 mt-4">
            Manuals, <span className="text-gradient-tricolor">Datasheets &amp; Utilities</span>
          </h1>
          <p className="mt-4 text-slate-600 text-sm sm:text-base leading-relaxed">
            Review verified AnexGATE documentation series (<code className="text-slate-900 font-semibold">{COMPANY_INFO.docsDomain}</code>),
            request official AG / ACE / VPN hardware specification sheets, or practice architectures inside our Learning Lab.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {DOCUMENTATION_ITEMS.map((doc) => (
            <div
              key={doc.title}
              className="p-6 rounded-2xl cyber-card flex flex-col justify-between space-y-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-[#0284C7] bg-sky-50 border border-sky-200/80 px-2.5 py-0.5 rounded">
                    {doc.category}
                  </span>
                  <span className="text-[10px] font-mono font-semibold text-[#059669]">{doc.status}</span>
                </div>

                <h2 className="text-base font-bold text-slate-900 mb-2 leading-snug">{doc.title}</h2>
                <p className="text-xs text-slate-600 leading-relaxed">{doc.description}</p>
              </div>

              <div className="pt-4 border-t border-slate-200/80">
                {'external' in doc && doc.external ? (
                  <a
                    href={doc.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between w-full text-xs font-mono font-bold text-[#0284C7] hover:text-slate-900"
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <Terminal className="w-3.5 h-3.5" />
                      {doc.actionLabel}
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                ) : (
                  <Link
                    href={doc.href}
                    className="inline-flex items-center justify-between w-full text-xs font-mono font-bold text-[#0284C7] hover:text-slate-900"
                  >
                    <span className="inline-flex items-center gap-1.5">
                      {doc.category.includes('Datasheet') || doc.category.includes('VPN') ? (
                        <FileText className="w-3.5 h-3.5" />
                      ) : (
                        <Terminal className="w-3.5 h-3.5" />
                      )}
                      {doc.actionLabel}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
