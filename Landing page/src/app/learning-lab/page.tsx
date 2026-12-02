import React from 'react';
import type { Metadata } from 'next';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import LearningLabContent from '@/components/learning-lab/LearningLabContent';

export const metadata: Metadata = {
  title: 'Learning Lab | Interactive Networking & PCB Explorer',
  description:
    'Explore 15 networking devices and an educational PCB component teardown, build topologies in a browser network simulator, and master subnetting, VLANs & firewalls.',
};

export default function LearningLabPage() {
  return (
    <>
      <Navigation />
      <LearningLabContent />
      <Footer />
    </>
  );
}
