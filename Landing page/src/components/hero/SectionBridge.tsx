import React from 'react';

export type BridgeVariant =
  | 'beam'
  | 'step'
  | 'wave'
  | 'prism'
  | 'ruler'
  | 'arc'
  | 'matrix'
  | 'fade'
  | 'chevron'
  | 'flare';

export default function SectionBridge({
  variant,
  fromBg = '#05070B',
  toBg = '#070A12',
}: {
  variant: BridgeVariant;
  fromBg?: string;
  toBg?: string;
}) {
  if (variant === 'beam') {
    return (
      <div
        className="section-bridge relative h-7 w-full overflow-hidden flex items-center"
        style={{ background: `linear-gradient(180deg, ${fromBg}, ${toBg})` }}
        aria-hidden="true"
      >
        <div className="w-full h-px bg-gradient-to-r from-transparent via-[#0A9CFF]/45 to-transparent relative">
          <span className="cmd-beam-pulse absolute top-[-2px] w-24 h-[5px] rounded-full bg-gradient-to-r from-transparent via-[#00F0FF] to-transparent blur-[1px]" />
        </div>
      </div>
    );
  }

  if (variant === 'step') {
    return (
      <div className="section-bridge relative w-full h-8 overflow-hidden" style={{ backgroundColor: fromBg }} aria-hidden="true">
        <svg viewBox="0 0 1440 32" preserveAspectRatio="none" className="w-full h-full block">
          <path d="M0,0 L460,0 L496,20 L944,20 L980,0 L1440,0 L1440,32 L0,32 Z" fill={toBg} />
          <path className="bridge-stroke" d="M0,1 L460,1 L496,21 L944,21 L980,1 L1440,1" fill="none" stroke="rgba(139,92,246,0.5)" strokeWidth="1.5" />
        </svg>
      </div>
    );
  }

  if (variant === 'wave') {
    return (
      <div className="section-bridge relative w-full h-8 overflow-hidden" style={{ backgroundColor: fromBg }} aria-hidden="true">
        <svg viewBox="0 0 1440 32" preserveAspectRatio="none" className="w-full h-full block">
          <path d="M0,14 C360,32 540,0 720,16 C900,32 1080,0 1440,14 L1440,32 L0,32 Z" fill={toBg} />
          <path className="bridge-stroke animate-packet-dash" d="M0,14 C360,32 540,0 720,16 C900,32 1080,0 1440,14" fill="none" stroke="rgba(56,189,248,0.48)" strokeWidth="1.5" strokeDasharray="6 6" />
        </svg>
      </div>
    );
  }

  if (variant === 'prism') {
    return (
      <div
        className="section-bridge relative w-full h-7 flex items-center justify-center overflow-hidden"
        style={{ background: `linear-gradient(180deg, ${fromBg}, ${toBg})` }}
        aria-hidden="true"
      >
        <div className="w-full max-w-5xl mx-auto px-6 flex items-center gap-3">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent to-[#E11D48]/65" />
          <div className="w-2.5 h-2.5 rotate-45 border border-[#38BDF8] bg-[#0A9CFF]/30 shadow-[0_0_12px_rgba(10,156,255,0.5)]" />
          <div className="flex-1 h-px bg-gradient-to-l from-transparent to-[#8B5CF6]/65" />
        </div>
      </div>
    );
  }

  if (variant === 'ruler') {
    return (
      <div
        className="section-bridge relative w-full h-7 overflow-hidden flex items-center justify-center"
        style={{ background: `linear-gradient(180deg, ${fromBg}, ${toBg})` }}
        aria-hidden="true"
      >
        <div
          className="w-full h-4 opacity-45"
          style={{
            backgroundImage: 'repeating-linear-gradient(90deg, rgba(16,185,129,0.55) 0 1px, transparent 1px 28px)',
            maskImage: 'linear-gradient(90deg, transparent, #000 20%, #000 80%, transparent)',
            WebkitMaskImage: 'linear-gradient(90deg, transparent, #000 20%, #000 80%, transparent)',
          }}
        />
      </div>
    );
  }

  if (variant === 'arc') {
    return (
      <div className="section-bridge relative w-full h-8 overflow-hidden" style={{ backgroundColor: fromBg }} aria-hidden="true">
        <svg viewBox="0 0 1440 32" preserveAspectRatio="none" className="w-full h-full block">
          <path d="M0,28 Q720,-4 1440,28 L1440,32 L0,32 Z" fill={toBg} />
          <path className="bridge-stroke" d="M0,28 Q720,-4 1440,28" fill="none" stroke="rgba(16,185,129,0.48)" strokeWidth="1.5" />
        </svg>
      </div>
    );
  }

  if (variant === 'matrix') {
    return (
      <div
        className="section-bridge relative w-full h-7 overflow-hidden flex items-center"
        style={{ background: `linear-gradient(180deg, ${fromBg}, ${toBg})` }}
        aria-hidden="true"
      >
        <div
          className="w-full h-4 opacity-45"
          style={{
            backgroundImage: 'radial-gradient(circle, rgba(139,92,246,0.75) 1.2px, transparent 1.2px)',
            backgroundSize: '18px 8px',
            maskImage: 'linear-gradient(90deg, transparent 5%, #000 50%, transparent 95%)',
            WebkitMaskImage: 'linear-gradient(90deg, transparent 5%, #000 50%, transparent 95%)',
          }}
        />
      </div>
    );
  }

  if (variant === 'chevron') {
    return (
      <div className="section-bridge relative w-full h-8 overflow-hidden" style={{ backgroundColor: fromBg }} aria-hidden="true">
        <svg viewBox="0 0 1440 32" preserveAspectRatio="none" className="w-full h-full block">
          <path d="M0,0 L720,26 L1440,0 L1440,32 L0,32 Z" fill={toBg} />
          <path className="bridge-stroke" d="M0,0 L720,26 L1440,0" fill="none" stroke="rgba(56,189,248,0.42)" strokeWidth="1.5" />
        </svg>
      </div>
    );
  }

  if (variant === 'flare') {
    return (
      <div
        className="section-bridge relative w-full h-7 overflow-hidden flex items-center justify-center"
        style={{ background: `linear-gradient(180deg, ${fromBg}, ${toBg})` }}
        aria-hidden="true"
      >
        <div className="w-3/4 h-[2px] bg-gradient-to-r from-transparent via-[#0A9CFF]/65 via-50% to-transparent blur-[0.5px]" />
      </div>
    );
  }

  return (
    <div
      className="section-bridge relative w-full h-6 overflow-hidden flex items-center"
      style={{ background: `linear-gradient(180deg, ${fromBg}, ${toBg})` }}
      aria-hidden="true"
    >
      <div className="w-full h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
    </div>
  );
}
