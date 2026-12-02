export interface ProductItem {
  slug: string;
  name: string;
  shortName: string;
  category: string;
  family: 'Firewalls & Gateways' | 'SD-WAN & VPN' | 'Cloud & Access' | 'Industrial OT';
  numberTag: string;
  accent: 'blue' | 'purple' | 'red' | 'green';
  tagline: string;
  description: string;
  models: string[];
  capabilities: string[];
  architectureLayers: string[];
  useCases: string[];
  relatedSolutions: string[];
  specsNote: string;
}

export const PRODUCTS: ProductItem[] = [
  {
    slug: 'usg',
    name: 'Unified Security Gateway (USG / AG Series)',
    shortName: 'Firewall USG',
    category: 'Next-Gen UTM & Enterprise Firewall',
    family: 'Firewalls & Gateways',
    numberTag: '01 / PERIMETER & UTM',
    accent: 'red',
    tagline: 'All-in-one indigenous next-generation firewall unifying routing, IPS, content filtering, and gateway security.',
    description:
      'Engineered in India under SSSPL, the AnexGATE Unified Security Gateway (USG / AG Series) consolidates stateful firewalling, intrusion detection and prevention (IDS/IPS), gateway antivirus/anti-spam, application control, web filtering, proxy web caching, and hybrid IPsec/SSL VPN into dedicated appliance form factors.',
    models: [
      'AG25 / AG25 Plus',
      'AG50 / AG50 Plus',
      'AG100 / AG100 Plus',
      'AG200 / AG200 Plus / AG200 Plus Pro',
      'AG500 Series',
      'AG750 Series',
      'AG1000 / AG1000 Plus',
      'AG2000',
      'AG5000 / AG5000 Plus',
    ],
    capabilities: [
      'Stateful packet inspection and deep application control',
      'Intrusion Detection & Prevention (IDS/IPS) with gateway anti-malware and anti-spam',
      'Web content filtering and integrated proxy web caching',
      'Multi-WAN link aggregation, load balancing, and automatic gateway failover',
      'Hybrid site-to-site IPsec and remote-access SSL VPN connectivity',
      'Comprehensive on-appliance traffic logging and regulatory audit reports',
    ],
    architectureLayers: [
      'Multi-WAN Edge: Fiber, broadband, leased lines & LTE cellular failover',
      'Inspection Plane: Firewall + IDS/IPS + Web & Malware Filtering',
      'Tunnel Fabric: Encrypted IPsec/SSL tunnels to branch sites & remote users',
    ],
    useCases: [
      'Enterprise headquarters and campus network perimeters',
      'Distributed bank branches and regulated financial offices',
      'Educational campuses requiring web filtering and bandwidth control',
      'Government & public-sector deployments aligned with Make in India Class-1 sourcing',
    ],
    relatedSolutions: ['unified-threat-management', 'secure-branch-connectivity', 'data-loss-prevention'],
    specsNote:
      'Exact per-model firewall throughput, concurrent sessions, and physical RJ45/SFP interface matrices are published in official model datasheets (request specific AG-series PDFs via our engineering desk). Compliance notations cited across AnexGATE appliance documentation include CE Emission, FCC Class B, RoHS, and UL/cUL.',
  },
  {
    slug: 'ace-sdwan',
    name: 'ACE SD-WAN Router Series',
    shortName: 'ACE SD-WAN',
    category: 'Multi-WAN Edge & Branch Connectivity',
    family: 'SD-WAN & VPN',
    numberTag: '02 / SD-WAN EDGE',
    accent: 'blue',
    tagline: 'Intelligent multi-WAN routing with cellular failover and dynamic path selection for uninterrupted branch operations.',
    description:
      'The AnexGATE ACE SD-WAN Router family (including Classic, Pro, Advanced, and AWP wireless router variants) ensures continuous uptime across dispersed branches by bonding broadband, leased lines, USB tethering, and single/dual 4G LTE SIM connections under centralized fleet visibility.',
    models: [
      'ACE Classic / Classic Plus (Standard & Gigabit)',
      'ACE Classic Pro (Standard & Gigabit)',
      'ACE Advanced',
      'ACE Advanced Pro / Pro Gigabit',
      'AWP Series Variants',
    ],
    capabilities: [
      'Multi-WAN bandwidth aggregation across fiber, broadband, MPLS, and cellular',
      'Automated ISP link failover including dual/multi 4G LTE SIM backup & USB tethering',
      'Dynamic application-aware path selection and traffic prioritization',
      'Encrypted IPsec and SSL VPN overlay routing across branch sites',
      'Remote cloud-assisted monitoring and configuration when paired with AnexConnect & AnexHub',
    ],
    architectureLayers: [
      'WAN Underlay: Dual/multi broadband + MPLS + 4G/5G SIM failover',
      'SD-WAN Control: Link health monitoring & automatic traffic rerouting',
      'Management Overlay: Zero-Touch Deployment via AnexHub + telemetry in AnexConnect',
    ],
    useCases: [
      'Multi-branch banking ATMs, clinics, and retail storefronts',
      'Replacing or augmenting costly single-carrier leased circuits',
      'Distributed infrastructure and highway/regional monitoring sites',
    ],
    relatedSolutions: ['sd-wan', 'secure-branch-connectivity', 'zero-touch-deployment'],
    specsNote:
      'Interface counts, Gigabit port options, and LTE modem specifications vary between Classic, Pro, and Advanced variants. Refer to official ACE datasheets on anexgate.com or request confirmation from our sales engineers.',
  },
  {
    slug: 'vpn-concentrators',
    name: 'AnexGATE VPN Concentrators',
    shortName: 'VPN Concentrators',
    category: 'Scalable Hub-and-Spoke Encryption',
    family: 'SD-WAN & VPN',
    numberTag: '03 / REMOTE & VPN HUB',
    accent: 'purple',
    tagline: 'Dedicated hardware and software concentration for encrypted site-to-site meshes and remote workforce access.',
    description:
      'Designed as central cryptographic hubs for multi-branch enterprises and remote teams, AnexGATE VPN Concentrators terminate high volumes of simultaneous IPsec, SSL VPN, and PPTP tunnels with multi-factor authentication and centralized policy control.',
    models: ['VPN 10', 'VPN 25', 'VPN 50', 'VPN 100', 'VPN 200', 'VPN 400', 'VPN 500'],
    capabilities: [
      'High-density site-to-site IPsec and client-to-site SSL VPN termination',
      'Native cross-platform VPN client support across Windows, macOS, Android, and iOS',
      'Multi-Factor Authentication (MFA) and directory integration',
      'Granular split-tunneling, full-tunneling, and role-based subnet access',
      'Seamless interoperability with headquarters USG appliances and remote ACE branch routers',
    ],
    architectureLayers: [
      'Remote Endpoints: Laptops & mobile clients running native AnexGATE VPN utilities',
      'Encrypted Tunnel: IPSec / SSL TLS encrypted transport over public broadband',
      'Head-End Concentrator: Policy enforcement & isolated ERP/CRM resource routing',
    ],
    useCases: [
      'Hub-and-spoke branch aggregation into central headquarters data centers',
      'Secure remote work connectivity for distributed employees and field engineers',
      'Controlled third-party contractor and vendor remote maintenance sessions',
    ],
    relatedSolutions: ['vpn-connectivity', 'secure-remote-access', 'sase'],
    specsNote:
      'Capacity scales across models from VPN 10 through VPN 500. Tunnel concurrency limits and hardware sizing should be confirmed against current official datasheets.',
  },
  {
    slug: 'anexconnect',
    name: 'AnexConnect NMS',
    shortName: 'AnexConnect',
    category: 'Cloud-Based Network Management System',
    family: 'Cloud & Access',
    numberTag: '04 / CLOUD NMS',
    accent: 'blue',
    tagline: 'Centralised single-screen visibility, monitoring, and fleet configuration for distributed ACE routers and gateways.',
    description:
      'AnexConnect empowers network administrators, MSPs, and CTOs to observe fleet-wide WAN link status, manage firmware and policies, and monitor distributed AnexGATE appliances from a single centralized interface.',
    models: ['Cloud Management Platform', 'Multi-Site Fleet Controller (Requires deployment sizing)'],
    capabilities: [
      'Single-screen operational status across geographically distributed branch sites',
      'Centralized configuration management and policy synchronization for ACE routers',
      'Real-time WAN interface status, uplink health, and failover event visibility',
      'Diagnostic utility integration alongside downloadable diagnostic tools such as AnexDebug',
    ],
    architectureLayers: [
      'Fleet Edge: Distributed ACE routers and branch USG gateways',
      'Telemetry Stream: Encrypted link-state and diagnostic synchronization',
      'Operations Console: Central IT / MSP view for multi-location administration',
    ],
    useCases: [
      'Distributed retail, clinic, and branch enterprises without local IT staff',
      'Managed Service Providers (MSPs) administering multi-customer deployments',
      'Rapid troubleshooting of remote branch ISP brownouts or routing anomalies',
    ],
    relatedSolutions: ['centralised-network-management', 'network-monitoring', 'sd-wan'],
    specsNote:
      'Supports centralized management of deployed ACE SD-WAN fleets; exact tenancy tiers and hosting options [Requires Company Confirmation].',
  },
  {
    slug: 'anexhub',
    name: 'AnexHub (Zero-Touch Deployment)',
    shortName: 'AnexHub',
    category: 'Automated Provisioning & Orchestration',
    family: 'Cloud & Access',
    numberTag: '05 / ZERO-TOUCH ZTD',
    accent: 'green',
    tagline: 'Automated plug-and-play provisioning for rapid, error-free branch network rollouts.',
    description:
      'AnexHub eliminates costly on-site staging visits by automating device onboarding. Newly shipped branch appliances fetch validated configuration templates and security policies automatically once powered and connected.',
    models: ['AnexHub ZTD Provisioning Engine'],
    capabilities: [
      'Automated Zero-Touch Deployment (ZTD) for remote branch hardware',
      'Pre-staged template assignment ensuring uniform firewall and VPN baseline policies',
      'Reduced branch deployment lead times across multi-city or rural rollouts',
      'Minimized configuration drift caused by manual command-line setups',
    ],
    architectureLayers: [
      'Staging Portal: Pre-defined WAN, VLAN, and VPN profile assignment',
      'Branch Unbox: Technician connects power and ISP uplink on-site',
      'Auto-Onboarding: Device authenticates to AnexHub and applies policies automatically',
    ],
    useCases: [
      'Large-scale multi-branch banking, retail, and logistics expansions',
      'Standardizing baseline cybersecurity configurations across hundreds of edge sites',
    ],
    relatedSolutions: ['zero-touch-deployment', 'centralised-network-management', 'sd-wan'],
    specsNote:
      'Supported firmware versions and compatible USG / ACE hardware revisions are documented on docs.anexgate.com.',
  },
  {
    slug: 'anexshield',
    name: 'AnexShield',
    shortName: 'AnexShield',
    category: 'Cloud Web Filtering & Security Module',
    family: 'Cloud & Access',
    numberTag: '06 / WEB SECURITY',
    accent: 'purple',
    tagline: 'Integrated cloud-assisted web filtering and threat protection across organizational endpoints and networks.',
    description:
      'AnexShield adds cloud-backed web security enforcement across AnexGATE environments, blocking malicious destinations, enforcing acceptable-use policies, and complementing on-appliance inspection for distributed offices.',
    models: ['AnexShield Cloud Filtering Module'],
    capabilities: [
      'Cloud-based domain and web category filtering across distributed sites',
      'Protection against phishing domains, malicious URLs, and risky web categories',
      'Consistent web policy enforcement seamlessly paired with USG & ACE gateways',
    ],
    architectureLayers: [
      'Traffic Layer: User & branch HTTP/DNS web requests',
      'Cloud Policy Intelligence: Threat classification & category matching',
      'Enforcement: Policy allow, warning, or block actions with audit logs',
    ],
    useCases: [
      'Schools, colleges, and student campuses requiring safe browsing governance',
      'Distributed corporate branches enforcing uniform web acceptable-use controls',
    ],
    relatedSolutions: ['sase', 'unified-threat-management', 'data-loss-prevention'],
    specsNote:
      'Licensing bundles and standalone endpoint compatibility options [Requires Company Confirmation].',
  },
  {
    slug: 'anexspot',
    name: 'AnexSPOT (Hotspot & Captive Portal AAA)',
    shortName: 'AnexSPOT',
    category: 'Guest Wi-Fi Management & Captive Portal',
    family: 'Cloud & Access',
    numberTag: '07 / GUEST WI-FI AAA',
    accent: 'green',
    tagline: 'Built-in hotspot management and Captive Portal AAA for isolated, compliant guest and BYOD wireless access.',
    description:
      'AnexSPOT delivers turnkey hotspot onboarding with Authentication, Authorization, and Accounting (AAA). It isolates visitor Wi-Fi traffic cleanly from sensitive internal networks while giving IT administrators granular bandwidth quotas and regulatory session logs.',
    models: ['Integrated Captive Portal & Hotspot AAA Controller'],
    capabilities: [
      'Full Authentication, Authorization, and Accounting (AAA) session governance',
      'Branded customizable captive portals with voucher, OTP, or portal login flows',
      'Strict VLAN/subnet isolation keeping guest devices separate from POS and ERP servers',
      'Per-user bandwidth throttling, session duration limits, and Captive Portal Detection utility support',
    ],
    architectureLayers: [
      'Guest Zone: Visitors & BYOD devices connecting to public SSID',
      'Captive Portal Gate: AAA authentication & acceptable-use acceptance',
      'Core Isolation: Separate routing keeping financial, PMS, and medical LANs unreachable',
    ],
    useCases: [
      'Hotels, resorts, cafes, and conference centers',
      'Hospitals and clinics offering visitor waiting-area connectivity',
      'Universities and public municipal Wi-Fi zones',
    ],
    relatedSolutions: ['hospitality-guest-wifi', 'unified-threat-management', 'network-monitoring'],
    specsNote:
      'Available integrated within AnexGATE gateway architectures; concurrent guest voucher scaling details [Requires Company Confirmation].',
  },
  {
    slug: 'ot-security',
    name: 'Industrial OT / SCADA Security & Unidirectional Defense',
    shortName: 'OT / SCADA Defense',
    category: 'Industrial Control & Critical Infrastructure',
    family: 'Industrial OT',
    numberTag: '08 / OT & CRITICAL INFRA',
    accent: 'red',
    tagline: 'Protect industrial control networks and SCADA assets with zone segmentation and hardware-enforced isolation concepts.',
    description:
      'Addressing the specialized security demands of manufacturing floors, utilities, and critical infrastructure, AnexGATE provides segregated OT/IT perimeter defense and unidirectional data-flow protection concepts—helping isolate programmable controllers from corporate IT threats.',
    models: [
      'Industrial OT Perimeter Gateways',
      'Hardware Unidirectional Data-Flow / Data Diode Concepts [Exact SKU Requires Company Confirmation]',
    ],
    capabilities: [
      'Strict OT vs IT network zoning separating SCADA/PLC subnets from corporate endpoints',
      'Hardware-enforced one-way optical data transmission concepts for unidirectional telemetry export',
      'Controlled remote vendor maintenance workflows over authenticated VPN tunnels',
      'Continuous anomaly and traffic auditing without disrupting real-time plant control loops',
    ],
    architectureLayers: [
      'OT Process Network: SCADA hosts, PLCs & field instrumentation',
      'Isolation Boundary: Unidirectional diode / segmented industrial gateway inspection',
      'Corporate IT Zone: ERP telemetry ingestion without inbound attack surface',
    ],
    useCases: [
      'Automotive and discrete manufacturing assembly lines',
      'Power, water, and critical public utilities',
      'Automated warehousing & industrial logistics facilities',
    ],
    relatedSolutions: ['iot-ot-scada-security', 'unified-threat-management', 'network-monitoring'],
    specsNote:
      'Specific industrial enclosure temperature ratings and exact hardware diode part numbers [Requires Company Confirmation via AnexGATE Engineering].',
  },
];
