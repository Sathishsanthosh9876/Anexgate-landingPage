'use client';

import React from 'react';
import { Shield, Wifi, Cpu, Headphones, RotateCw, AlertTriangle, CheckCircle2 } from 'lucide-react';
import FlipCard from '@/components/ui/FlipCard';

const CHALLENGE_VS_DEFENSE = [
  {
    code: '01 / MAKE IN INDIA OEM',
    challengeTitle: 'Opaque Foreign Black Boxes',
    challengeSummary:
      'Reliance on opaque offshore firewall vendors slows down customization, local engineering support, and public procurement alignment.',
    defenseTitle: 'In-House Hardware & Firmware Ownership',
    defenseSummary:
      'Designed and assembled under SSSPL in India with direct control over routing, USG firewall policies, and Class-1 OEM procurement criteria.',
    color: '#E11D48',
    side: 'left',
    icon: <Cpu className="w-5 h-5 text-[#E11D48]" />,
  },
  {
    code: '02 / MULTI-WAN RESILIENCE',
    challengeTitle: 'Single-ISP Branch Outages',
    challengeSummary:
      'One regional fiber cut or broadband brownout disconnects bank ATMs, POS billing terminals, and clinics from central servers.',
    defenseTitle: 'Bonded Multi-WAN + Dual 4G LTE Failover',
    defenseSummary:
      'ACE SD-WAN routers continuously verify carrier links and fail sessions cleanly over to dual 4G LTE SIMs or alternate lines automatically.',
    color: '#0A9CFF',
    side: 'right',
    icon: <Wifi className="w-5 h-5 text-[#0284C7]" />,
  },
  {
    code: '03 / SINGLE VENDOR ARCHITECTURE',
    challengeTitle: 'Fragmented Point-Tool Sprawl',
    challengeSummary:
      'Stitching separate VPN servers, hotspot controllers, web filters, and SD-WAN boxes creates policy blind spots across branches.',
    defenseTitle: 'Coordinated AnexGATE Product Stack',
    defenseSummary:
      'USG perimeter inspection, ACE branches, VPN Concentrators, AnexConnect NMS, AnexHub ZTD, AnexShield & AnexSPOT work cohesively.',
    color: '#7C3AED',
    side: 'left',
    icon: <Shield className="w-5 h-5 text-[#7C3AED]" />,
  },
  {
    code: '04 / BENGALURU & DELHI DESKS',
    challengeTitle: 'Slow Escalation & Remote Isolation',
    challengeSummary:
      'Tiered overseas ticket queues delay critical branch onboarding, troubleshooting, and network architecture reviews.',
    defenseTitle: 'Direct Domestic Engineering Support',
    defenseSummary:
      'Partner directly with Bengaluru headquarters & Delhi branch teams via +91 90667 64493 / +91 99864 64197 for rapid escalation.',
    color: '#059669',
    side: 'right',
    icon: <Headphones className="w-5 h-5 text-[#059669]" />,
  },
];

export default function WhyChooseSection() {
  return (
    <section id="why-anexgate" className="py-12 md:py-16 bg-[#EEF4FC]/80 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="max-w-3xl mb-10">
          <span className="text-xs font-mono uppercase tracking-[0.15em] text-[#0284C7] font-bold">
            Why AnexGATE · Challenge vs Architecture Flip Cards
          </span>
          <h2 className="text-2xl sm:text-4xl font-bold text-slate-900 mt-2">
            Flip Each Pillar to Inspect Challenge vs Defense
          </h2>
          <p className="text-sm text-slate-600 mt-3 leading-relaxed">
            Real operational problems along our vertical fiber spine—hover or tap each card to reveal how AnexGATE
            solves it.
          </p>
        </div>

        <div className="relative">
          <div
            className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2 bg-gradient-to-b from-[#E11D48] via-[#0A9CFF] via-60% to-[#059669] opacity-55"
            aria-hidden="true"
          />

          <div className="space-y-8 md:space-y-10">
            {CHALLENGE_VS_DEFENSE.map((item) => {
              const isLeft = item.side === 'left';
              return (
                <div key={item.code} className="relative grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                  <div
                    className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-white border-2 z-10 shadow-sm"
                    style={{ borderColor: item.color, boxShadow: `0 0 12px ${item.color}55` }}
                    aria-hidden="true"
                  />

                  <div className={isLeft ? 'md:pr-10 spine-slab-left' : 'md:col-start-2 md:pl-10 spine-slab-right'}>
                    <FlipCard
                      heightClass="h-[235px]"
                      accentColor={item.color}
                      ariaLabel={`${item.challengeTitle} — flip to view AnexGATE architecture`}
                      front={
                        <>
                          <div className="space-y-2">
                            <div className="flex items-center justify-between gap-2">
                              <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold text-[#E11D48]">
                                <AlertTriangle className="w-3.5 h-3.5" />
                                <span>{item.code} · PROBLEM</span>
                              </span>
                              {item.icon}
                            </div>
                            <h3 className="text-lg font-bold text-slate-900">{item.challengeTitle}</h3>
                            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{item.challengeSummary}</p>
                          </div>

                          <div className="pt-3 border-t border-slate-200/80 flex items-center justify-between text-[11px] font-mono font-semibold text-[#0284C7]">
                            <span>Flip for AnexGATE Defense</span>
                            <RotateCw className="w-3.5 h-3.5" />
                          </div>
                        </>
                      }
                      back={
                        <>
                          <div className="space-y-2">
                            <div className="flex items-center justify-between gap-2">
                              <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold text-[#059669]">
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                <span>ANEXGATE APPROACH</span>
                              </span>
                              {item.icon}
                            </div>
                            <h3 className="text-lg font-bold text-slate-900">{item.defenseTitle}</h3>
                            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">{item.defenseSummary}</p>
                          </div>

                          <div className="pt-3 border-t border-slate-200/80 text-[11px] font-mono font-semibold text-[#059669]">
                            VERIFIED ENGINEERING CAPABILITY
                          </div>
                        </>
                      }
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
