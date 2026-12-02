import React from 'react';
import Link from 'next/link';
import { ExternalLink, ArrowUpRight } from 'lucide-react';

const PARTNER_CATEGORIES = [
  {
    name: 'Telecom & ISP Partners',
    role: 'Bandwidth & Carrier',
    description: 'Pulse Communication, Micro Sense, and Tier-1 bandwidth providers.',
    href: '/ecosystem#partners',
  },
  {
    name: 'Authorized System Integrators',
    role: 'Turnkey Deployment',
    description: 'Bonton, Zigma, EAFS, and Amvion Labs turnkey integrators.',
    href: '/ecosystem#partners',
  },
  {
    name: 'National OEM Alliances',
    role: 'Certified OEM',
    description: 'Official BSNL OEM partner and TN ELCOT certified vendor.',
    href: '/ecosystem#oem',
  },
  {
    name: 'Enterprise Customers',
    role: '2,000+ Deployments',
    description: 'Over 2,000+ deployments across BFSI, manufacturing, and defense.',
    href: '/ecosystem#customers',
  },
];

const GROUP_COMPANIES = [
  {
    name: 'SSSPL',
    role: 'Parent Entity',
    description:
      'Smile Security and Surveillance Pvt. Ltd. — the parent organisation established in 2004, headquartered in Bangalore.',
    url: 'https://sssl.co.in/',
  },
  {
    name: 'AnexSECURE',
    role: 'Security Services',
    description:
      'Complementary cybersecurity consultancy, assessments, and managed security services.',
    url: 'https://anexsecure.com/',
  },
  {
    name: 'AnexTECH',
    role: 'IT Infrastructure',
    description:
      'IT infrastructure integration, hardware deployment, and enterprise technical support.',
    url: 'https://anextech.co.in/',
  },
  {
    name: 'AnexVM',
    role: 'Virtualisation & Cloud',
    description:
      'Virtualisation and cloud-focused infrastructure offerings within the group ecosystem.',
    url: 'https://anexvm.co.in/',
  },
];

export default function GroupCompanies() {
  return (
    <section className="py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        <div className="max-w-3xl mb-12">
          <p className="text-xs font-mono uppercase tracking-widest text-[#6A0DFF] mb-2">
            Group Ecosystem
          </p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900">
            Part of the SSSPL Technology Group
          </h2>
          <p className="mt-3 text-slate-600">
            AnexGATE is the flagship networking and cybersecurity product brand under Smile Security
            and Surveillance Pvt. Ltd. (SSSPL), working alongside specialised sister divisions.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {GROUP_COMPANIES.map((company) => (
            <a
              key={company.name}
              href={company.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-6 rounded-xl bg-white border border-slate-200 hover:border-[#0284C7] hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-mono uppercase tracking-wider text-[#0284C7]">
                    {company.role}
                  </span>
                  <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-[#0284C7] transition-colors" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">{company.name}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{company.description}</p>
              </div>
              <span className="mt-5 inline-block text-xs font-semibold text-[#0284C7]">
                Visit official website →
              </span>
            </a>
          ))}
        </div>

        {/* Partners & Clients List */}
        <div className="mt-14 pt-12 border-t border-slate-200">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-mono uppercase tracking-widest text-[#0284C7] mb-1.5">
                Partners &amp; Clients
              </p>
              <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-900">
                Trusted Ecosystem &amp; Partner Network
              </h3>
            </div>
            <Link
              href="/ecosystem"
              className="text-xs font-semibold text-[#0284C7] hover:underline whitespace-nowrap"
            >
              View full partner directory →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PARTNER_CATEGORIES.map((partner) => (
              <Link
                key={partner.name}
                href={partner.href}
                className="group p-6 rounded-xl bg-white border border-slate-200 hover:border-[#0284C7] hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-mono uppercase tracking-wider text-[#6A0DFF]">
                      {partner.role}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-[#0284C7] transition-colors" />
                  </div>
                  <h4 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-[#0284C7] transition-colors">
                    {partner.name}
                  </h4>
                  <p className="text-sm text-slate-600 leading-relaxed">{partner.description}</p>
                </div>
                <span className="mt-5 inline-block text-xs font-semibold text-[#0284C7]">
                  View partners →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
