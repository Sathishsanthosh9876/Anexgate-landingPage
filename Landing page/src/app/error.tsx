'use client';

import React from 'react';
import Link from 'next/link';
import { AlertTriangle, RotateCcw } from 'lucide-react';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="min-h-screen bg-[#05070B] text-slate-100 cyber-grid flex items-center justify-center px-6">
      <div className="max-w-lg w-full p-8 rounded-2xl cyber-card text-center space-y-4">
        <div className="w-12 h-12 rounded-xl bg-[#E11D48]/15 border border-[#E11D48]/40 text-[#E11D48] flex items-center justify-center mx-auto">
          <AlertTriangle className="w-6 h-6" />
        </div>
        <h1 className="text-2xl font-bold text-white">Unexpected Interface Interrupted</h1>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
          {error.message || 'An unexpected rendering error occurred. You can safely retry loading this view.'}
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => reset()}
            className="px-5 py-2.5 rounded-xl bg-[#0A9CFF] text-[#05070B] font-bold text-xs inline-flex items-center gap-2"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Retry View</span>
          </button>
          <Link
            href="/"
            className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-xs font-semibold text-white"
          >
            Return Home
          </Link>
        </div>
      </div>
    </main>
  );
}
