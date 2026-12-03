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
  fromBg = '#F4F8FD',
  toBg = '#EEF4FC',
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
        <div className="w-full h-px bg-gradient-to-r from-transparent via-[#0A9CFF]/35 to-transparent relative">
          <span className="cmd-beam-pulse absolute top-[-2px] w-24 h-[5px] rounded-full bg-gradient-to-r from-transparent via-[#0A9CFF] to-transparent blur-[1px]" />
        </div>
      </div>
    );
  }

  if (variant === 'step') {
    return (
      <div className="section-bridge relative w-full h-8 overflow-hidden" style={{ backgroundColor: fromBg }} aria-hidden="true">
        <svg viewBox="0 0 1440 32" preserveAspectRatio="none" className="w-full h-full block">
          <path d="M0,0 L460,0 L496,20 L944,20 L980,0 L1440,0 L1440,32 L0,32 Z" fill={toBg} />
          <path className="bridge-stroke" d="M0,1 L460,1 L496,21 L944,21 L980,1 L1440,1" fill="none" stroke="rgba(124,58,237,0.32)" strokeWidth="1.5" />
        </svg>
      </div>
    );
  }

  if (variant === 'wave') {
    return (
      <div className="section-bridge relative w-full h-8 overflow-hidden" style={{ backgroundColor: fromBg }} aria-hidden="true">
        <svg viewBox="0 0 1440 32" preserveAspectRatio="none" className="w-full h-full block">
          <path d="M0,14 C360,32 540,0 720,16 C900,32 1080,0 1440,14 L1440,32 L0,32 Z" fill={toBg} />
          <path className="bridge-stroke animate-packet-dash" d="M0,14 C360,32 540,0 720,16 C900,32 1080,0 1440,14" fill="none" stroke="rgba(2,132,199,0.38)" strokeWidth="1.5" strokeDasharray="6 6" />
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
          <div className="flex-1 h-px bg-gradient-to-r from-transparent to-[#E11D48]/45" />
          <div className="w-2.5 h-2.5 rotate-45 border border-[#0284C7] bg-[#0A9CFF]/20 shadow-[0_0_12px_rgba(10,156,255,0.3)]" />
          <div className="flex-1 h-px bg-gradient-to-l from-transparent to-[#7C3AED]/45" />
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
          className="w-full h-4 opacity-50"
          style={{
            backgroundImage: 'repeating-linear-gradient(90deg, rgba(5,150,105,0.45) 0 1px, transparent 1px 28px)',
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
          <path className="bridge-stroke" d="M0,28 Q720,-4 1440,28" fill="none" stroke="rgba(5,150,105,0.36)" strokeWidth="1.5" />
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
            backgroundImage: 'radial-gradient(circle, rgba(124,58,237,0.55) 1.2px, transparent 1.2px)',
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
          <path className="bridge-stroke" d="M0,0 L720,26 L1440,0" fill="none" stroke="rgba(2,132,199,0.34)" strokeWidth="1.5" />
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
        <div className="w-3/4 h-[2px] bg-gradient-to-r from-transparent via-[#0A9CFF]/45 via-50% to-transparent blur-[0.5px]" />
      </div>
    );
  }

  return (
    <div
      className="section-bridge relative w-full h-6 overflow-hidden flex items-center"
      style={{ background: `linear-gradient(180deg, ${fromBg}, ${toBg})` }}
      aria-hidden="true"
    >
      <div className="w-full h-px bg-gradient-to-r from-transparent via-slate-300/70 to-transparent" />
    </div>
  );
}
