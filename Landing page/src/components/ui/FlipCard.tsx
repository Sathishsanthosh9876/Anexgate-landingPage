'use client';

import React, { useState } from 'react';

interface FlipCardProps {
  front: React.ReactNode;
  back: React.ReactNode;
  heightClass?: string;
  accentColor?: string;
  ariaLabel?: string;
}

export default function FlipCard({
  front,
  back,
  heightClass = 'h-[310px]',
  accentColor = '#0A9CFF',
  ariaLabel = 'Interactive flip card',
}: FlipCardProps) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div
      className={`anex-flip-wrap ${heightClass} cursor-pointer`}
      onClick={() => setFlipped((f) => !f)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setFlipped((f) => !f);
        }
      }}
      role="button"
      tabIndex={0}
      aria-pressed={flipped}
      aria-label={ariaLabel}
    >
      <div className={`anex-flip-inner ${flipped ? 'is-flipped' : ''}`}>
        {/* Front Face */}
        <div
          className="anex-flip-face rounded-2xl bg-[#090F1D] border border-white/10 p-5 flex flex-col justify-between overflow-hidden shadow-[0_18px_40px_-14px_rgba(0,0,0,0.85)]"
          style={{ borderTop: `2px solid ${accentColor}` }}
        >
          {front}
        </div>

        {/* Back Face */}
        <div
          className="anex-flip-face anex-flip-back rounded-2xl bg-[#0A1326] border p-5 flex flex-col justify-between overflow-hidden shadow-[0_22px_50px_-12px_rgba(10,156,255,0.28)]"
          style={{ borderColor: accentColor }}
          onClick={(e) => {
            if ((e.target as HTMLElement).closest('a')) {
              e.stopPropagation();
            }
          }}
        >
          {back}
        </div>
      </div>
    </div>
  );
}
