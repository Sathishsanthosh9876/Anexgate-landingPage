import React from 'react';
import { Shield, Wifi, Cpu, Headphones } from 'lucide-react';

const DIFFERENTIATORS = [
  {
    title: 'In-House Hardware & Firmware Ownership',
    code: '01 / MAKE IN INDIA OEM',
    description:
      'Designed and assembled under SSSPL in India with complete control over core firewalling, SD-WAN routing, and security software—aligned with domestic public-sector and enterprise requirements.',
    accent: 'border-t-[#E11D48]',
    icon: <Cpu className="w-5 h-5 text-[#E11D48]" />,
  },
  {
    title: 'Engineered for Real-World Link Instability',
    code: '02 / MULTI-WAN RESILIENCE',
    description:
      'Multi-WAN load balancing combined with dual 4G LTE SIM failover and USB cellular tethering keeps critical branches and payment terminals operating across imperfect regional ISP networks.',
    accent: 'border-t-[#0A9CFF]',
    icon: <Wifi className="w-5 h-5 text-[#38BDF8]" />,
  },
  {
    title: 'Unified Stack Without Point-Tool Sprawl',
    code: '03 / SINGLE VENDOR ARCHITECTURE',
    description:
      'USG perimeter security, ACE SD-WAN branches, VPN Concentrators, AnexConnect NMS, AnexHub zero-touch deployment, AnexShield web filtering, and AnexSPOT guest AAA operate coherently together.',
    accent: 'border-t-[#8B5CF6]',
    icon: <Shield className="w-5 h-5 text-[#8B5CF6]" />,
  },
  {
    title: 'Direct Domestic Engineering Support',
    code: '04 / BENGALURU & DELHI DESKS',
    description:
      'Channel partners and enterprise teams work directly with Bengaluru engineering and dedicated sales/support lines—accelerating deployment turn-ups and troubleshooting.',
    accent: 'border-t-[#10B981]',
    icon: <Headphones className="w-5 h-5 text-[#10B981]" />,
  },
];

export default function WhyChooseSection() {
  return (
    <section id="why-anexgate" className="reveal-section py-16 md:py-24 bg-[#070A12] border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="max-w-3xl mb-12">
          <span className="text-xs font-mono uppercase tracking-[0.15em] text-[#38BDF8] font-semibold">
            Why AnexGATE
          </span>
          <h2 className="text-2xl sm:text-4xl font-bold text-white mt-2">
            Engineered Around Operational Reality
          </h2>
          <p className="text-sm text-slate-300 mt-3 leading-relaxed">
            Genuine architectural differentiators built over two decades of securing distributed Indian offices, banks,
            educational campuses, and operational infrastructure.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {DIFFERENTIATORS.map((item) => (
            <div
              key={item.code}
              className={`p-6 sm:p-7 rounded-2xl cyber-card border-t-2 ${item.accent} space-y-3`}
            >
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                  {item.icon}
                </div>
                <span className="text-[11px] font-mono text-slate-400">{item.code}</span>
              </div>
              <h3 className="text-lg font-bold text-white">{item.title}</h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
