'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function DrawMapPage() {
  return (
    <div className="min-h-screen bg-[#1e1e1e] flex flex-col">
      <Navigation />
      <main className="flex-1 w-full h-[calc(100vh-82px)]">
        <iframe
          src="/drawio/index.html?dev=1&ui=dark"
          title="AnexGATE Draw Studio"
          className="w-full h-full border-0"
        />
      </main>
    </div>
  );
}
