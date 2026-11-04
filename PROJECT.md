# Project: Kirunda & Co. Advocates — Production Quality & Polish

## Architecture
- **Framework**: React 18 + Vite + TypeScript + Tailwind CSS.
- **Visuals & 3D**: Three.js WebGL rendering of high-definition Lady Justice bust (`public/models/lady_justice.glb`), custom WebGL shaders (`AppleLiquidGlass.tsx`), and Anime.js scroll/interaction animations.
- **Routing**: `react-router-dom` v6 with 12 distinct routes and dynamic parameters (`/`, `/about-us`, `/barristers`, `/barristers/:slug`, `/specialties`, `/international`, `/clerk`, `/readership`, `/contact`, `/insights`, `/insights/:slug`, `/privacy-statement`).
- **Layout Architecture**: 
  - Sticky glass navigation bar (`Header.tsx`) anchored at top.
  - Home: 400vh multi-milestone interactive 3D hero narrative stage + editorial narrative sections.
  - Subpages: Dark header hero section (`#171717` / `#1f1f1f`) followed by light body content (`#ffffff` / `#fafafa`).
  - Footer: Deep luxury chambers footer (`Footer.tsx`).

## Feature Inventory
| # | Feature | Description | Milestone | Source |
|---|---------|-------------|-----------|--------|
| 1 | Universal Hero Boundary Contrast | Remove hardcoded `location.pathname !== '/'` early return in `Header.tsx`; dynamically track first section `rect.bottom <= 64` across all routes. | M1 | Survey (explorer 1) |
| 2 | Dual-State Glass Capsule Backing | Provide `apple-liquid-glass-dark` (`rgba(18, 19, 23, 0.72)`) over dark heroes and `apple-liquid-glass-light` (`rgba(255, 255, 255, 0.88)`) frosted optical glass over light content. | M1 | Survey (explorer 1) |
| 3 | Accessible Nav Link & Active Item Contrast | Crisp `rgba(255, 255, 255, 0.90)` / `#ffffff` text on dark hero; `#272727` / `#111111` bold on light content (>15:1 WCAG AAA contrast). | M1 | Survey (explorer 1) |
| 4 | Mobile Drawer Layout & Scroll Locking | Remove `apple-liquid-glass` pill distortion (`border-radius: 9999px`) on mobile drawer; use `rounded-t-3xl bg-[#171717]/95 backdrop-blur-2xl` with visible close button and body scroll lock. | M1 | Survey (explorer 1) |
| 5 | Borderless Full-Viewport 3D Stage | Remove `lg:w-[52%]` column constraint and `overflow-hidden` box framing; promote `LadyJusticeCanvas` to seamless full-viewport stage (`absolute inset-0`). | M2 | Survey (explorer 2) |
| 6 | Frustum & Rotation Arm Clipping Elimination | Fix mesh scale (4.0 desktop / 2.4 mobile), camera offset (`x = -0.7`), FOV (42°/52°), and gentle zoom (`5.6 - p^0.85 * 1.0`) ensuring 0 clipped vertices on all 4 milestones. | M2 | Survey (explorer 2) |
| 7 | Italian Roast (`#280B0F`) Application | Ultra dark luxury espresso for 400vh hero canvas, subpage banners, and high-contrast serif headings on light backgrounds. | M3 | Survey (explorer 3) |
| 8 | Tamarind (`#3B1319`) Application | Deep wine for chambers footer background, dark button surfaces, and section dividers. | M3 | Survey (explorer 3) |
| 9 | Rubine (`#8D3A3C`) Application | Vibrant rich burgundy accent for active category pills, active tabs, and interactive hover states. | M3 | Survey (explorer 3) |
| 10 | Boho (`#7B694E`) Application | Warm earthy mid-tone for card borders, inactive milestone indicators, and secondary accents. | M3 | Survey (explorer 3) |
| 11 | Camel Coat (`#C6B39A`) Application | 1:1 replacement for legacy `#ceac8a` across all 172 occurrences (CTA pills, monogram hover, eyebrows, typewriter cursor, 3D rim light, luxury cursor dot, selection). | M3 | Survey (explorer 3) |
| 12 | Scrollbar Suppression Utility | Add `.scrollbar-none` utility in `src/index.css` to prevent Windows horizontal scrollbars on filter pill bars. | M3 | Survey (explorer 3) |
| 13 | Sticky Transform Containment Fix | In `src/hooks/useAnimeScroll.ts`, add `complete` callback to clear `target.style.transform` preventing containing-block trapping of `position: sticky` elements. | M3 | Survey (explorer 3) |
| 14 | Route Transition Observer Re-attach | In `src/hooks/useAnimeScroll.ts`, add `location.pathname` dependency so elements on newly mounted subpages are observed. | M3 | Survey (explorer 3) |
| 15 | Clean Production Build | Verify `npm run build` compiles with 0 errors and generates production bundles cleanly. | M4 | Survey (explorer 3) |
| 16 | Full Site Scroll & Route Verification | Complete audit verifying 0 scroll bugs (no horizontal overflow, no sticky jitter, no scroll lock) and smooth navigation across all 12 routes. | M4 | Survey (all) |
| 17 | Forensic Integrity Audit | Independent verification by `teamwork_auditor` confirming authentic implementations, zero hardcoded facades, and full adherence to constraints. | M4 | Requirement |

## Milestones
| # | Name | Scope | Dependencies | Status |
|---|------|-------|-------------|--------|
| 1 | Navigation Bar Contrast & Mobile Drawer (R1) | `src/components/Header.tsx`, `src/index.css` | none | DONE |
| 2 | 3D Hero Model Framing & Frustum Clipping (R2) | `src/components/LadyJusticeCanvas.tsx`, `src/pages/Home.tsx` | none | IN_PROGRESS |
| 3 | 5 Reference Colors Application & Scroll Fixes (R3 & R4) | `tailwind.config.js`, `src/index.css`, `index.html`, `src/App.tsx`, `src/hooks/useAnimeScroll.ts`, `src/pages/*`, `src/components/*` | M1, M2 | PLANNED |
| 4 | Full Site Verification & Forensic Integrity Audit (R4) | Full codebase, all 12 routes, desktop & mobile viewports | M1, M2, M3 | PLANNED |

## Interface Contracts
### Header ↔ Pages
- `Header.tsx` expects the first `<section>` of any route to represent the hero area.
- When `firstSection.getBoundingClientRect().bottom <= 64`, `isOverLight` is `true` (scrolled state).
- When `> 64`, `isOverLight` is `false` (hero state).
- Class `.apple-liquid-glass-dark` applies dark capsule background; `.apple-liquid-glass-light` applies white frosted glass background.

### Home ↔ LadyJusticeCanvas
- In `Home.tsx`, `LadyJusticeCanvas` is rendered inside an `absolute inset-0 w-full h-full z-10 pointer-events-none` container.
- `LadyJusticeCanvas` accepts `scrollProgress: number` ($0.0$ to $1.0$).
- Camera position, FOV, scale, and lookAt are computed internally based on `scrollProgress` and viewport aspect ratio.
- Left column editorial text is layered at `z-20` with `pointer-events-none` on container and `pointer-events-auto` on clickable interactive elements (buttons, links).

### Color Palette Contract
- `roast`: `#280B0F` (Italian Roast)
- `tamarind`: `#3B1319` (Tamarind)
- `rubine`: `#8D3A3C` (Rubine)
- `boho`: `#7B694E` (Boho)
- `camel`: `#C6B39A` (Camel Coat)
- Non-color layout, geometry, typography, and animation configurations MUST remain completely untouched.

## Code Layout
- `src/components/Header.tsx` — Navigation header bar and mobile menu drawer
- `src/components/LadyJusticeCanvas.tsx` — Three.js WebGL canvas for 3D model
- `src/components/AppleLiquidGlass.tsx` — WebGL glass specular shader
- `src/components/LuxuryCursor.tsx` — Custom cursor
- `src/components/Footer.tsx` — Chambers footer
- `src/pages/Home.tsx` — 400vh hero stage and landing page
- `src/pages/*.tsx` — Subpages (`AboutUs`, `Barristers`, `BarristerDetail`, `Specialties`, `International`, `Clerk`, `Readership`, `Contact`, `Insights`, `InsightDetail`, `PrivacyStatement`)
- `src/hooks/useAnimeScroll.ts` — Scroll animation hook
- `src/index.css` — Global stylesheets and custom utility classes
- `tailwind.config.js` — Tailwind theme tokens
