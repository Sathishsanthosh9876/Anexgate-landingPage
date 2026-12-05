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
        className="section-bridge relative w-full overflow-hidden flex items-center justify-center px-3 sm:px-6 py-5"
        style={{ background: `linear-gradient(180deg, ${fromBg}, ${toBg})` }}
        aria-hidden="true"
      >
        <div
          className="w-full max-w-[1440px] mx-auto rounded-2xl bg-white/85 backdrop-blur-2xl border border-white shadow-[0_16px_40px_-14px_rgba(15,23,42,0.12),inset_0_1.5px_0_rgba(255,255,255,1)] px-3 sm:px-6 py-3.5 space-y-2.5"
          style={{
            backgroundImage: 'radial-gradient(rgba(2,132,199,0.08) 1px, transparent 1px)',
            backgroundSize: '16px 16px',
          }}
        >
          {/* Top Architecture Blueprint Status Bar */}
          <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-widest text-slate-500 border-b border-slate-200/70 pb-1.5">
            <span className="font-bold text-[#0284C7]">Live Architecture · Zero-Trust OT → IT &amp; Perimeter Defense</span>
            <span className="inline-flex items-center gap-1.5 text-[#059669] font-bold">
              <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-ping" />
              Active
            </span>
          </div>

          <div className="flex items-center justify-between gap-2 sm:gap-3">
          {/* 1. Left: Hospital / Industrial OT Network */}
          <div className="flex items-center gap-2 shrink-0 px-2.5 sm:px-3.5 py-2 rounded-xl bg-emerald-50/90 border border-emerald-200/90 shadow-sm">
            <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-emerald-500/15 text-emerald-700">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 12h-4l-3 9L9 3l-3 9H2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <div className="hidden md:flex flex-col leading-tight">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-800">OT Network</span>
              <span className="text-[10px] font-mono text-emerald-700/80">ICU · MRI · SCADA</span>
            </div>
          </div>

          {/* Lane 1: OT -> OT SHIELD (One-way allowed; reverse request killed at OT SHIELD) */}
          <div className="relative flex-1 h-7 flex items-center min-w-[28px]">
            <div className="w-full h-[2.5px] rounded-full bg-gradient-to-r from-emerald-400/60 to-[#E11D48]/55" />
            <span className="fw-secure-1 absolute top-1/2 px-2 py-0.5 rounded-full bg-emerald-600 text-white text-[10px] font-mono font-bold shadow-sm whitespace-nowrap">
              OT →
            </span>
            <span className="fw-diode-kill absolute top-1/2 px-2 py-0.5 rounded-full bg-rose-600 text-white text-[10px] font-mono font-bold shadow-sm whitespace-nowrap">
              ← Req ✕
            </span>
          </div>

          {/* 2. AnexGATE OT SHIELD (One-Way Data Diode — kills reverse traffic) */}
          <div className="relative shrink-0">
            <span className="fw-block-poof absolute -left-2 -top-2 px-2 py-0.5 rounded-md bg-rose-600 text-white text-[10px] font-mono font-bold whitespace-nowrap shadow-sm pointer-events-none">
              KILLED! ✕
            </span>
            <div className="flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl bg-gradient-to-b from-white via-rose-50 to-rose-100/90 border border-rose-300/90 shadow-sm">
              <span className="w-2.5 h-2.5 rounded-full bg-[#E11D48] animate-pulse" />
              <div className="flex flex-col leading-tight">
                <span className="text-xs font-extrabold tracking-wide text-slate-900">
                  OT <span className="text-[#E11D48]">SHIELD</span>
                </span>
                <span className="hidden sm:block text-[10px] font-mono font-bold text-[#E11D48]">
                  1-WAY DIODE →
                </span>
              </div>
            </div>
          </div>

          {/* Lane 2: One-Way Secure Flow OT -> IT */}
          <div className="relative flex-1 h-7 flex items-center min-w-[32px]">
            <div className="w-full h-[2.5px] rounded-full bg-gradient-to-r from-[#E11D48]/45 via-sky-500/60 to-[#0284C7]/60" />
            <span className="fw-secure-2 absolute top-1/2 px-2 py-0.5 rounded-full bg-[#0284C7] text-white text-[10px] font-mono font-bold shadow-sm whitespace-nowrap">
              OT → IT ✓
            </span>
          </div>

          {/* 3. IT Network */}
          <div className="flex items-center gap-2 shrink-0 px-2.5 sm:px-3.5 py-2 rounded-xl bg-sky-50/90 border border-sky-200/90 shadow-sm">
            <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-sky-500/15 text-[#0284C7]">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="3" width="20" height="14" rx="2" />
                <path d="M8 21h8M12 17v4" strokeLinecap="round" />
              </svg>
            </span>
            <div className="hidden lg:flex flex-col leading-tight">
              <span className="text-xs font-bold uppercase tracking-wider text-[#0284C7]">IT Network</span>
              <span className="text-[10px] font-mono text-slate-600">ERP · Analytics</span>
            </div>
          </div>

          {/* Short Link IT <-> Firewall */}
          <div className="hidden sm:block w-6 lg:w-10 h-[2.5px] rounded-full bg-gradient-to-r from-[#0284C7]/50 to-[#0A9CFF]/70 shrink-0" />

          {/* 4. AnexGATE USG Firewall Shield */}
          <div className="relative shrink-0">
            <span className="fw-block-poof absolute left-1/2 -top-2 px-2 py-0.5 rounded-md bg-rose-600 text-white text-[10px] font-mono font-bold whitespace-nowrap shadow-sm pointer-events-none">
              BLOCKED! ✕
            </span>
            <div className="fw-shield-pulse flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl bg-gradient-to-b from-white via-sky-50 to-sky-100/90 border border-sky-300/90 shadow-sm">
              <svg className="w-4 h-4 text-[#0284C7]" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2L4 5.5v6.09c0 5.05 3.41 9.76 8 10.91 4.59-1.15 8-5.86 8-10.91V5.5L12 2zm-1 14l-3.5-3.5 1.41-1.41L11 13.17l4.59-4.59L17 10l-6 6z" />
              </svg>
              <div className="flex flex-col leading-tight">
                <span className="text-xs font-extrabold tracking-wide text-slate-900">
                  Anex<span className="text-[#0284C7]">USG</span>
                </span>
                <span className="hidden sm:block text-[10px] font-mono text-[#0284C7] font-semibold">
                  DPI · IPS
                </span>
              </div>
            </div>
          </div>

          {/* Lane 3: Attacks coming from Internet/Hacker leftward into USG Firewall */}
          <div className="relative flex-1 h-7 flex items-center min-w-[36px]">
            <div className="w-full h-[2.5px] rounded-full bg-gradient-to-r from-[#0284C7]/45 via-rose-400/55 to-rose-500/65" />
            <span className="fw-attack-left-1 absolute top-1/2 px-2 py-0.5 rounded-full bg-rose-600 text-white text-[10px] font-mono font-bold shadow-[0_2px_8px_rgba(244,63,94,0.45)] whitespace-nowrap">
              ⚠ DDoS
            </span>
            <span className="fw-attack-left-2 absolute top-1/2 px-2 py-0.5 rounded-full bg-amber-500 text-white text-[10px] font-mono font-bold shadow-[0_2px_8px_rgba(245,158,11,0.45)] whitespace-nowrap">
              ☠ Breach
            </span>
          </div>

          {/* 5. Right: Internet + Hacker Blocked */}
          <div className="flex items-center gap-2 shrink-0 px-2.5 sm:px-3.5 py-2 rounded-xl bg-rose-50/90 border border-rose-200/90 shadow-sm">
            <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-rose-500/15 text-rose-600">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
              </svg>
            </span>
            <div className="hidden md:flex flex-col leading-tight">
              <span className="text-xs font-bold uppercase tracking-wider text-rose-700">Internet Threat</span>
              <span className="text-[10px] font-mono text-rose-600/80">Hacker Blocked</span>
            </div>
          </div>
          </div>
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
