export interface GroupCompany {
  id: string;
  name: string;
  legalEntity: string;
  relationship: 'Primary Brand' | 'Parent & Integration Entity' | 'Group Division';
  domain: string;
  internalHref: string;
  focus: string;
  description: string;
  contactEmail: string;
  accent: 'blue' | 'purple' | 'red' | 'green';
}

export interface OfficeLocation {
  label: string;
  city: string;
  address: string;
}

export const ANEXDRAW_URL =
  process.env.NEXT_PUBLIC_ANEXDRAW_URL || 'http://localhost:3006';

export const COMPANY_INFO = {
  brandName: 'AnexGATE',
  parentCompany: 'AnexGATE',
  foundedYear: '2004',
  founderAndMd: 'Rahul Gupta',
  oemClassification: 'Make in India – Class 1 OEM',
  procurementPortal: 'Government e-Marketplace (GeM) & Enterprise Channel Network',
  complianceNotations: ['Make in India – Class 1 OEM', 'CE Emission', 'FCC Class B', 'RoHS', 'UL / cUL'],
  salesPhone: '+91 90667 64493',
  supportPhone: '+91 99864 64197',
  salesEmail: 'sales@anexgate.com',
  infoEmail: 'info@anexgate.com',
  docsDomain: 'docs.anexgate.com',
  websiteDomain: 'anexgate.com',
};

export const OFFICE_LOCATIONS: OfficeLocation[] = [
  {
    label: 'Headquarters',
    city: 'Bengaluru, Karnataka',
    address:
      'Fourth Floor, AK Arcade, Katha No. 347 (Old No. 21/2), Old Madras Road, above Unilet Showroom, TC Palya Service Road, Bhattarahalli, K.R. Puram, Bengaluru, Karnataka – 560049, India',
  },
  {
    label: 'Branch Office',
    city: 'Delhi NCR',
    address: 'B-7/A, Guru Ram Das Nagar, Laxmi Nagar, Delhi – 110092, India',
  },
];

export const GROUP_COMPANIES: GroupCompany[] = [
  {
    id: 'anexgate',
    name: 'AnexGATE',
    legalEntity: 'Networking & Cybersecurity Flagship',
    relationship: 'Primary Brand',
    domain: 'anexgate.com',
    internalHref: '/about',
    focus: 'Enterprise Firewalls (USG), ACE SD-WAN, VPN & Edge Security',
    description:
      'Indigenous networking and cybersecurity brand engineering Unified Security Gateways (AG25–AG5000), ACE SD-WAN routers, VPN Concentrators, AnexConnect NMS, AnexHub ZTD, AnexShield, AnexSPOT, and OT/SCADA defense.',
    contactEmail: 'sales@anexgate.com',
    accent: 'blue',
  },
];

export interface PartnerTierInfo {
  title: string;
  audience: string;
  benefits: string[];
}

export const PARTNER_PROGRAM_TIERS: PartnerTierInfo[] = [
  {
    title: 'Managed Service Providers & ISPs',
    audience: 'Telecom operators & regional bandwidth providers',
    benefits: [
      'Deliver multi-WAN bonded ACE SD-WAN circuits with centralized visibility via AnexConnect',
      'Combine fiber broadband and LTE cellular failover for near-continuous uptime',
      'Streamline remote branch turn-ups with Zero-Touch Deployment via AnexHub',
    ],
  },
  {
    title: 'System Integrators & Value-Added Resellers',
    audience: 'Enterprise IT, campus, and industrial integration partners',
    benefits: [
      'Full Make in India – Class 1 OEM positioning for regulated and public tenders',
      'Direct pre-sales architecture support from Bengaluru engineering teams',
      'Structured technical enablement across perimeter security and switching topology design',
    ],
  },
  {
    title: 'Public Sector & GeM Alignment',
    audience: 'Government directorates, utilities & state IT corporations',
    benefits: [
      'Aligned with domestic public procurement criteria and Government e-Marketplace (GeM) channels',
      'Model-specific compliance dossiers furnished upon formal tender enquiry',
      'Domestic software ownership across routing, firewalling, and telemetry reporting',
    ],
  },
];
