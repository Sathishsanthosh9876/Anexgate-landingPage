'use client';

import React, { useState } from 'react';
import { FileDown } from 'lucide-react';
import {
  DatasheetEntry,
  getDatasheetsForProduct,
} from '@/data/datasheets';
import DatasheetDownloadModal from '@/components/products/DatasheetDownloadModal';

interface VerifiedModelsSectionProps {
  productSlug: string;
  models: string[];
}

export default function VerifiedModelsSection({
  productSlug,
  models,
}: VerifiedModelsSectionProps) {
  const productDatasheets = getDatasheetsForProduct(productSlug);
  const [selectedDatasheet, setSelectedDatasheet] = useState<DatasheetEntry | null>(null);

  // For USG (or any product where individual datasheets replace grouped summary strings)
  const useDatasheetCatalog = productSlug === 'usg' && productDatasheets.length > 0;
  const awpDatasheet = productDatasheets.find((d) => d.id === 'awp');

  const resolveDatasheetForModel = (modelLabel: string): DatasheetEntry | undefined => {
    const normalized = modelLabel.trim().toLowerCase();
    const exact = productDatasheets.find((d) => d.modelName.toLowerCase() === normalized);
    if (exact) return exact;
    if (normalized.includes('awp') && awpDatasheet) return awpDatasheet;
    return undefined;
  };

  return (
    <>
      <div id="verified-models" className="pt-3 border-t border-slate-200/80 scroll-mt-24">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <h3 className="text-xs font-mono uppercase tracking-wider text-slate-500 font-semibold">
            Verified Models &amp; Editions
          </h3>
          {productDatasheets.length > 0 && (
            <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold text-[#059669] bg-emerald-50 border border-emerald-200/80 px-2.5 py-0.5 rounded-full">
              <FileDown className="w-3 h-3" />
              <span>
                {productDatasheets.length}{' '}
                {productDatasheets.length === 1 ? 'Official Datasheet' : 'Official Datasheets'} (PDF)
              </span>
            </span>
          )}
        </div>

        {productDatasheets.length > 0 && (
          <p className="text-xs text-slate-500 mb-3">
            Click any datasheet-enabled model below to enter your details and download the official PDF.
          </p>
        )}

        <div className="flex flex-wrap gap-2">
          {useDatasheetCatalog
            ? productDatasheets.map((ds) => (
                <button
                  key={ds.id}
                  type="button"
                  onClick={() => setSelectedDatasheet(ds)}
                  title={`Download ${ds.fileName}`}
                  className="group px-3 py-1.5 rounded-lg glossy-inset hover:bg-sky-50 hover:border-[#1D4ED8]/60 hover:-translate-y-0.5 text-xs font-mono text-slate-800 hover:text-[#1E3A8A] font-semibold inline-flex items-center gap-2 transition-all cursor-pointer shadow-sm"
                >
                  <span>{ds.modelName}</span>
                  <span className="inline-flex items-center gap-1 text-[10px] uppercase tracking-wider px-1.5 py-0.5 rounded bg-sky-100/90 text-[#1E3A8A] group-hover:bg-[#1D4ED8] group-hover:text-white transition-colors">
                    <FileDown className="w-3 h-3" />
                    <span>PDF</span>
                  </span>
                </button>
              ))
            : models.map((model) => {
                const matched = resolveDatasheetForModel(model);
                if (matched) {
                  return (
                    <button
                      key={model}
                      type="button"
                      onClick={() => setSelectedDatasheet(matched)}
                      title={`Download ${matched.fileName}`}
                      className="group px-3 py-1.5 rounded-lg glossy-inset hover:bg-sky-50 hover:border-[#1D4ED8]/60 hover:-translate-y-0.5 text-xs font-mono text-slate-800 hover:text-[#1E3A8A] font-semibold inline-flex items-center gap-2 transition-all cursor-pointer shadow-sm"
                    >
                      <span>{model}</span>
                      <span className="inline-flex items-center gap-1 text-[10px] uppercase tracking-wider px-1.5 py-0.5 rounded bg-sky-100/90 text-[#1E3A8A] group-hover:bg-[#1D4ED8] group-hover:text-white transition-colors">
                        <FileDown className="w-3 h-3" />
                        <span>PDF</span>
                      </span>
                    </button>
                  );
                }

                return (
                  <span
                    key={model}
                    className="px-3 py-1.5 rounded-lg glossy-inset text-xs font-mono text-slate-800 font-medium"
                  >
                    {model}
                  </span>
                );
              })}
        </div>
      </div>

      <DatasheetDownloadModal
        datasheet={selectedDatasheet}
        availableDatasheets={productDatasheets}
        productSlug={productSlug}
        onSelectDatasheet={setSelectedDatasheet}
        onClose={() => setSelectedDatasheet(null)}
      />
    </>
  );
}
