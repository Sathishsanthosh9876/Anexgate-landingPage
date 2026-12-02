# Animation, 3D & UI Library License Audit (`ANIMATION_AND_UI_LICENSES.md`)

> Verified prior to package adoption or component usage for commercial AnexGATE corporate deployment. Zero unverified paid templates or restricted components are included in production builds.

---

## 1. Library License Classification Matrix

| Library / Tool | Category | License Type | Commercial Usage | Attribution Required? | Paid-Only / Restrictions | Status in AnexGATE Project | Classification |
|---|---|---|---|---|---|---|---|
| **Next.js (`13.5.6`), React (`18.2`), TypeScript (`5.2`)** | Core Framework | MIT License | Yes, unrestricted | Copyright notice in bundle/source | No | **Installed & Active** | Free & Commercially Usable |
| **Tailwind CSS (`3.4.1`)** | Styling Engine | MIT License | Yes, unrestricted | Standard OSS notice | No | **Installed & Active** | Free & Commercially Usable |
| **Lucide React (`0.331.0`)** | Icon System | ISC License (MIT-equivalent) | Yes, unrestricted | Keep copyright notice in source | No | **Installed & Active** | Free & Commercially Usable |
| **Three.js (`0.187.0`)** | 3D WebGL Engine | MIT License | Yes, unrestricted | Standard OSS notice | No | **Installed & Active** (Lazy-loaded Hero + Device 3D) | Free & Commercially Usable |
| **@react-three/fiber (`8.18.0`)** | React 3D Renderer | MIT License | Yes, unrestricted | Standard OSS notice | No | **Installed & Active** | Free & Commercially Usable |
| **@react-three/drei (`9.122.0`)** | R3F Helpers | MIT License | Yes, unrestricted | Standard OSS notice | No | **Installed & Active** | Free & Commercially Usable |
| **Lenis (`1.3.29`)** | Smooth Scrolling | MIT License | Yes, unrestricted | Standard OSS notice | No | **Installed & Active** (`prefers-reduced-motion` aware) | Free & Commercially Usable |
| **Anime.js** | JS Animation | MIT License | Yes, unrestricted | Standard OSS notice | No | Evaluated (Not needed; GSAP + CSS cover timelines) | Free & Commercially Usable |
| **Motion (Framer Motion core)** | React Transitions | MIT License | Yes, unrestricted (`Motion+` paid templates excluded) | Standard OSS notice | `Motion+` paid templates excluded | Evaluated (Available if needed; CSS + GSAP chosen to minimize bundle) | Free & Commercially Usable |
| **Theatre.js** | Timeline / 3D Choreo | Apache-2.0 (`@theatre/core`) / AGPL-3.0 (`@theatre/studio`) | Core allowed commercially; Studio stripped in dev | Apache-2.0 notice | Must never bundle `@theatre/studio` in prod | Evaluated (Not installed; R3F + GSAP suffices) | Free & Commercially Usable (Core) |
| **UIverse** | CSS Components | MIT License | Yes, unrestricted | Keep license notice if copied | Individual snippet attribution check | Inspiration only; custom CSS tokens authored in-house | Free & Commercially Usable |
| **Vengeance UI** | React UI Registry | MIT License | Yes, unrestricted | Keep license notice if copied | No | Evaluated (Not installed) | Free & Commercially Usable |
| **GSAP + ScrollTrigger (`3.15.1`)** | Scroll & Timeline Engine | Proprietary **Webflow "No Charge" License** | **Yes** — free for standard commercial sites & web apps (includes ScrollTrigger & former Club plugins) | No public credit needed | **Cannot** build a competing visual no-code animation software/builder | **Installed & Active** (Used for scroll reveals & timeline choreography) | Free with Restrictions (Non-OSI No-Charge License) |
| **React Bits** | UI Component Registry | MIT + Commons Clause (Free tier) / Paid Pro | Allowed on websites; **cannot redistribute as a UI kit** | Yes per MIT notice | Pro blocks paid; avoid Pro tier | Not installed | Free with Attribution / Restrictions |
| **Animate UI** | Animated React Components | MIT + Commons Clause | Allowed on websites; **cannot resell component library** | Standard OSS notice | Commons Clause resale ban | Not installed | Free with Attribution / Restrictions |
| **Magic UI** | UI Components | MIT (Open-source components) / Paid Pro templates | Open-source components allowed; Pro requires license | Standard OSS notice | Magic UI Pro is paid | Not installed | Freemium |
| **Aceternity UI** | UI Components | Dual (Free snippets + Paid Pro) | Free tier allowed; Pro requires paid license | Follow repo notice | Paid Pro blocks excluded | Not installed | Freemium |
| **Skiper UI** | UI Snippets | Dual (Free requires attribution + Paid Pro) | Free tier requires public credit; Pro is paid | Mandatory on free tier | Attribution requirement on free tier | Not installed | Freemium / Attribution |
| **Spline** | Hosted 3D Tool | Proprietary Freemium | Free tier limits commercial rights / watermarks | Branding / watermark on free tier | Pro plan required for unwatermarked commercial export | Rejected in favor of 100% MIT Three.js + R3F | Freemium |
| **GetLayers (GetLayers AI)** | AI Web Templates / 3D | Paid Commercial License | Requires paid tier for full templates & 3D scenes | No on paid plans | Paid product | Rejected | Paid |
| **Animaster Lib** | Pro Animated Components | Paid Subscription / Lifetime Pack | Requires paid purchase | No on paid plans | Paid product | Rejected | Paid |
| **Capsule Motion / UI Lora / Webora Studio** | Niche UI / Motion Kits | Public registry license terms not broadly verified | Unclear without direct repo/vendor agreement | Unverified | Unverified | **Do not use** | Unverified |

---

## 2. Production Stack Decision (Minimal, Zero-Bloat, Commercially Safe)

1. **GSAP + ScrollTrigger (`3.15.1`)** — No-charge commercial license; already installed. Used selectively for entrance reveals and scroll-linked technical diagrams, respecting `prefers-reduced-motion`.
2. **Three.js (`0.187.0`) + `@react-three/fiber` (`8.18.0`) + `@react-three/drei` (`9.122.0`)** — 100% MIT; already installed. Lazy-loaded (`dynamic(..., { ssr: false })`) for the Hero interactive 3D global security fabric and the Learning Lab interactive 3D device/PCB preview, with mobile/reduced-motion fallbacks.
3. **Lenis (`1.3.29`)** — 100% MIT; already installed. Smooth wheel inertia that stays compatible with anchor links and disables cleanly under `prefers-reduced-motion: reduce`.
4. **Tailwind CSS (`3.4.1`) + Lucide React (`0.331.0`)** — 100% MIT / ISC; custom AnexGATE Liquid Command Design System built in-house with zero third-party Pro template lock-in.
