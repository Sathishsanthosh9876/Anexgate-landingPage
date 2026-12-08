'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { BookOpen, FileText, ArrowRight, ArrowUpRight, Terminal, FileDown, Search } from 'lucide-react';
import { COMPANY_INFO, ANEXDRAW_URL } from '@/data/ecosystem';
import { DATASHEETS, DatasheetEntry } from '@/data/datasheets';
import DatasheetDownloadModal from '@/components/products/DatasheetDownloadModal';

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
      'Official hardware specification PDFs across tabletop SMB gateways and high-throughput data center firewalls.',
    actionLabel: 'Browse 19 AG Datasheets ↓',
    href: '#datasheets',
    status: 'PDF DOWNLOAD READY',
  },
  {
    category: 'SD-WAN & Wireless USG',
    title: 'ACE SD-WAN Routers & AWP Variant Specifications',
    description:
      'Download the official AnexGATE AWP Datasheet PDF below or request hardware sizing for ACE Classic, Pro, and Advanced models.',
    actionLabel: 'Download AWP Datasheet PDF',
    datasheetId: 'awp',
    href: '#datasheets',
    status: 'AWP PDF READY',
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
  const [query, setQuery] = useState('');
  const [selectedDatasheet, setSelectedDatasheet] = useState<DatasheetEntry | null>(null);

  const filteredDatasheets = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return DATASHEETS;
    return DATASHEETS.filter(
      (d) =>
        d.modelName.toLowerCase().includes(q) ||
        d.seriesLabel.toLowerCase().includes(q) ||
        d.fileName.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <main id="main-content" className="min-h-screen bg-[#F4F8FD] text-slate-900 cyber-grid pt-10 pb-16">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10">
          <span className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-[0.15em] text-[#1E3A8A] glossy-pill px-3 py-1 rounded-full">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Architecture Briefs &amp; Technical Documentation</span>
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 mt-4">
            Manuals, <span className="text-gradient-tricolor">Datasheets &amp; Utilities</span>
          </h1>
          <p className="mt-4 text-slate-600 text-sm sm:text-base leading-relaxed">
            Review verified AnexGATE documentation series (
            <code className="text-slate-900 font-semibold">{COMPANY_INFO.docsDomain}</code>), download official AG /
            AWP hardware specification PDFs below, or practice architectures inside our Learning Lab.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
          {DOCUMENTATION_ITEMS.map((doc) => (
            <div
              key={doc.title}
              className="p-6 rounded-2xl cyber-card flex flex-col justify-between space-y-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#1E3A8A] bg-sky-50 border border-sky-200/80 px-2.5 py-0.5 rounded">
                    {doc.category}
                  </span>
                  <span className="text-xs font-mono font-semibold text-[#059669]">{doc.status}</span>
                </div>

                <h2 className="text-base font-bold text-slate-900 mb-2 leading-snug">{doc.title}</h2>
                <p className="text-sm text-slate-600 leading-relaxed">{doc.description}</p>
              </div>

              <div className="pt-4 border-t border-slate-200/80">
                {'external' in doc && doc.external ? (
                  <a
                    href={doc.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between w-full text-xs font-mono font-bold text-[#1E3A8A] hover:text-slate-900"
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <Terminal className="w-3.5 h-3.5" />
                      {doc.actionLabel}
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                ) : 'datasheetId' in doc && doc.datasheetId ? (
                  <button
                    type="button"
                    onClick={() => {
                      const entry = DATASHEETS.find((d) => d.id === doc.datasheetId);
                      if (entry) setSelectedDatasheet(entry);
                    }}
                    className="inline-flex items-center justify-between w-full text-xs font-mono font-bold text-[#1E3A8A] hover:text-slate-900 cursor-pointer"
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <FileDown className="w-3.5 h-3.5" />
                      {doc.actionLabel}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                ) : doc.href.startsWith('#') ? (
                  <a
                    href={doc.href}
                    className="inline-flex items-center justify-between w-full text-xs font-mono font-bold text-[#1E3A8A] hover:text-slate-900"
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <FileDown className="w-3.5 h-3.5" />
                      {doc.actionLabel}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                ) : (
                  <Link
                    href={doc.href}
                    className="inline-flex items-center justify-between w-full text-xs font-mono font-bold text-[#1E3A8A] hover:text-slate-900"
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

        {/* Interactive Official Model Datasheets Download Catalog */}
        <section id="datasheets" className="p-6 sm:p-8 rounded-2xl cyber-card scroll-mt-24">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 mb-6 border-b border-slate-200/80">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-[#059669] bg-emerald-50 border border-emerald-200/80 px-2.5 py-0.5 rounded-full">
                <FileDown className="w-3.5 h-3.5" />
                <span>{DATASHEETS.length} Official PDF Datasheets</span>
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-2">
                Download Hardware Model Datasheets
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Select any model below, submit your Name, Email, Phone number, and Purpose, and download the PDF immediately.
              </p>
            </div>

            <div className="relative w-full md:w-72 shrink-0">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter models (e.g. AG500, AWP)..."
                aria-label="Filter datasheets by model name"
                className="w-full pl-10 pr-3.5 py-2.5 text-xs sm:text-sm rounded-xl bg-white border border-slate-300/80 text-slate-900 placeholder:text-slate-400 shadow-inner focus:border-[#1D4ED8]"
              />
            </div>
          </div>

          {filteredDatasheets.length === 0 ? (
            <p className="text-sm text-slate-500 py-6 text-center">
              No datasheets match &ldquo;{query}&rdquo;. Clear the search to view all {DATASHEETS.length} models.
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {filteredDatasheets.map((ds) => (
                <button
                  key={ds.id}
                  type="button"
                  onClick={() => setSelectedDatasheet(ds)}
                  className="group text-left p-4 rounded-xl glossy-inset hover:bg-sky-50/90 hover:border-[#1D4ED8]/60 hover:-translate-y-0.5 transition-all cursor-pointer flex flex-col justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="text-sm font-bold font-mono text-slate-900 group-hover:text-[#1E3A8A]">
                        AnexGATE {ds.modelName}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded bg-sky-100 text-[#1E3A8A] group-hover:bg-[#1D4ED8] group-hover:text-white transition-colors">
                        <FileDown className="w-3 h-3" />
                        <span>PDF</span>
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 leading-snug">{ds.seriesLabel}</p>
                  </div>
                  <div className="text-[11px] font-mono text-slate-500 truncate">{ds.fileName}</div>
                </button>
              ))}
            </div>
          )}
        </section>
      </div>

      <DatasheetDownloadModal
        datasheet={selectedDatasheet}
        availableDatasheets={DATASHEETS}
        onSelectDatasheet={setSelectedDatasheet}
        onClose={() => setSelectedDatasheet(null)}
      />
    </main>
  );
}
