'use client';

import React, { useState } from 'react';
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
  accentClass: string;
  badgeColor: string;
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
    accentClass: 'border-[#E11D48]/50',
    badgeColor: 'text-[#E11D48] bg-[#E11D48]/10 border-[#E11D48]/30',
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
    accentClass: 'border-[#0A9CFF]/50',
    badgeColor: 'text-[#38BDF8] bg-[#0A9CFF]/10 border-[#0A9CFF]/30',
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
    accentClass: 'border-[#38BDF8]/50',
    badgeColor: 'text-[#38BDF8] bg-[#38BDF8]/10 border-[#38BDF8]/30',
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
    accentClass: 'border-[#8B5CF6]/50',
    badgeColor: 'text-[#8B5CF6] bg-[#8B5CF6]/10 border-[#8B5CF6]/30',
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
    accentClass: 'border-[#10B981]/50',
    badgeColor: 'text-[#10B981] bg-[#10B981]/10 border-[#10B981]/30',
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
    accentClass: 'border-[#0A9CFF]/50',
    badgeColor: 'text-[#38BDF8] bg-[#0A9CFF]/10 border-[#0A9CFF]/30',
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
  const current = CAPABILITY_TABS.find((t) => t.id === activeId) || CAPABILITY_TABS[0];

  return (
    <section id="capabilities" className="reveal-section py-16 md:py-24 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <span className="text-xs font-mono uppercase tracking-[0.15em] text-[#38BDF8] font-semibold">
              Core Platform Capabilities
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold text-white mt-2">
              Integrated Security &amp; Networking Architecture
            </h2>
          </div>
          <p className="text-sm text-slate-300 max-w-md leading-relaxed">
            Explore how AnexGATE brings perimeter protection, SD-WAN resilience, VPN concentration, and cloud
            orchestration into one coordinated stack.
          </p>
        </div>

        {/* Interactive Capability Tabs */}
        <div
          role="tablist"
          aria-label="Core AnexGATE capabilities"
          className="flex flex-wrap gap-2 mb-8"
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
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold border transition-all ${
                  active
                    ? 'bg-[#0C172B] text-white border-[#0A9CFF] shadow-[0_0_20px_rgba(10,156,255,0.22)]'
                    : 'bg-white/[0.03] text-slate-300 border-white/10 hover:text-white hover:bg-white/[0.07]'
                }`}
              >
                <span className={active ? 'text-[#38BDF8]' : 'text-slate-400'}>{tab.icon}</span>
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Dynamic Architecture Inspector */}
        <div
          role="tabpanel"
          className={`rounded-2xl cyber-card ${current.accentClass} p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start`}
        >
          <div className="lg:col-span-6 space-y-5">
            <span className={`inline-block text-[11px] font-mono uppercase tracking-wider px-3 py-1 rounded-full border ${current.badgeColor}`}>
              {current.productLabel}
            </span>
            <h3 className="text-xl sm:text-3xl font-bold text-white">{current.title}</h3>
            <p className="text-sm text-slate-300 leading-relaxed">{current.summary}</p>

            <ul className="space-y-2.5 pt-1">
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

          {/* Packet / Flow Layer Pipeline Visualizer */}
          <div className="lg:col-span-6 space-y-3">
            <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 px-1 mb-1">
              <span>PACKET &amp; CONTROL PIPELINE</span>
              <span className="inline-flex items-center gap-1.5 text-[#10B981]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse" />
                ACTIVE STAGE
              </span>
            </div>

            {current.layers.map((layer, index) => (
              <div
                key={layer.stage}
                className="p-4 rounded-xl bg-[#070B14] border border-white/10 flex items-start gap-4 hover:border-[#0A9CFF]/50 transition-colors"
              >
                <div className="w-8 h-8 rounded-lg bg-[#0A9CFF]/12 border border-[#0A9CFF]/30 text-[#38BDF8] font-mono text-xs font-bold flex items-center justify-center shrink-0">
                  0{index + 1}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">{layer.stage}</h4>
                  <p className="text-xs text-slate-300 mt-1 leading-relaxed">{layer.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
