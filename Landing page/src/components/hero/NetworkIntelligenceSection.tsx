'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ShieldAlert, Radio, Router, ShieldCheck, Cloud, Server, ArrowRight } from 'lucide-react';

type ScenarioId = 'normal' | 'failover' | 'intrusion' | 'guest';

interface ScenarioState {
  id: ScenarioId;
  label: string;
  badge: string;
  headline: string;
  detail: string;
  branchStatus: string;
  tunnelStatus: string;
  firewallVerdict: string;
  cloudStatus: string;
  primaryLinkActive: boolean;
  lteBackupActive: boolean;
  alertBlocked: boolean;
}

const SCENARIOS: ScenarioState[] = [
  {
    id: 'normal',
    label: 'Normal Encrypted Mesh',
    badge: 'GREEN TELEMETRY',
    headline: 'Branches routed over primary fiber + encrypted IPsec tunnels to HQ USG',
    detail:
      'ACE SD-WAN monitors link quality in real time while USG applies stateful firewalling, IPS, and web policies across outbound sessions.',
    branchStatus: 'Fiber WAN1 Active · LTE Standby',
    tunnelStatus: 'IPsec AES Tunnel Up',
    firewallVerdict: 'PERMITTED · DPI Clean',
    cloudStatus: 'AnexConnect Fleet Synced',
    primaryLinkActive: true,
    lteBackupActive: false,
    alertBlocked: false,
  },
  {
    id: 'failover',
    label: 'ISP Outage → LTE Failover',
    badge: 'AUTO FAILOVER',
    headline: 'Primary broadband dropped — ACE SD-WAN fails traffic over to Dual 4G LTE SIM automatically',
    detail:
      'Point-of-sale billing, ERP sync, and SCADA health telemetry reroute onto cellular backup without waiting for manual ticket escalation.',
    branchStatus: 'WAN1 Down · 4G LTE Active',
    tunnelStatus: 'IPsec Rerouted via LTE',
    firewallVerdict: 'CONTINUITY PRESERVED',
    cloudStatus: 'Failover Logged in AnexConnect',
    primaryLinkActive: false,
    lteBackupActive: true,
    alertBlocked: false,
  },
  {
    id: 'intrusion',
    label: 'Perimeter Threat Blocked',
    badge: 'RED ALERT CONTAINED',
    headline: 'USG IDS/IPS intercepts exploit signature & quarantines lateral attempt toward OT/SCADA zone',
    detail:
      'Unauthorized exploit probe originating from compromised endpoint is dropped at the USG / OT boundary before reaching production PLCs.',
    branchStatus: 'Anomaly Quarantined',
    tunnelStatus: 'DMZ Policy Enforced',
    firewallVerdict: 'BLOCKED BY USG IPS',
    cloudStatus: 'Security Event Audited',
    primaryLinkActive: true,
    lteBackupActive: false,
    alertBlocked: true,
  },
  {
    id: 'guest',
    label: 'AnexSPOT Guest Wi-Fi Isolation',
    badge: 'GUEST AAA ISOLATED',
    headline: 'Visitors authenticate through AnexSPOT captive portal on a strictly isolated VLAN',
    detail:
      'Guests receive fair bandwidth quotas and AAA session logging while internal finance, billing POS, and OT networks stay unreachable.',
    branchStatus: 'Captive Portal AAA Active',
    tunnelStatus: 'Guest VLAN Segregated',
    firewallVerdict: 'NO INTERNAL LAN BRIDGE',
    cloudStatus: 'AAA Accounting Recorded',
    primaryLinkActive: true,
    lteBackupActive: false,
    alertBlocked: false,
  },
];

export default function NetworkIntelligenceSection() {
  const [scenarioId, setScenarioId] = useState<ScenarioId>('normal');
  const current = SCENARIOS.find((s) => s.id === scenarioId) || SCENARIOS[0];

  return (
    <section id="network-intelligence" className="reveal-section py-16 md:py-24 bg-[#070A12] border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div>
            <span className="text-xs font-mono uppercase tracking-[0.15em] text-[#10B981] font-semibold">
              Network Intelligence Visualisation
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold text-white mt-2">
              See How Every Edge Node Communicates
            </h2>
          </div>
          <p className="text-sm text-slate-300 max-w-md leading-relaxed">
            Simulate operational network states interactively across branch ACE routers, encrypted VPN tunnels,
            headquarters USG firewalls, cloud management, and OT endpoints.
          </p>
        </div>

        {/* Scenario Mode Selector */}
        <div className="flex flex-wrap gap-2 mb-6">
          {SCENARIOS.map((sc) => {
            const active = sc.id === current.id;
            return (
              <button
                key={sc.id}
                type="button"
                onClick={() => setScenarioId(sc.id)}
                className={`px-4 py-2.5 rounded-xl text-xs font-semibold border transition-all ${
                  active
                    ? sc.id === 'intrusion'
                      ? 'bg-[#E11D48]/20 text-white border-[#E11D48]'
                      : 'bg-[#0C172B] text-white border-[#0A9CFF] shadow-[0_0_16px_rgba(10,156,255,0.2)]'
                    : 'bg-white/[0.03] text-slate-300 border-white/10 hover:text-white'
                }`}
              >
                {sc.label}
              </button>
            );
          })}
        </div>

        {/* Interactive Topology Visualization Surface */}
        <div className="rounded-2xl cyber-card p-6 sm:p-8 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-4 border-b border-white/10">
            <div>
              <span
                className={`inline-flex items-center gap-1.5 text-[11px] font-mono uppercase px-2.5 py-0.5 rounded border ${
                  current.alertBlocked
                    ? 'text-[#E11D48] bg-[#E11D48]/10 border-[#E11D48]/30'
                    : 'text-[#10B981] bg-[#10B981]/10 border-[#10B981]/30'
                }`}
              >
                <Radio className="w-3 h-3" />
                {current.badge}
              </span>
              <h3 className="text-lg sm:text-xl font-bold text-white mt-2">{current.headline}</h3>
              <p className="text-xs sm:text-sm text-slate-300 mt-1">{current.detail}</p>
            </div>
            <Link
              href="/learning-lab#simulator"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-[#0A9CFF] text-white hover:text-[#05070B] text-xs font-bold shrink-0 transition-colors"
            >
              <span>Test in Full Simulator</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* 4-Stage Topology Visual Flow */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 relative">
            {/* Node 1: Branch Office & ACE SD-WAN */}
            <div className="p-4 rounded-xl bg-[#070B14] border border-white/10 space-y-2.5">
              <div className="flex items-center justify-between">
                <Router className="w-5 h-5 text-[#38BDF8]" />
                <span
                  className={`text-[10px] font-mono px-2 py-0.5 rounded ${
                    current.lteBackupActive
                      ? 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
                      : 'bg-[#10B981]/15 text-[#10B981]'
                  }`}
                >
                  {current.lteBackupActive ? 'LTE FAILOVER' : 'PRIMARY WAN'}
                </span>
              </div>
              <h4 className="text-sm font-bold text-white">Branch + ACE SD-WAN</h4>
              <p className="text-[11px] font-mono text-slate-300">{current.branchStatus}</p>
            </div>

            {/* Node 2: Encrypted VPN / Tunnel Fabric */}
            <div className="p-4 rounded-xl bg-[#070B14] border border-white/10 space-y-2.5">
              <div className="flex items-center justify-between">
                <Server className="w-5 h-5 text-[#8B5CF6]" />
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#8B5CF6]/15 text-[#8B5CF6]">
                  TUNNEL PLANE
                </span>
              </div>
              <h4 className="text-sm font-bold text-white">IPsec / SSL VPN &amp; AnexHub</h4>
              <p className="text-[11px] font-mono text-slate-300">{current.tunnelStatus}</p>
            </div>

            {/* Node 3: HQ USG Firewall */}
            <div
              className={`p-4 rounded-xl bg-[#070B14] border space-y-2.5 transition-colors ${
                current.alertBlocked ? 'border-[#E11D48]' : 'border-white/10'
              }`}
            >
              <div className="flex items-center justify-between">
                {current.alertBlocked ? (
                  <ShieldAlert className="w-5 h-5 text-[#E11D48]" />
                ) : (
                  <ShieldCheck className="w-5 h-5 text-[#10B981]" />
                )}
                <span
                  className={`text-[10px] font-mono px-2 py-0.5 rounded ${
                    current.alertBlocked
                      ? 'bg-[#E11D48]/20 text-[#E11D48]'
                      : 'bg-[#10B981]/15 text-[#10B981]'
                  }`}
                >
                  USG INSPECTION
                </span>
              </div>
              <h4 className="text-sm font-bold text-white">HQ Unified Security Gateway</h4>
              <p className="text-[11px] font-mono text-slate-300">{current.firewallVerdict}</p>
            </div>

            {/* Node 4: Cloud AnexConnect & Protected OT/ERP */}
            <div className="p-4 rounded-xl bg-[#070B14] border border-white/10 space-y-2.5">
              <div className="flex items-center justify-between">
                <Cloud className="w-5 h-5 text-[#0A9CFF]" />
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#0A9CFF]/15 text-[#38BDF8]">
                  ORCHESTRATION
                </span>
              </div>
              <h4 className="text-sm font-bold text-white">Cloud NMS &amp; Protected Core</h4>
              <p className="text-[11px] font-mono text-slate-300">{current.cloudStatus}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
