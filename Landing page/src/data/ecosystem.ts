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
  parentCompany: 'Smile Security and Surveillance Pvt. Ltd. (SSSPL)',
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
    legalEntity: 'Networking & Cybersecurity Flagship (SSSPL)',
    relationship: 'Primary Brand',
    domain: 'anexgate.com',
    internalHref: '/about',
    focus: 'Enterprise Firewalls (USG), ACE SD-WAN, VPN & Edge Security',
    description:
      'Primary networking and cybersecurity brand under SSSPL engineering Unified Security Gateways (AG25–AG5000), ACE SD-WAN routers, VPN Concentrators, AnexConnect NMS, AnexHub ZTD, AnexShield, AnexSPOT, and OT/SCADA defense.',
    contactEmail: 'sales@anexgate.com',
    accent: 'blue',
  },
  {
    id: 'ssspl',
    name: 'SSSPL (SSSL)',
    legalEntity: 'Smile Security & Surveillance Private Limited',
    relationship: 'Parent & Integration Entity',
    domain: 'sssl.co.in',
    internalHref: '/ecosystem#ssspl',
    focus: 'Enterprise IT Infrastructure, Storage (NAS/SAN/DAS) & System Integration',
    description:
      'Bengaluru-headquartered parent entity governing mission-critical IT infrastructure consulting, NAS/SAN/DAS enterprise storage architecture, and integrated group deployments alongside AnexGATE.',
    contactEmail: 'info@sssl.co.in',
    accent: 'purple',
  },
  {
    id: 'anexsecure',
    name: 'AnexSECURE',
    legalEntity: 'Anexsecure Security Solutions Pvt. Ltd.',
    relationship: 'Group Division',
    domain: 'anexsecure.com',
    internalHref: '/ecosystem#anexsecure',
    focus: 'Electronic Surveillance, Intrusion Alarms & Physical Access Control',
    description:
      'Physical and electronic security division complementing AnexGATE cyber defense with IP CCTV surveillance, intrusion detection, access control systems, commissioning, and pan-India AMC execution.',
    contactEmail: 'info@anexsecure.com',
    accent: 'red',
  },
  {
    id: 'anextech',
    name: 'AnexTECH',
    legalEntity: 'Anextech Electronics Manufacturing Private Limited',
    relationship: 'Group Division',
    domain: 'anextech.co.in',
    internalHref: '/ecosystem#anextech',
    focus: 'Custom Electronics Engineering & Specialized Hardware Manufacturing',
    description:
      'Electronics engineering and manufacturing arm building specialized commercial hardware devices integrated within the wider SSSPL and AnexGATE technology group.',
    contactEmail: 'info@anextech.co.in',
    accent: 'purple',
  },
  {
    id: 'anexvm',
    name: 'AnexVM',
    legalEntity: 'Automated Volumetric Measurement Systems (Backed by SSSPL)',
    relationship: 'Group Division',
    domain: 'anexvm.co.in',
    internalHref: '/ecosystem#anexvm',
    focus: 'Volumetric Weight Measurement Machines for Logistics & Warehousing',
    description:
      'Industrial dimensioning hardware pairing ultrasonic sensors and barcode scanning with cloud parcel analytics across fulfillment centers—operating across networks secured by AnexGATE SD-WAN.',
    contactEmail: 'info@sssl.co.in',
    accent: 'green',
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
