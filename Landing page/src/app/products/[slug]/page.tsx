import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { PRODUCTS } from '@/data/products';
import { SOLUTIONS } from '@/data/solutions';
import { ANEXDRAW_URL } from '@/data/ecosystem';
import { ArrowLeft, CheckCircle2, ShieldAlert, Cpu, Layers, ArrowRight, ArrowUpRight } from 'lucide-react';

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const product = PRODUCTS.find((p) => p.slug === params.slug);
  if (!product) return { title: 'Product Not Found' };
  return {
    title: `${product.name} | AnexGATE`,
    description: product.tagline,
  };
}

export default function ProductDetailPage({ params }: { params: { slug: string } }) {
  const product = PRODUCTS.find((p) => p.slug === params.slug);
  if (!product) notFound();

  const matchingSolutions = SOLUTIONS.filter((s) => product.relatedSolutions.includes(s.slug));

  return (
    <>
      <Navigation />
      <main id="main-content" className="min-h-screen bg-[#05070B] text-slate-100 cyber-grid pt-12 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#38BDF8] hover:text-white mb-8 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Products Portfolio
          </Link>

          <div className="flex flex-wrap items-center gap-3 mb-3">
            <span className="text-[11px] font-mono uppercase tracking-widest text-[#38BDF8] bg-[#0A9CFF]/10 border border-[#0A9CFF]/30 px-3 py-1 rounded-full">
              {product.numberTag}
            </span>
            <span className="text-[11px] font-mono uppercase tracking-widest text-[#10B981] bg-[#10B981]/10 border border-[#10B981]/30 px-3 py-1 rounded-full">
              {product.family}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-4">
            {product.name}
          </h1>
          <p className="text-base sm:text-lg text-slate-300 mb-8 leading-relaxed max-w-3xl">
            {product.tagline}
          </p>

          {/* Overview + Architecture Flow */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8">
            <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl cyber-card space-y-4">
              <h2 className="text-lg font-bold text-white">Product &amp; Architecture Overview</h2>
              <p className="text-sm text-slate-300 leading-relaxed">{product.description}</p>

              <div className="pt-3 border-t border-white/10">
                <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3">
                  Verified Models &amp; Editions
                </h3>
                <div className="flex flex-wrap gap-2">
                  {product.models.map((model) => (
                    <span
                      key={model}
                      className="px-3 py-1.5 rounded-lg bg-[#070B14] border border-white/10 text-xs font-mono text-slate-200"
                    >
                      {model}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 p-6 sm:p-8 rounded-2xl cyber-card cyber-card-purple space-y-4">
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                <Layers className="w-4 h-4 text-[#8B5CF6]" />
                <span>Deployment Plane</span>
              </h2>
              <div className="space-y-3">
                {product.architectureLayers.map((layer, idx) => (
                  <div
                    key={layer}
                    className="p-3.5 rounded-xl bg-[#070B14] border border-white/10 flex items-start gap-3"
                  >
                    <span className="text-xs font-mono font-bold text-[#38BDF8]">0{idx + 1}</span>
                    <span className="text-xs text-slate-200 leading-relaxed">{layer}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Capabilities & Use Cases */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="p-6 sm:p-7 rounded-2xl cyber-card">
              <h2 className="text-base font-bold text-white mb-4 flex items-center gap-2">
                <Cpu className="w-4 h-4 text-[#38BDF8]" /> Key Capabilities
              </h2>
              <ul className="space-y-3">
                {product.capabilities.map((cap) => (
                  <li key={cap} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-6 sm:p-7 rounded-2xl cyber-card cyber-card-red">
              <h2 className="text-base font-bold text-white mb-4 flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 text-[#E11D48]" /> Industry Applications &amp; Use Cases
              </h2>
              <ul className="space-y-3">
                {product.useCases.map((uc) => (
                  <li key={uc} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E11D48] shrink-0 mt-2" />
                    <span>{uc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Related Solutions */}
          {matchingSolutions.length > 0 && (
            <div className="mb-8">
              <h2 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3">
                Related Solutions
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {matchingSolutions.map((sol) => (
                  <Link
                    key={sol.slug}
                    href={`/solutions/${sol.slug}`}
                    className="p-4 rounded-xl cyber-card hover:border-[#0A9CFF] flex items-center justify-between gap-2"
                  >
                    <div>
                      <span className="text-[10px] font-mono text-[#38BDF8] block">{sol.category}</span>
                      <span className="text-sm font-bold text-white">{sol.title}</span>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#38BDF8] shrink-0" />
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Datasheet & Hardware Transparency Notice */}
          <div className="p-6 rounded-2xl bg-[#090D16] border border-white/10 flex items-start gap-3.5 mb-8">
            <div className="p-2 rounded-lg bg-[#0A9CFF]/10 text-[#38BDF8] shrink-0">
              <Cpu className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xs font-bold font-mono uppercase tracking-wider text-white">
                Hardware Specifications &amp; Datasheet Confirmation
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 mt-1 leading-relaxed">{product.specsNote}</p>
            </div>
          </div>

          {/* CTAs */}
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/work-with-us"
              className="px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#0A9CFF] via-[#6D28D9] to-[#E11D48] text-white font-bold text-xs sm:text-sm inline-flex items-center gap-2 hover:brightness-110 transition-all"
            >
              <span>Collaborate With Us</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/resources"
              className="px-6 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 text-white font-semibold text-xs sm:text-sm inline-flex items-center gap-2 border border-white/15 transition-colors"
            >
              <span>Briefs &amp; Documentation</span>
            </Link>
            <a
              href={ANEXDRAW_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 text-[#38BDF8] font-semibold text-xs sm:text-sm inline-flex items-center gap-2 border border-white/15 transition-colors"
            >
              <span>Practice in AnexDRAW Lab</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
