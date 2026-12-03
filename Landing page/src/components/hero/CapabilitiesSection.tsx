'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  ShieldCheck,
  Wifi,
  Network,
  Lock,
  Layers,
  Activity,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';

interface CapabilityTab {
  id: string;
  label: string;
  title: string;
  accentHex: string;
  summary: string;
  layers: { stage: string; detail: string }[];
  bullets: string[];
  href: string;
  productLabel: string;
  icon: React.ReactNode;
}

const CAPABILITY_TABS: CapabilityTab[] = [
  {
    id: 'network-security',
    label: 'Network Security',
    title: 'Perimeter Defense & Deep Inspection',
    accentHex: '#E11D48',
    summary:
      'Protect enterprise and campus boundaries with stateful firewalling, IDS/IPS signatures, gateway anti-malware, and isolated OT/IT zoning.',
    layers: [
      { stage: 'Ingress Screening', detail: 'Stateful ACLs & intrusion signature matching at wire speed' },
      { stage: 'Payload Hygiene', detail: 'Gateway AV, anti-spam & malicious web category blocking' },
      { stage: 'Zone Isolation', detail: 'Granular LAN, DMZ, Guest & OT/SCADA policy separation' },
    ],
    bullets: [
      'Unified Security Gateway (AG25 to AG5000 Plus) scaling from SMBs to core data centers',
      'Application visibility & web filtering policies enforced per user group',
      'Comprehensive audit trails for internal security reviews',
    ],
    href: '/solutions/unified-threat-management',
    productLabel: 'Unified Security Gateway (USG)',
    icon: <ShieldCheck className="w-4 h-4" />,
  },
  {
    id: 'secure-connectivity',
    label: 'Secure Connectivity',
    title: 'Multi-Carrier Edge Resilience',
    accentHex: '#0A9CFF',
    summary:
      'Keep remote operations, POS counters, ATMs, and regional offices connected over bonded fiber, broadband, and automatic 4G LTE cellular backup.',
    layers: [
      { stage: 'Multi-WAN Input', detail: 'Concurrent fiber, DSL broadband, leased line & USB/SIM LTE' },
      { stage: 'Health Telemetry', detail: 'Continuous packet-loss and link-reachability detection' },
      { stage: 'Instant Failover', detail: 'Automatic session preservation onto secondary cellular/ISP path' },
    ],
    bullets: [
      'Dual/multi 4G LTE SIM redundancy integrated across ACE branch models',
      'Outbound bandwidth load balancing to maximize existing telecom investments',
      'Built for remote Indian branch realities where single ISPs drop unexpectedly',
    ],
    href: '/solutions/secure-branch-connectivity',
    productLabel: 'ACE SD-WAN Router',
    icon: <Wifi className="w-4 h-4" />,
  },
  {
    id: 'sd-wan',
    label: 'SD-WAN',
    title: 'Application-Aware WAN Orchestration',
    accentHex: '#38BDF8',
    summary:
      'Replace or augment expensive legacy MPLS circuits with dynamic path selection, bandwidth bonding, and centralized policy steering.',
    layers: [
      { stage: 'Classify Traffic', detail: 'Identify ERP, voice, billing & cloud SaaS streams automatically' },
      { stage: 'Dynamic Steering', detail: 'Route latency-sensitive flows onto the healthiest WAN uplink' },
      { stage: 'Overlay Mesh', detail: 'Encrypted branch-to-HQ overlays orchestrated via AnexConnect' },
    ],
    bullets: [
      'Deployable across ACE Classic, Classic Pro, Advanced & Pro Gigabit appliances',
      'Rapid rollouts enabled through Zero-Touch Deployment (AnexHub)',
      'Clear per-link quality visibility across distributed offices',
    ],
    href: '/solutions/sd-wan',
    productLabel: 'ACE SD-WAN + AnexConnect',
    icon: <Network className="w-4 h-4" />,
  },
  {
    id: 'vpn',
    label: 'VPN',
    title: 'Scalable Hub & Workforce Encryption',
    accentHex: '#8B5CF6',
    summary:
      'Connect branches and mobile staff through dedicated VPN Concentrators (VPN 10–500) supporting IPsec, SSL VPN, and MFA across major operating systems.',
    layers: [
      { stage: 'Client / Branch Auth', detail: 'Identity verification with Multi-Factor Authentication (MFA)' },
      { stage: 'Encrypted Tunnel', detail: 'IPsec & SSL TLS encrypted transport over public internet' },
      { stage: 'Granular Access', detail: 'Identity-mapped access limited strictly to authorized subnets' },
    ],
    bullets: [
      'Dedicated AnexGATE VPN Concentrators spanning VPN 10 through VPN 500',
      'Native endpoint client apps available for Windows, macOS, Android & iOS',
      'Seamless interoperability with headquarters USG and branch ACE gateways',
    ],
    href: '/solutions/vpn-connectivity',
    productLabel: 'VPN Concentrators',
    icon: <Lock className="w-4 h-4" />,
  },
  {
    id: 'unified-security',
    label: 'Unified Security',
    title: 'SASE, Cloud Filtering, DLP & Guest AAA',
    accentHex: '#10B981',
    summary:
      'Combine on-premise perimeter gateways with AnexShield cloud web security, AnexSPOT guest Wi-Fi AAA, AI-powered DLP, and isolated malware analysis.',
    layers: [
      { stage: 'Access Identity', detail: 'AnexSPOT captive portal AAA & isolated visitor VLAN segmentation' },
      { stage: 'Cloud Web Control', detail: 'AnexShield URL & category enforcement across distributed users' },
      { stage: 'Data & Payload Guard', detail: 'Outbound DLP checks and malware sandbox inspection workflows' },
    ],
    bullets: [
      'Eliminate unsafe unmanaged public hotspots with full AAA accountability',
      'Unified policy posture spanning corporate branches and guest zones',
      'Integrated defense against malicious downloads and unauthorized file exfiltration',
    ],
    href: '/solutions/sase',
    productLabel: 'AnexShield & AnexSPOT',
    icon: <Layers className="w-4 h-4" />,
  },
  {
    id: 'network-management',
    label: 'Network Management',
    title: 'Zero-Touch Onboarding & Central Telemetry',
    accentHex: '#0A9CFF',
    summary:
      'Provision remote branch devices automatically using AnexHub and track real-time link states, diagnostics, and logs across the fleet via AnexConnect.',
    layers: [
      { stage: 'Pre-Stage Policy', detail: 'Define baseline routing, VLANs & VPN profiles inside AnexHub' },
      { stage: 'Zero-Touch Sync', detail: 'Branch hardware auto-configures upon broadband power-on' },
      { stage: 'Fleet Observability', detail: 'Single-screen link status, alerts & AnexDebug diagnostics' },
    ],
    bullets: [
      'Minimize field engineering travel costs for retail, banking & logistics launches',
      'Single-pane multi-site operational visibility via AnexConnect',
      'Technical manuals and deployment references open at docs.anexgate.com',
    ],
    href: '/solutions/centralised-network-management',
    productLabel: 'AnexConnect & AnexHub',
    icon: <Activity className="w-4 h-4" />,
  },
];

export default function CapabilitiesSection() {
  const [activeId, setActiveId] = useState<string>(CAPABILITY_TABS[0].id);
  const [activeStage, setActiveStage] = useState<number>(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStage((prev) => (prev + 1) % 3);
    }, 2400);
    return () => clearInterval(timer);
  }, []);

  const current = CAPABILITY_TABS.find((t) => t.id === activeId) || CAPABILITY_TABS[0];

  return (
    <section id="capabilities" className="py-12 md:py-16 bg-[#05070B] [perspective:1200px]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-7">
          <div>
            <span className="text-xs font-mono uppercase tracking-[0.15em] text-[#38BDF8] font-semibold">
              Core Platform Capabilities
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold text-white mt-2">
              Command Console Architecture
            </h2>
          </div>
          <p className="text-sm text-slate-300 max-w-md leading-relaxed">
            Switch operational layers to inspect how AnexGATE sequences perimeter screening, failover routing,
            and centralized cloud control.
          </p>
        </div>

        {/* Interactive Dual-Pane Command Console (3D GSAP tilt-in target: .cap-console) */}
        <div className="cap-console rounded-2xl bg-[#080D18] border border-white/10 shadow-[0_24px_60px_rgba(0,0,0,0.75)] overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          {/* Left Vertical Command Rail */}
          <div
            role="tablist"
            aria-label="Core AnexGATE capabilities"
            className="lg:col-span-3 bg-[#050810] border-b lg:border-b-0 lg:border-r border-white/10 p-3 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-1 gap-1.5"
          >
            {CAPABILITY_TABS.map((tab) => {
              const active = tab.id === current.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveId(tab.id)}
                  className={`text-left px-3.5 py-3 rounded-lg text-xs font-semibold flex items-center gap-2.5 transition-colors border-l-2 ${
                    active
                      ? 'bg-white/[0.07] text-white'
                      : 'bg-transparent text-slate-400 border-transparent hover:text-slate-100'
                  }`}
                  style={{ borderLeftColor: active ? tab.accentHex : 'transparent' }}
                >
                  <span style={{ color: active ? tab.accentHex : undefined }}>{tab.icon}</span>
                  <span className="truncate">{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Right Active HUD Panel (No hover transform/lift) */}
          <div
            role="tabpanel"
            className="lg:col-span-9 p-6 sm:p-8 lg:p-10 grid grid-cols-1 xl:grid-cols-12 gap-8 items-start"
          >
            <div className="xl:col-span-6 space-y-4">
              <span
                className="inline-block text-[11px] font-mono uppercase tracking-wider px-3 py-1 rounded border"
                style={{
                  color: current.accentHex,
                  borderColor: `${current.accentHex}55`,
                  backgroundColor: `${current.accentHex}15`,
                }}
              >
                {current.productLabel}
              </span>
              <h3 className="text-xl sm:text-3xl font-bold text-white">{current.title}</h3>
              <p className="text-sm text-slate-300 leading-relaxed">{current.summary}</p>

              <ul className="space-y-2.5 pt-2">
                {current.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-2">
                <Link
                  href={current.href}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0A9CFF] hover:bg-[#38BDF8] text-[#05070B] font-bold text-xs uppercase tracking-wider transition-colors"
                >
                  <span>Explore Architecture</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Ambient Sequenced Pipeline Stages + 5-Layer Inspection Stack Infographic */}
            <div className="xl:col-span-6 space-y-4">
              <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 px-1">
                <span>DATAPATH EXECUTION SEQUENCE</span>
                <span className="text-[#10B981]">LIVE SEQUENCE</span>
              </div>

              {current.layers.map((layer, index) => {
                const stageLit = activeStage === index;
                return (
                  <div
                    key={layer.stage}
                    className="p-4 rounded-xl border transition-colors duration-500 flex items-start gap-4"
                    style={{
                      backgroundColor: stageLit ? 'rgba(14, 24, 44, 0.95)' : '#060A13',
                      borderColor: stageLit ? current.accentHex : 'rgba(255,255,255,0.08)',
                    }}
                  >
                    <div
                      className="w-8 h-8 rounded-lg font-mono text-xs font-bold flex items-center justify-center shrink-0 border"
                      style={{
                        color: stageLit ? '#FFFFFF' : '#94A3B8',
                        borderColor: stageLit ? current.accentHex : 'rgba(255,255,255,0.12)',
                        backgroundColor: stageLit ? `${current.accentHex}30` : 'transparent',
                      }}
                    >
                      0{index + 1}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-white">{layer.stage}</h4>
                      <p className="text-xs text-slate-300 mt-1 leading-relaxed">{layer.detail}</p>
                    </div>
                  </div>
                );
              })}

              {/* Compact Multi-Layer Visual Stack Diagram */}
              <div className="p-3.5 rounded-xl bg-[#050811] border border-white/10">
                <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block mb-2">
                  Defense-in-Depth Flow Map
                </span>
                <div className="grid grid-cols-5 gap-1.5 text-center text-[10px] font-mono">
                  {[
                    { label: 'WAN / LTE', c: '#38BDF8' },
                    { label: 'L3/4 FW', c: '#E11D48' },
                    { label: 'IPS / Web', c: '#8B5CF6' },
                    { label: 'VPN Mesh', c: '#0A9CFF' },
                    { label: 'Cloud NMS', c: '#10B981' },
                  ].map((node) => (
                    <div
                      key={node.label}
                      className="py-1.5 px-1 rounded bg-[#0B1222] border border-white/10 text-white"
                      style={{ borderBottomColor: node.c, borderBottomWidth: '2px' }}
                    >
                      {node.label}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
