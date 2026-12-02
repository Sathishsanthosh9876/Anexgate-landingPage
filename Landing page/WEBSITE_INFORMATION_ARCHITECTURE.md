# Website Information Architecture (`WEBSITE_INFORMATION_ARCHITECTURE.md`)

---

## 1. Primary Sticky Navigation

| Top-Level Item | Route | Dropdown / Mega-Menu Structure |
|---|---|---|
| **Home** | `/` | Direct link |
| **Products** | `/products` | Categorised mega-menu: **Firewalls & Edge** (Unified Security Gateway, ACE SD-WAN Router, VPN Concentrators), **Cloud & Access** (AnexConnect, AnexHub, AnexShield, AnexSPOT), **Industrial** (OT / SCADA Security) |
| **Solutions** | `/solutions` | 13 verified solutions grouped by: **WAN & Connectivity** (Secure Branch Connectivity, SD-WAN, Zero-Touch Deployment, Centralised Network Management), **Cyber Defense** (Unified Threat Management, SASE, Data Loss Prevention, Malware Analysis, Network Monitoring), **Access & OT** (Secure Remote Access, VPN Connectivity, IoT/OT/SCADA Security, Hospitality Guest Wi-Fi) |
| **Industries** | `/industries` | 9 verticals: Banking & Finance, Education, Healthcare, Hospitality, Retail, Manufacturing, Government, Logistics, Enterprise & Corporate |
| **Learning Lab** | `/learning-lab` | Interactive Platform: Device & PCB Hardware Explorer, Network Simulator, Practical Exercises, Structured Learning Paths, plus **AnexDRAW Studio (`/draw-map`)** & **Sketch (`/sketch`)** |
| **Resources** | `/resources` | Datasheets portal overview, Solution briefs, Deployment architecture guides, Official `docs.anexgate.com` documentation links |
| **About AnexGATE** | `/about` | Brand Heritage (est. 2004), Vision & Leadership (**Rahul Gupta**), Quality & Compliance, **Group Companies Ecosystem** (`SSSPL`, `AnexSECURE`, `AnexTECH`, `AnexVM`), Channel & OEM Program |
| **Work With Us** | `/work-with-us` | Interactive Consultation Form, Verified Offices (Bengaluru HQ & Delhi Branch), Partnership Inquiries |
| **Primary Header CTA** | `/work-with-us` | **"Talk to Our Experts"** |

---

## 2. Homepage 13-Section Journey (`/`)

1. **Sticky Header & Accessible Mega-Menu Navigation** (`Navigation.tsx`)
2. **Hero Experience:** Three.js 3D Interactive Network Infrastructure (`"Secure Every Connection. Empower Every Network."`) + GSAP staggered reveal + CTAs (`Explore Our Solutions`, `Discover AnexGATE`)
3. **Trust & Company Introduction:** Verified 2004 foundation under SSSPL, Make in India Class-1 OEM positioning, and transparent parent-brand relationship (`AnexGATE` within the SSSPL group)
4. **Core Capabilities:** Interactive multi-layer capability switcher (Network Security, Secure Connectivity, SD-WAN, VPN, Unified Threat Management, Network Management) — no generic static cards
5. **Featured Products:** Horizontal / interactive hardware & software showcase covering verified appliances & platforms (`USG`, `ACE SD-WAN`, `VPN Concentrators`, `AnexConnect`, `AnexHub`, `AnexShield`, `AnexSPOT`, `OT Security`)
6. **Solutions by Industry:** Interactive vertical selector updating displayed challenges, recommended architecture, and matching AnexGATE products live across 9 industries
7. **Network Intelligence Visualisation:** Full-width interactive topology visualizer showing Branches, HQ, Encrypted IPsec/SSL Tunnels, USG Firewalls, ACE SD-WAN Routers, Cloud Control, Traffic Telemetry, and Security Interception Events
8. **Learning Lab Introduction:** `"Understand the Network. Master the Technology."` highlighting the browser-based Device/PCB Explorer, Topology Simulator, Practical Exercises, and Learning Paths -> `Explore the Learning Lab`
9. **Why AnexGATE:** Engineering differentiators (in-house R&D, multi-WAN resilience with cellular failover, unified single-pane visibility, domestic engineering support)
10. **Group Companies Ecosystem:** Interactive ecosystem visualizer showing **AnexGATE** alongside sister brands **AnexSECURE** (`anexsecure.com`), **SSSPL** (`sssl.co.in`), **AnexTECH** (`anextech.co.in`), and **AnexVM** (`anexvm.co.in` — volumetric measurement hardware) with direct external links
11. **Resources & Technical Library Preview:** Official product portfolio documentation (`docs.anexgate.com`), datasheet request access, and verified solution briefs -> `/resources`
12. **Final Conversion CTA:** `"Let's Build a More Secure, Connected Future."` -> `Work With Our Team`
13. **Enterprise Footer:** Structured links for Products, Solutions, Industries, Learning Lab, Resources, Company Heritage, Sister Companies (`sssl.co.in`, `anexsecure.com`, `anextech.co.in`, `anexvm.co.in`), Verified Offices (Bengaluru & Delhi), Privacy Policy (`/privacy-policy`), Terms & Conditions (`/terms-and-conditions`).

---

## 3. Multi-Page Route Map (`src/app/`)

- `/` — Server-rendered shell + modular client sections + JSON-LD Organization metadata
- `/products` & `/products/[slug]` — 8 verified product pages (`usg`, `ace-sdwan`, `vpn-concentrators`, `anexconnect`, `anexhub`, `anexshield`, `anexspot`, `ot-security`)
- `/solutions` & `/solutions/[slug]` — 13 verified solution architecture pages
- `/industries` & `/industries/[slug]` — 9 industry vertical pages
- `/learning-lab` — Full interactive educational platform (12 Categories, 15-Device & Illustrative PCB 3D/Interactive Explorer, 6 Interactive Labs/Exercises, Drag/Connect Network Topology Simulator with live ping/packet diagnostics, 6 Structured Learning Paths + Quizzes with `localStorage` persistence)
- `/draw-map` & `/sketch` — Integrated AnexDRAW Studio & Sketch Pad tools
- `/resources` — Verified documentation & datasheet request directory
- `/about` — Brand story, SSSPL corporate relationship, confirmed compliance notes, partner program
- `/ecosystem` — Detailed group & partner ecosystem showcase (fact-checked)
- `/work-with-us` — Functional interactive consultation & partnership enquiry form + verified office cards
- `/privacy-policy` & `/terms-and-conditions` — Enterprise legal pages
- `/sitemap.xml` (`src/app/sitemap.ts`) & `/robots.txt`
