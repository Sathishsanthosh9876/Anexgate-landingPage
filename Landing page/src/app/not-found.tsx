import React from 'react';
import Link from 'next/link';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { ANEXDRAW_URL } from '@/data/ecosystem';
import { ShieldAlert, ArrowRight, ArrowUpRight } from 'lucide-react';

export default function NotFound() {
  return (
    <>
      <Navigation />
      <main id="main-content" className="min-h-[70vh] bg-[#05070B] text-slate-100 cyber-grid flex items-center justify-center px-6 py-20">
        <div className="max-w-xl w-full p-8 rounded-2xl cyber-card text-center space-y-4">
          <div className="w-12 h-12 rounded-xl bg-[#0A9CFF]/15 border border-[#0A9CFF]/40 text-[#38BDF8] flex items-center justify-center mx-auto">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <span className="text-xs font-mono uppercase tracking-widest text-[#38BDF8]">Route 404</span>
          <h1 className="text-3xl font-extrabold text-white">Page Not Found</h1>
          <p className="text-sm text-slate-300 leading-relaxed">
            The requested AnexGATE route or datasheet path could not be found. Browse our verified products, solutions,
            or launch the Learning Lab below.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link
              href="/"
              className="px-5 py-2.5 rounded-xl bg-[#0A9CFF] text-[#05070B] font-bold text-xs inline-flex items-center gap-2"
            >
              <span>Explore Homepage</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <a
              href={ANEXDRAW_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-xs font-semibold text-white inline-flex items-center gap-1.5"
            >
              <span>Open AnexDRAW Lab</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
