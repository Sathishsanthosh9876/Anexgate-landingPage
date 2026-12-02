# AnexGATE Design System (`DESIGN_SYSTEM.md`)

> Aesthetic Direction: **Enterprise Command Center & Security Operations Glass**  
> Built around AnexGATE's five core brand colors — **Black, Blue, Purple, Red, Green** — applied with hierarchy and restraint so the UI feels authoritative, modern, and technical rather than crowded or overly decorative.

---

## 1. Colour Architecture

### Background & Surface Tokens (Black / Deep Navy)
| Token | Hex / Value | Usage |
|---|---|---|
| `--bg-void` | `#05070B` | Primary canvas background (deep obsidian black) |
| `--bg-navy-elevated` | `#080D17` | Alternating section surfaces & structural contrast |
| `--surface-glass` | `rgba(11, 17, 30, 0.78)` | Elevated panels with `backdrop-filter: blur(20px)` |
| `--surface-solid` | `#0C1322` | Mega-menus, modals, simulator inspector panels |
| `--border-subtle` | `rgba(255, 255, 255, 0.09)` | Default container hairlines |
| `--border-active` | `rgba(10, 156, 255, 0.45)` | Active/focused interactive surfaces |

### Primary, Secondary & Accent Roles
| Role | Colour | Hex | Semantic Meaning |
|---|---|---|---|
| **Primary (Electric Blue)** | Blue / Cyan Edge | `#0A9CFF` / `#38BDF8` | Primary interactive CTAs, core network conduits, active links, telemetry |
| **Secondary (Deep Indigo / Purple)** | Purple | `#8B5CF6` / `#6D28D9` | Orchestration, cloud intelligence, Learning Lab modules, subtle depth gradients |
| **Security Alert Accent (Red)** | Crimson Red | `#E11D48` / `#EF4444` | Firewall inspection, blocked intrusion alerts, critical security emphasis |
| **Network Status Indicator (Green)** | Emerald Green | `#10B981` | Live link online badges, permitted traffic, verified checks, uptime telemetry |

### Text Tokens (WCAG 2.2 AA Contrast Verified on `#05070B` / `#090D16`)
- **Primary Heading / Ink:** `#F8FAFC` (Contrast > 17:1)
- **Body Text:** `#CBD5E1` (Contrast > 11:1)
- **Muted / Metadata:** `#94A3B8` (Contrast > 6:1 — minimum floor for readable copy; avoid `slate-500` or dark muted labels on critical UI text)

### Gradient Rules (Intelligent Restraint)
- **Hero Atmospheric Mesh:** Soft radial blooms behind primary visual anchors only (`rgba(10, 156, 255, 0.14)`, `rgba(139, 92, 246, 0.10)`, `rgba(225, 29, 72, 0.08)`).
- **Animated Border Accents:** Thin `1px` specular highlights on hovered/featured architectural containers — never heavy neon box-shadows around every card.
- **Glass Surfaces:** Top-edge subtle inner specular highlight (`inset 0 1px 0 rgba(255,255,255,0.12)`).

---

## 2. Typography & Scale

- **Primary UI Font:** `'Inter', system-ui, -apple-system, sans-serif` (clean optical alignment, tabular metrics).
- **Technical / Protocol Monospace:** `'JetBrains Mono', 'DM Mono', ui-monospace, monospace` (for IPv4/CIDR, interface labels, throughput/zone tags, log streams).
- **Type Scale:**
  - Hero `h1`: `clamp(2.35rem, 4.5vw, 4.25rem)`, `font-weight: 800`, `tracking-tight`, `leading-[1.06]`
  - Section `h2`: `clamp(1.75rem, 3vw, 2.75rem)`, `font-weight: 700`
  - Subsection `h3`: `1.125rem–1.375rem`, `font-weight: 700`
  - Body Copy: `0.9375rem–1rem` (`15px–16px`), `leading-relaxed` (`1.65`)
  - Kicker Eyebrows: `0.75rem` uppercase mono with `tracking-[0.14em]`

---

## 3. Layout & Spacing System

- **Max Container Width:** `1280px` (`max-w-7xl`), with `px-4 sm:px-6 lg:px-10`.
- **Responsive Breakpoints Verified:** Full support from `360px` small mobile through `768px/1024px` tablets and `1280px–1920px+` widescreen desktops (`overflow-x-clip`, zero horizontal scrollbars).
- **Compositional Variety:** Alternate between asymmetric 2-column command layouts, horizontal scrollable hardware shelves, interactive selector split-panes, and full-width architecture visualizers — avoiding repetitive identical 3-column icon grids.

---

## 4. Motion Principles

1. **Purpose-Driven:** Animations depict packet transmission, failover path switching, firewall inspection, or smooth hierarchy reveal.
2. **Reduced Motion Compliance:** `@media (prefers-reduced-motion: reduce)` immediately disables GSAP scroll choreography loops, Lenis smoothing, and auto-rotating 3D motion, preserving full instant readability.
3. **Mobile Performance:** Heavy WebGL canvases defer to lightweight interactive SVG/canvas network topologies on low-width/reduced-motion viewports so Core Web Vitals (LCP, INP, CLS) remain fast.
