'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import HeroSection from '@/components/hero/HeroSection';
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

    const ctx = gsap.context(() => {
      const sections = gsap.utils.toArray<HTMLElement>('.reveal-section');
      sections.forEach((sec) => {
        gsap.from(sec, {
          y: 24,
          opacity: 0,
          duration: 0.55,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: sec,
            start: 'top 86%',
            once: true,
          },
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <main id="main-content" ref={containerRef} className="bg-[#05070B] text-slate-100 cyber-grid">
      <HeroSection />
      <TrustIntroSection />
      <CapabilitiesSection />
      <ProductsSection />
      <IndustrySolutionsSection />
      <NetworkIntelligenceSection />
      <LearningLabIntroSection />
      <WhyChooseSection />
      <GroupEcosystemSection />
      <ResourcesTeaserSection />
      <ContactCTASection />
    </main>
  );
}
