import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { INDUSTRIES } from '@/data/industries';
import { ArrowLeft, AlertTriangle, CheckCircle2, ArrowRight, Cpu } from 'lucide-react';

export function generateStaticParams() {
  return INDUSTRIES.map((i) => ({ slug: i.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const ind = INDUSTRIES.find((i) => i.slug === params.slug);
  if (!ind) return { title: 'Industry Not Found' };
  return {
    title: `${ind.name} Solutions | AnexGATE`,
    description: ind.summary,
  };
}

export default function IndustryDetailPage({ params }: { params: { slug: string } }) {
  const ind = INDUSTRIES.find((i) => i.slug === params.slug);
  if (!ind) notFound();

  return (
    <>
      <Navigation />
      <main id="main-content" className="min-h-screen bg-[#05070B] text-slate-100 cyber-grid pt-12 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <Link
            href="/industries"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#38BDF8] hover:text-white mb-8 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Industries
          </Link>

          <span className="inline-block text-[11px] font-mono uppercase tracking-widest text-[#38BDF8] bg-[#0A9CFF]/10 border border-[#0A9CFF]/30 px-3 py-1 rounded-full mb-3">
            {ind.kicker}
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-4">
            {ind.name}
          </h1>
          <p className="text-base sm:text-lg text-slate-300 mb-10 max-w-3xl leading-relaxed">
            {ind.summary}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="p-6 rounded-2xl cyber-card cyber-card-red">
              <h2 className="text-base font-bold text-white mb-4 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-[#E11D48]" /> Sector Networking &amp; Security Challenges
              </h2>
              <ul className="space-y-3">
                {ind.challenges.map((c) => (
                  <li key={c} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300 leading-relaxed">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E11D48] shrink-0 mt-2" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-6 rounded-2xl cyber-card cyber-card-green">
              <h2 className="text-base font-bold text-white mb-4 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#10B981]" /> Relevant AnexGATE Solutions
              </h2>
              <ul className="space-y-3">
                {ind.solutions.map((s) => (
                  <li key={s} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200 leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="p-6 rounded-2xl cyber-card mb-8">
            <h2 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-2">
              <Cpu className="w-4 h-4 text-[#38BDF8]" /> Recommended AnexGATE Appliances &amp; Modules
            </h2>
            <div className="flex flex-wrap gap-2.5">
              {ind.products.map((p) => (
                <span
                  key={p}
                  className="px-3.5 py-2 rounded-lg bg-[#070B14] border border-white/10 text-xs font-mono text-[#38BDF8]"
                >
                  {p}
                </span>
              ))}
            </div>
          </div>

          <Link
            href="/work-with-us"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#0A9CFF] via-[#6D28D9] to-[#E11D48] text-white font-bold text-xs sm:text-sm hover:brightness-110 transition-all"
          >
            <span>Talk to Our Experts</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
