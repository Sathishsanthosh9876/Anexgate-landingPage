export interface NavLinkItem {
  label: string;
  href: string;
  description?: string;
}

export interface NavMenuGroup {
  label: string;
  href: string;
  items?: NavLinkItem[];
}

export const MAIN_NAVIGATION: NavMenuGroup[] = [
  { label: 'Home', href: '/' },
  {
    label: 'Products',
    href: '/products',
    items: [
      {
        label: 'Unified Security Gateway (USG)',
        href: '/products/usg',
        description: 'AG25–AG5000 next-generation UTM firewall with IDS/IPS, web filter & VPN.',
      },
      {
        label: 'ACE SD-WAN Router',
        href: '/products/ace-sdwan',
        description: 'Classic & Advanced multi-WAN failover, LTE cellular backup & dynamic routing.',
      },
      {
        label: 'VPN Concentrators',
        href: '/products/vpn-concentrators',
        description: 'VPN 10–VPN 500 scalable IPsec & SSL VPN hubs for remote teams and branches.',
      },
      {
        label: 'AnexConnect NMS',
        href: '/products/anexconnect',
        description: 'Cloud-based network management console for distributed ACE router fleets.',
      },
      {
        label: 'AnexHub (Zero-Touch)',
        href: '/products/anexhub',
        description: 'Automated Zero-Touch Deployment utility for rapid branch provisioning.',
      },
      {
        label: 'AnexShield & AnexSPOT',
        href: '/products/anexshield',
        description: 'Cloud web filtering module (AnexShield) and captive portal AAA (AnexSPOT).',
      },
    ],
  },
  {
    label: 'Solutions',
    href: '/solutions',
    items: [
      {
        label: 'Secure Branch Connectivity',
        href: '/solutions/secure-branch-connectivity',
        description: 'Encrypted multi-WAN branch routing with integrated firewall inspection.',
      },
      {
        label: 'SD-WAN',
        href: '/solutions/sd-wan',
        description: 'Bandwidth bonding, cellular failover, and dynamic application path selection.',
      },
      {
        label: 'Unified Threat Management',
        href: '/solutions/unified-threat-management',
        description: 'Consolidated firewall, IPS, anti-malware, web control & audit logging.',
      },
      {
        label: 'SASE & Remote Access',
        href: '/solutions/sase',
        description: 'Converged edge routing with AnexShield web protection & cross-platform VPN.',
      },
      {
        label: 'IoT / OT / SCADA Security',
        href: '/solutions/iot-ot-scada-security',
        description: 'Plant-floor network isolation and unidirectional data transfer defense.',
      },
      {
        label: 'Hospitality Guest Wi-Fi',
        href: '/solutions/hospitality-guest-wifi',
        description: 'Isolated AnexSPOT captive portal AAA for hotels, campuses, and clinics.',
      },
    ],
  },
  {
    label: 'Industries',
    href: '/industries',
    items: [
      {
        label: 'Banking & Finance',
        href: '/industries/banking-finance',
        description: 'Resilient multi-WAN ATMs & encrypted branch banking connectivity.',
      },
      {
        label: 'Manufacturing & OT',
        href: '/industries/manufacturing',
        description: 'OT/SCADA segmentation separating shop-floor machinery from IT threats.',
      },
      {
        label: 'Government & Public Sector',
        href: '/industries/government',
        description: 'Make in India Class-1 OEM appliances for sovereign public networks.',
      },
      {
        label: 'Healthcare & Education',
        href: '/industries/healthcare',
        description: 'Protected medical systems, EHR continuity & filtered campus access.',
      },
      {
        label: 'Retail & Logistics',
        href: '/industries/logistics',
        description: 'Zero-touch store/hub onboarding with dual-SIM LTE continuity.',
      },
      {
        label: 'Hospitality & Enterprise',
        href: '/industries/enterprise',
        description: 'Head-to-branch VPN orchestration and isolated guest wireless networks.',
      },
    ],
  },
  {
    label: 'Learning Lab',
    href: '/learning-lab',
    items: [
      {
        label: 'Interactive Learning Lab',
        href: '/learning-lab',
        description: '12 networking domains, Device & PCB Explorer, exercises & structured paths.',
      },
      {
        label: 'Network Topology Simulator',
        href: '/learning-lab#simulator',
        description: 'Drag, link, assign IPs & trace live packet flow diagnostics in browser.',
      },
      {
        label: 'AnexDRAW Studio',
        href: '/draw-map',
        description: 'Full dark-mode network diagramming workspace for clean architecture maps.',
      },
      {
        label: 'Quick Sketch Pad',
        href: '/sketch',
        description: 'Lightweight canvas for rapid freehand network ideation.',
      },
    ],
  },
  { label: 'Resources', href: '/resources' },
  {
    label: 'About AnexGATE',
    href: '/about',
    items: [
      {
        label: 'Company & Heritage',
        href: '/about',
        description: 'Founded in 2004 by Rahul Gupta under SSSPL in Bengaluru, India.',
      },
      {
        label: 'Group Ecosystem & Partners',
        href: '/ecosystem',
        description: 'AnexGATE, SSSPL, AnexSECURE, AnexTECH, AnexVM & OEM partner programs.',
      },
    ],
  },
  { label: 'Work With Us', href: '/work-with-us' },
];
