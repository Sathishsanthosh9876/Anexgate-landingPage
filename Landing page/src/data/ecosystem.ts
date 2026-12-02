export interface GroupCompany {
  id: string;
  name: string;
  legalEntity: string;
  relationship: 'Primary Brand' | 'Parent & Integration Entity' | 'Sister Brand';
  domain: string;
  url: string;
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
  docsUrl: 'https://docs.anexgate.com',
  websiteUrl: 'https://anexgate.com',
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
    legalEntity: 'Networking & Cybersecurity Division (SSSPL)',
    relationship: 'Primary Brand',
    domain: 'anexgate.com',
    url: 'https://anexgate.com/',
    focus: 'Enterprise Firewalls (USG), ACE SD-WAN, VPN & Edge Security',
    description:
      'Flagship Indian networking and cybersecurity product brand developing Unified Security Gateways (AG25–AG5000), ACE SD-WAN routers, VPN Concentrators, AnexConnect NMS, AnexHub ZTD, AnexShield, AnexSPOT, and OT/SCADA network defense.',
    contactEmail: 'sales@anexgate.com',
    accent: 'blue',
  },
  {
    id: 'ssspl',
    name: 'SSSPL (SSSL)',
    legalEntity: 'Smile Security & Surveillance Private Limited',
    relationship: 'Parent & Integration Entity',
    domain: 'sssl.co.in',
    url: 'https://sssl.co.in/',
    focus: 'Enterprise IT Infrastructure, Storage (NAS/SAN/DAS) & System Integration',
    description:
      'Bengaluru-headquartered system integration and technology parent company providing mission-critical IT infrastructure consulting, NAS/SAN/DAS enterprise storage deployments, structured cabling, and group engineering governance.',
    contactEmail: 'info@sssl.co.in',
    accent: 'purple',
  },
  {
    id: 'anexsecure',
    name: 'AnexSECURE',
    legalEntity: 'Anexsecure Security Solutions Pvt. Ltd.',
    relationship: 'Sister Brand',
    domain: 'anexsecure.com',
    url: 'https://anexsecure.com/',
    focus: 'Electronic Surveillance, Intrusion Alarms & Physical Access Control',
    description:
      'Dedicated physical and electronic security systems integrator delivering turnkey IP CCTV surveillance, intrusion detection, access control systems, commissioning, and pan-India AMC services.',
    contactEmail: 'info@anexsecure.com',
    accent: 'red',
  },
  {
    id: 'anextech',
    name: 'AnexTECH',
    legalEntity: 'Anextech Electronics Manufacturing Private Limited',
    relationship: 'Sister Brand',
    domain: 'anextech.co.in',
    url: 'https://anextech.co.in/',
    focus: 'Custom Electronics Engineering & Specialized Hardware Manufacturing',
    description:
      'Electronic equipment and specialized industrial hardware manufacturing division supporting custom device engineering alongside group hardware lines.',
    contactEmail: 'info@anextech.co.in',
    accent: 'purple',
  },
  {
    id: 'anexvm',
    name: 'AnexVM',
    legalEntity: 'Automated Volumetric Measurement Systems (Backed by SSSPL)',
    relationship: 'Sister Brand',
    domain: 'anexvm.co.in',
    url: 'https://anexvm.co.in/',
    focus: 'Volumetric Weight Measurement Machines for Logistics & Warehousing',
    description:
      'Specialized industrial measurement hardware combining ultrasonic sensors and barcode scanning with cloud parcel-tracking dashboards to automate dimensional weight calculation across logistics, e-commerce, and fulfillment warehouses.',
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
      'Deploy multi-WAN bonded ACE SD-WAN links and centralized management via AnexConnect',
      'Bundled failover reliability across fiber, broadband, and LTE backup lines',
      'Zero-Touch Deployment workflows (AnexHub) minimizing branch turn-up effort',
    ],
  },
  {
    title: 'System Integrators & Value-Added Resellers',
    audience: 'Enterprise IT, campus, and industrial integration partners',
    benefits: [
      'Full Make in India – Class 1 OEM eligibility for public-sector and regulated bids',
      'Pre-sales architecture assistance and direct technical support from Bengaluru engineering',
      'Structured access to partner enablement and technical configuration resources',
    ],
  },
  {
    title: 'Public Sector & GeM Procurement',
    audience: 'Government departments, utilities & state IT corporations',
    benefits: [
      'Aligned with Indian public procurement guidelines and Government e-Marketplace (GeM) channels',
      'Specific project empanelment credentials available upon request [Requires Company Confirmation per tender]',
      'Indigenous R&D control across routing, firewalling, and reporting software',
    ],
  },
];
