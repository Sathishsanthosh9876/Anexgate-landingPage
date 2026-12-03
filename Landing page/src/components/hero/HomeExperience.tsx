'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import HeroSection from '@/components/hero/HeroSection';
import SectionBridge from '@/components/hero/SectionBridge';
import TrustIntroSection from '@/components/hero/TrustIntroSection';
import CapabilitiesSection from '@/components/hero/CapabilitiesSection';
import ProductsSection from '@/components/hero/ProductsSection';
import IndustrySolutionsSection from '@/components/hero/IndustrySolutionsSection';
import NetworkIntelligenceSection from '@/components/hero/NetworkIntelligenceSection';
import LearningLabIntroSection from '@/components/hero/LearningLabIntroSection';
import WhyChooseSection from '@/components/hero/WhyChooseSection';
import GroupEcosystemSection from '@/components/hero/GroupEcosystemSection';
import ResourcesTeaserSection from '@/components/hero/ResourcesTeaserSection';
import ContactCTASection from '@/components/hero/ContactCTASection';

gsap.registerPlugin(ScrollTrigger);

export default function HomeExperience() {
  const containerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !containerRef.current) return;

    ScrollTrigger.config({ ignoreMobileResize: true });

    const ctx = gsap.context(() => {
      // Section 2: Manifesto clip unveil + staggered monolith pillars
      gsap.from('.trust-manifesto', {
        x: -22,
        opacity: 0,
        duration: 0.42,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: '.trust-manifesto', start: 'top 92%', once: true, fastScrollEnd: true },
      });
      gsap.from('.trust-pillar', {
        y: 16,
        opacity: 0,
        duration: 0.36,
        stagger: 0.06,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: '.trust-pillar', start: 'top 92%', once: true, fastScrollEnd: true },
      });

      // Section 3: 3D perspective tilt-in Console
      gsap.from('.cap-console', {
        rotateX: 5,
        y: 22,
        opacity: 0,
        duration: 0.44,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: '.cap-console', start: 'top 92%', once: true, fastScrollEnd: true },
      });

      // Section 4: Diagonal staggered rack-blade cascade
      gsap.from('.product-blade', {
        y: 20,
        x: -10,
        scale: 0.98,
        opacity: 0,
        duration: 0.38,
        stagger: { amount: 0.22, from: 'start' },
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: '#products', start: 'top 90%', once: true, fastScrollEnd: true },
      });

      // Section 5: Opposing split entrance for Industry index & Dossier
      gsap.from('.ind-rail-left', {
        x: -24,
        opacity: 0,
        duration: 0.42,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: '#industries', start: 'top 90%', once: true, fastScrollEnd: true },
      });
      gsap.from('.ind-dossier-right', {
        x: 24,
        opacity: 0,
        duration: 0.42,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: '#industries', start: 'top 90%', once: true, fastScrollEnd: true },
      });

      // Section 6: Depth scale reveal for NOC Deck
      gsap.from('.noc-deck', {
        scale: 0.97,
        y: 18,
        opacity: 0,
        duration: 0.42,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: '.noc-deck', start: 'top 90%', once: true, fastScrollEnd: true },
      });

      // Section 7: Stepped cascading upward reveal for Learning Lab tiles
      gsap.from('.lab-step-tile', {
        y: 26,
        opacity: 0,
        duration: 0.4,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: '#learning-lab-intro', start: 'top 90%', once: true, fastScrollEnd: true },
      });

      // Section 8: Alternating horizontal spine slab entrance
      gsap.utils.toArray<HTMLElement>('.spine-slab-left').forEach((el) => {
        gsap.from(el, {
          x: -22,
          opacity: 0,
          duration: 0.38,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: el, start: 'top 92%', once: true, fastScrollEnd: true },
        });
      });
      gsap.utils.toArray<HTMLElement>('.spine-slab-right').forEach((el) => {
        gsap.from(el, {
          x: 22,
          opacity: 0,
          duration: 0.38,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: el, start: 'top 92%', once: true, fastScrollEnd: true },
        });
      });

      // Section 9: Center-out fan reveal for Group Ecosystem
      gsap.from('.eco-node-card', {
        y: 18,
        scale: 0.98,
        opacity: 0,
        duration: 0.38,
        stagger: { amount: 0.2, from: 'center' },
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: '#group-companies', start: 'top 90%', once: true, fastScrollEnd: true },
      });

      // Section 10: Sequential left-to-right ledger wipe
      gsap.from('.ledger-row-item', {
        x: -18,
        opacity: 0,
        duration: 0.34,
        stagger: 0.06,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: '#resources-teaser', start: 'top 92%', once: true, fastScrollEnd: true },
      });

      // Section Bridges: Continuous connected reveal between adjacent sections
      gsap.utils.toArray<HTMLElement>('.section-bridge').forEach((bridge) => {
        gsap.from(bridge, {
          opacity: 0.35,
          scaleX: 0.95,
          duration: 0.32,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: bridge, start: 'top 95%', once: true, fastScrollEnd: true },
        });
      });

      // Section 11: Final CTA depth focus
      gsap.from('.cta-horizon', {
        scale: 0.98,
        y: 16,
        opacity: 0,
        duration: 0.4,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: '#contact', start: 'top 92%', once: true, fastScrollEnd: true },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <main id="main-content" ref={containerRef} className="bg-[#05070B] text-slate-100 cyber-grid">
      <HeroSection />
      <SectionBridge variant="beam" fromBg="#05070B" toBg="#070A12" />

      <TrustIntroSection />
      <SectionBridge variant="step" fromBg="#070A12" toBg="#05070B" />

      <CapabilitiesSection />
      <SectionBridge variant="wave" fromBg="#05070B" toBg="#070A12" />

      <ProductsSection />
      <SectionBridge variant="prism" fromBg="#070A12" toBg="#05070B" />

      <IndustrySolutionsSection />
      <SectionBridge variant="ruler" fromBg="#05070B" toBg="#070A12" />

      <NetworkIntelligenceSection />
      <SectionBridge variant="arc" fromBg="#070A12" toBg="#05070B" />

      <LearningLabIntroSection />
      <SectionBridge variant="matrix" fromBg="#05070B" toBg="#070A12" />

      <WhyChooseSection />
      <SectionBridge variant="fade" fromBg="#070A12" toBg="#05070B" />

      <GroupEcosystemSection />
      <SectionBridge variant="chevron" fromBg="#05070B" toBg="#070A12" />

      <ResourcesTeaserSection />
      <SectionBridge variant="flare" fromBg="#070A12" toBg="#05070B" />

      <ContactCTASection />
    </main>
  );
}
