'use client';

import React, { useState } from 'react';
import { LAB_DEVICES, PCB_COMPONENTS } from '@/data/learningLab';
import { Cpu, ZoomIn, ZoomOut, RotateCcw, Eye, Info, Layers } from 'lucide-react';

export default function DeviceAndPcbExplorer() {
  const [selectedDeviceId, setSelectedDeviceId] = useState<string>(LAB_DEVICES[0].id);
  const [selectedPcbId, setSelectedPcbId] = useState<string>(PCB_COMPONENTS[0].id);
  const [zoom, setZoom] = useState<number>(1);
  const [tiltX, setTiltX] = useState<number>(8);
  const [tiltY, setTiltY] = useState<number>(-4);
  const [beginnerMode, setBeginnerMode] = useState<boolean>(true);

  const device = LAB_DEVICES.find((d) => d.id === selectedDeviceId) || LAB_DEVICES[0];
  const activePart = PCB_COMPONENTS.find((p) => p.id === selectedPcbId) || PCB_COMPONENTS[0];

  const handleSelectDevice = (id: string) => {
    setSelectedDeviceId(id);
    const dev = LAB_DEVICES.find((d) => d.id === id);
    if (dev?.featuredPcbId) {
      setSelectedPcbId(dev.featuredPcbId);
    }
  };

  return (
    <section id="explorer" className="space-y-6 scroll-mt-24">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-mono uppercase tracking-[0.15em] text-[#38BDF8] font-semibold">
            Interactive Hardware &amp; Schematic Explorer
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">
            15 Networking Devices &amp; Educational PCB Teardown
          </h2>
        </div>

        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#8B5CF6]/10 border border-[#8B5CF6]/30 text-[11px] font-mono text-slate-200">
          <Info className="w-3.5 h-3.5 text-[#8B5CF6] shrink-0" />
          <span>Illustrative Educational Reference Model (Not a proprietary production Gerber schematic)</span>
        </div>
      </div>

      {/* 15 Networking Devices Selector Strip */}
      <div className="rounded-2xl cyber-card p-5 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-mono uppercase tracking-wider text-slate-300 font-semibold">
            Select Device (15 Core Network Hardware Types)
          </span>
          <span className="text-[11px] font-mono text-[#10B981]">{device.osiLayer}</span>
        </div>

        <div className="flex flex-wrap gap-2">
          {LAB_DEVICES.map((d) => {
            const active = d.id === device.id;
            return (
              <button
                key={d.id}
                type="button"
                onClick={() => handleSelectDevice(d.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                  active
                    ? 'bg-[#0A9CFF] text-[#05070B] border-[#38BDF8]'
                    : 'bg-[#070B14] text-slate-300 border-white/10 hover:text-white hover:border-white/25'
                }`}
              >
                {d.name.split(' (')[0]}
              </button>
            );
          })}
        </div>

        {/* Selected Device Breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-3 border-t border-white/10">
          <div className="p-3.5 rounded-xl bg-[#070B14] border border-white/10">
            <span className="text-[10px] font-mono uppercase text-[#38BDF8] block mb-1">Beginner Explanation</span>
            <p className="text-xs text-slate-200 leading-relaxed">{device.beginnerSummary}</p>
          </div>
          <div className="p-3.5 rounded-xl bg-[#070B14] border border-white/10">
            <span className="text-[10px] font-mono uppercase text-[#8B5CF6] block mb-1">How It Connects</span>
            <p className="text-xs text-slate-200 leading-relaxed">{device.howItConnects}</p>
          </div>
          <div className="p-3.5 rounded-xl bg-[#070B14] border border-white/10">
            <span className="text-[10px] font-mono uppercase text-[#10B981] block mb-1">Interfaces &amp; Practical Use</span>
            <p className="text-xs text-slate-200 leading-relaxed">
              <strong className="text-white block mb-0.5">{device.ports}</strong>
              {device.practicalUse}
            </p>
          </div>
        </div>
      </div>

      {/* Interactive Rotatable / Zoomable PCB Layout + Component Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Interactive PCB Canvas */}
        <div className="lg:col-span-7 rounded-2xl cyber-card p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-mono text-white font-semibold">
              <Cpu className="w-4 h-4 text-[#38BDF8]" />
              <span>Interactive Reference Network Appliance PCB</span>
            </div>

            {/* Rotate / Zoom Controls */}
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                aria-label="Zoom out PCB"
                onClick={() => setZoom((z) => Math.max(0.8, Number((z - 0.15).toFixed(2))))}
                className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200"
              >
                <ZoomOut className="w-3.5 h-3.5" />
              </button>
              <span className="text-[11px] font-mono text-slate-300 px-1.5">{Math.round(zoom * 100)}%</span>
              <button
                type="button"
                aria-label="Zoom in PCB"
                onClick={() => setZoom((z) => Math.min(1.6, Number((z + 0.15).toFixed(2))))}
                className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200"
              >
                <ZoomIn className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setTiltY((y) => (y >= 16 ? -16 : y + 8))}
                className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-[11px] font-mono text-slate-200"
              >
                Rotate Y
              </button>
              <button
                type="button"
                onClick={() => setTiltX((x) => (x >= 20 ? 0 : x + 6))}
                className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-[11px] font-mono text-slate-200"
              >
                Tilt X
              </button>
              <button
                type="button"
                aria-label="Reset PCB view"
                onClick={() => {
                  setZoom(1);
                  setTiltX(8);
                  setTiltY(-4);
                }}
                className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* 3D Perspective Stage */}
          <div className="relative h-[360px] sm:h-[420px] rounded-xl bg-[#04070D] border border-white/10 overflow-hidden flex items-center justify-center [perspective:1000px]">
            <div
              className="transition-transform duration-300 ease-out origin-center"
              style={{
                transform: `scale(${zoom}) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`,
              }}
            >
              <svg
                viewBox="0 0 600 420"
                className="w-[480px] sm:w-[540px] max-w-full h-auto drop-shadow-[0_24px_38px_rgba(0,0,0,0.9)]"
                role="img"
                aria-label="Illustrative educational networking appliance PCB layout"
              >
                {/* Dark Solder-Mask PCB Substrate */}
                <rect
                  x="70"
                  y="40"
                  width="475"
                  height="365"
                  rx="14"
                  fill="#081C24"
                  stroke="#10B981"
                  strokeWidth="2"
                  strokeOpacity="0.65"
                />

                {/* Ground Copper Mounting Holes */}
                {[
                  [90, 60],
                  [525, 60],
                  [90, 385],
                  [525, 385],
                ].map(([cx, cy], idx) => (
                  <g key={idx}>
                    <circle cx={cx} cy={cy} r="7" fill="#05070B" stroke="#F59E0B" strokeWidth="2.5" />
                  </g>
                ))}

                {/* Illustrative Signal & Power Copper Traces */}
                <g stroke="#38BDF8" strokeOpacity="0.28" strokeWidth="2" fill="none">
                  <path d="M291 142 H315 M291 182 H315 M243 202 V230 M195 256 H176 M143 297 V312 M143 344 V358 M287 284 L328 358" />
                  <path d="M425 150 H391 M452 183 V205 M486 221 H507" stroke="#F59E0B" strokeOpacity="0.35" />
                  <path d="M385 165 L444 345" stroke="#E11D48" strokeOpacity="0.35" />
                </g>

                {/* Clickable Components */}
                {PCB_COMPONENTS.map((comp) => {
                  const selected = comp.id === activePart.id;
                  return (
                    <g
                      key={comp.id}
                      className="cursor-pointer"
                      onClick={() => setSelectedPcbId(comp.id)}
                    >
                      <rect
                        x={comp.x}
                        y={comp.y}
                        width={comp.w}
                        height={comp.h}
                        rx="6"
                        fill={selected ? comp.color : '#0E1726'}
                        fillOpacity={selected ? 0.34 : 0.92}
                        stroke={comp.color}
                        strokeWidth={selected ? 2.8 : 1.3}
                      />
                      <text
                        x={comp.x + comp.w / 2}
                        y={comp.y + comp.h / 2 + 3}
                        textAnchor="middle"
                        fill={selected ? '#FFFFFF' : '#CBD5E1'}
                        fontSize="10"
                        fontWeight="bold"
                        fontFamily="monospace"
                      >
                        {comp.shortLabel}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>

          {/* Quick Component Picker */}
          <div className="flex flex-wrap gap-1.5">
            {PCB_COMPONENTS.map((part) => {
              const active = part.id === activePart.id;
              return (
                <button
                  key={part.id}
                  type="button"
                  onClick={() => setSelectedPcbId(part.id)}
                  className={`px-2.5 py-1 rounded text-[11px] font-mono border transition-all ${
                    active
                      ? 'bg-[#0E1B33] text-white border-[#38BDF8]'
                      : 'bg-[#070B14] text-slate-300 border-white/10 hover:text-white'
                  }`}
                >
                  {part.shortLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Component Deep-Dive Card */}
        <div className="lg:col-span-5 rounded-2xl cyber-card p-6 space-y-4">
          <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/10">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#38BDF8]">
                {activePart.category}
              </span>
              <h3 className="text-lg font-bold text-white mt-0.5">{activePart.name}</h3>
            </div>
            <button
              type="button"
              onClick={() => setBeginnerMode((b) => !b)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/15 text-[11px] font-mono text-[#10B981]"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>{beginnerMode ? 'Beginner + Tech' : 'Technical Only'}</span>
            </button>
          </div>

          {beginnerMode && (
            <div className="p-3.5 rounded-xl bg-[#10B981]/10 border border-[#10B981]/30">
              <span className="text-[10px] font-mono uppercase font-bold text-[#10B981] block mb-1">
                Simple Analogy for Beginners
              </span>
              <p className="text-xs text-slate-100 leading-relaxed">{activePart.beginnerNote}</p>
            </div>
          )}

          <div className="space-y-3 text-xs sm:text-sm">
            <div>
              <span className="text-[11px] font-mono uppercase text-slate-400 block">Primary Function</span>
              <p className="text-slate-200 mt-0.5 leading-relaxed">{activePart.functionSummary}</p>
            </div>
            <div>
              <span className="text-[11px] font-mono uppercase text-slate-400 block">How It Works</span>
              <p className="text-slate-200 mt-0.5 leading-relaxed">{activePart.howItWorks}</p>
            </div>
            <div>
              <span className="text-[11px] font-mono uppercase text-slate-400 block">PCB &amp; Bus Connections</span>
              <p className="text-slate-200 mt-0.5 leading-relaxed">{activePart.connections}</p>
            </div>
            <div>
              <span className="text-[11px] font-mono uppercase text-slate-400 block">Practical Network Impact</span>
              <p className="text-slate-200 mt-0.5 leading-relaxed">{activePart.practicalApplication}</p>
            </div>
          </div>

          <div className="pt-3 border-t border-white/10 flex items-start gap-2">
            <Layers className="w-4 h-4 text-[#8B5CF6] shrink-0 mt-0.5" />
            <div>
              <span className="text-[10px] font-mono uppercase text-slate-400 block">Technical Terminology</span>
              <span className="text-xs font-mono text-[#38BDF8]">{activePart.terminology}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
