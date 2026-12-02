import React from 'react';
import type { Metadata } from 'next';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import EcosystemContent from '@/components/ecosystem/EcosystemContent';

export const metadata: Metadata = {
  title: 'Group Ecosystem & Partners | AnexGATE, SSSPL & Sister Brands',
  description:
    'Learn how AnexGATE collaborates alongside Smile Security & Surveillance Pvt. Ltd. (SSSPL), AnexSECURE, AnexTECH, and AnexVM, plus channel partner opportunities.',
};

export default function EcosystemPage() {
  return (
    <>
      <Navigation />
      <EcosystemContent />
      <Footer />
    </>
  );
}
