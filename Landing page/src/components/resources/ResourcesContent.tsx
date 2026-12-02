import React from 'react';
import Link from 'next/link';
import { BookOpen, FileText, Download, ExternalLink, ArrowRight, Terminal } from 'lucide-react';
import { COMPANY_INFO } from '@/data/ecosystem';

const DOCUMENTATION_ITEMS = [
  {
    category: 'Official Portal',
    title: 'AnexGATE Product Documentation Hub',
    description:
      'Step-by-step appliance configuration guides, interface setups, VPN rules, and policy references maintained on docs.anexgate.com.',
    actionLabel: 'Open docs.anexgate.com',
    href: COMPANY_INFO.docsUrl,
    external: true,
    status: 'LIVE ONLINE',
  },
  {
    category: 'USG Datasheets',
    title: 'Unified Security Gateway Series (AG25 – AG5000 Plus)',
    description:
      'Hardware specifications and model comparison sheets across tabletop SMB gateways and high-throughput data center firewalls.',
    actionLabel: 'Request AG Datasheets',
    href: '/work-with-us',
    external: false,
    status: 'OFFICIAL REQUEST',
  },
  {
    category: 'SD-WAN Datasheets',
    title: 'ACE SD-WAN Routers & AWP Variant Specifications',
    description:
      'Hardware specifications for ACE Classic, Classic Pro, Advanced, Pro Gigabit, and multi-SIM cellular LTE branch models.',
    actionLabel: 'Request ACE Datasheets',
    href: '/work-with-us',
    external: false,
    status: 'OFFICIAL REQUEST',
  },
  {
    category: 'VPN Concentrators',
    title: 'VPN 10 – VPN 500 Appliance Specifications',
    description:
      'Central VPN concentrator tunnel capacity and IPSec/SSL remote access specifications for enterprise headquarters.',
    actionLabel: 'Request VPN Datasheets',
    href: '/work-with-us',
    external: false,
    status: 'OFFICIAL REQUEST',
  },
  {
    category: 'Client Utilities',
    title: 'Windows, macOS, Android & iOS VPN Clients + AnexDebug',
    description:
      'Cross-platform remote VPN clients, AnexDebug diagnostics, and Captive Portal detection tools available via official AnexGATE downloads.',
    actionLabel: 'Open anexgate.com',
    href: COMPANY_INFO.websiteUrl,
    external: true,
    status: 'DOWNLOAD PORTAL',
  },
  {
    category: 'Hands-On Learning',
    title: 'AnexGATE Learning Lab & AnexDRAW Studio',
    description:
      'Interactive browser-based device & PCB explorer, network topology simulator, and diagramming workspace for engineers and students.',
    actionLabel: 'Launch Learning Lab',
    href: '/learning-lab',
    external: false,
    status: 'INTERACTIVE WEB',
  },
];

export default function ResourcesContent() {
  return (
    <main id="main-content" className="min-h-screen bg-[#05070B] text-slate-100 cyber-grid pt-12 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="max-w-3xl mb-12">
          <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.15em] text-[#38BDF8] bg-[#0A9CFF]/10 border border-[#0A9CFF]/30 px-3 py-1 rounded-full">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Documentation &amp; Technical Resources</span>
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mt-4">
            Verified Manuals, <span className="text-gradient-tricolor">Datasheets &amp; Tools</span>
          </h1>
          <p className="mt-4 text-slate-300 text-sm sm:text-base leading-relaxed">
            Access official documentation on docs.anexgate.com, request model-specific AG / ACE / VPN hardware
            datasheets, or practice topologies inside the Learning Lab.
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
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#38BDF8] bg-[#0A9CFF]/10 border border-[#0A9CFF]/30 px-2.5 py-0.5 rounded">
                    {doc.category}
                  </span>
                  <span className="text-[10px] font-mono text-[#10B981]">{doc.status}</span>
                </div>

                <h2 className="text-base font-bold text-white mb-2 leading-snug">{doc.title}</h2>
                <p className="text-xs text-slate-300 leading-relaxed">{doc.description}</p>
              </div>

              <div className="pt-4 border-t border-white/10">
                {doc.external ? (
                  <a
                    href={doc.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between w-full text-xs font-mono font-semibold text-[#38BDF8] hover:text-white"
                  >
                    <span>{doc.actionLabel}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                ) : (
                  <Link
                    href={doc.href}
                    className="inline-flex items-center justify-between w-full text-xs font-mono font-semibold text-[#38BDF8] hover:text-white"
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
