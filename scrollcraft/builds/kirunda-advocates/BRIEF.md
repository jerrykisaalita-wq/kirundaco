# Scroll-Craft Brief: Kirunda & Co. Advocates
*Self-authored under explicit creative delegation (`/scroll-craft` + `/awwwards-inspiration`)*

## 1. The Eight Core Topics

1. **Vibe (3–5 words) & Cross-Medium References**:
   - **Vibe**: *Architectural, Authoritative, Editorial, Measured, Tactile.*
   - **References**:
     - *STILL / FORM* (Awwwards Architecture Nominee — curtain/frame `clip-path` image reveals + staggered line-mask typography + scroll-scrubbed manifesto text illumination).
     - *PP Neue Montreal* (Awwwards SOTD & Developer Award — razor-sharp horizontal rule draws, tabular index rows, Swiss editorial precision).
     - *NAKAGAWA Co., Ltd.* (Awwwards Architecture Nominee — quiet atmospheric contrast, optical lens de-zoom on photography).
2. **The Scroll Journey (Section by Section)**:
   - **Home (`/`)**:
     - Act 0 (Untouched per user mandate): `MuseumHeroScrollytelling` (400vh 3D Lady Justice + GSAP Scrollytelling).
     - Act 1 (`#what-we-do-best`): Editorial Recognition & Chambers Metrics — line-masked heading, scroll-scrubbed lead statement, and real-number cubic-ease counters (`10+`, `9`, `EAC`, `100%`).
     - Act 2 (`Advocates Roster Preview`): Curtain-wipe portrait reveals (`data-sc-reveal="curtain"`) with inner optical lens settle (`scale(1.14 -> 1.0)`), 3D spring tilt (`data-sc-tilt="5"`), and champagne spotlight (`data-sc-spotlight`).
     - Act 3 (`Practice Areas Highlights`): Architectural hairline rule draw (`data-sc-rule`) + staggered discipline cards with subtle elevation and pointer spotlight.
     - Act 4 (`Insights & Legal Digests`): Editorial digest cards with staggered entry and reading-time badges.
     - Act 5 (`Chambers Philosophy & Way of Working` — The Engineered Peak below the hero): Progressive scroll-scrubbed manifesto text illumination + animated vertical gold spine draw (`data-sc-spine`) across the three foundational pillars.
   - **All 11 Inner Pages (`/about-us`, `/barristers`, `/barristers/:slug`, `/specialties`, `/international`, `/clerk`, `/readership`, `/insights`, `/insights/:slug`, `/contact`, `/privacy-statement`)**:
     - Subpage Architectural Hero: Parallax background plate (`data-sc-parallax="-0.35"`), kinetic line-masked `<h1>` (`data-sc-kinetic="lines"`), and magnetic primary actions (`data-sc-magnet="0.22"`).
     - Body Chapters: Curtain/frame `clip-path` image wipes on every chambers photograph & advocate portrait, scroll-scrubbed lead paragraphs (`data-sc-scrub-text`), self-drawing chapter rules (`data-sc-rule`), real tabular counters (`data-sc-count`), and tactile card physics.
3. **The Energy Curve**:
   - **Home Hero**: High-drama 3D scrollytelling (existing, preserved untouched).
   - **Act 1 (What We Do Best)**: Calm, grounded arrival — clean paper space, progressive ink illumination, and decisive metric ticks.
   - **Act 2 (Advocates Roster)**: Tactile intimacy — vertical curtain reveals unveil each advocate portrait as the reader's eye travels across the 4-column gallery.
   - **Act 3 (Practice Disciplines)**: Structured analytical rhythm — horizontal hairlines draw across the grid before cards rise in staggered formation.
   - **Act 4 (Insights)**: Quiet intellectual pause — editorial digest layout.
   - **Act 5 (Working Philosophy — Peak)**: Focused conviction — scroll-scrubbed manifesto words lock into crisp `#272727` ink as vertical gold bars draw downward beside each pillar.
4. **The Feeling Curve & Engineered Peak**:
   - `Act 1 — Assurance`: A scroll-scrubbed statement of counsel clarity followed by real chambers metrics ticking into place (`10+`, `9`, `100%`).
   - `Act 2 — Human Authority`: Advocate portraits unveiling through upward architectural curtain wipes (`clip-path: inset(...)`) with a slow optical lens settle.
   - `Act 3 — Command`: Hairline rules drawing left-to-right across the grid to structure the 9 specialist disciplines.
   - `Act 4 — Foresight`: Digest cards rising with measured stagger (`65ms`) and warm champagne surface sheen.
   - `Act 5 — Conviction (PEAK)`: The quiet space before the philosophy statement gives way to scroll-scrubbed word-by-word ink illumination (*"At Kirunda & Co. Advocates, we move beyond transactional counsel..."*) and self-drawing gold vertical spines.
   - `Close — Resolution`: The footer and final chapter CTA hold firmly in place with magnetic precision.
5. **The Tell-Someone Sentence**:
   - *"It's the law chambers site where scrolling illuminates the legal arguments word-by-word, unveils advocate portraits like architectural curtains, and tracks your reading progress on a live Chambers Docket Folio rail in the margin."*
6. **Aesthetic Family**:
   - **Chaptered Editorial + Luxury Minimal** (`#FFFFFF` / `#FAFAFA` paper grounds paired with `#171717` / `#272727` obsidian ink and `#C6B39A` champagne gold accent).
7. **Structural Choice**:
   - **Distinct Editorial Chapters (`Chaptered Editorial`)** with hard, crisp architectural boundaries, self-drawing hairlines, and a persistent margin folio.
8. **Assets**:
   - Real chambers photography (`/images/chambers/chambers-boardroom.jpg`, `chambers-meeting-room.jpg`, `chambers-library.jpg`, `chambers-exterior-court.jpg`, `chambers-minimal.jpg`, `chambers-streetscape.jpg`) and real advocate portraits (`/images/1-2.png`, `/images/4.png`, etc.).

## 2. Signature Move
- **The Chambers Case Docket & Folio Margin Rail (`ChambersDocketRail.tsx`)**:
  - A bespoke interactive legal folio fixed to the right viewport margin (desktop) and top reading hairline (all devices) that tracks the active chapter (`§ 01` – `§ 05`), stamps passed sections as reviewed, displays the live section title in tabular monospace, and lets solicitors jump directly to any chapter on the page.

## 3. Score Table (Devices per Beat)

| Beat / Section | Device Family | Attribute / Mechanism | Why This Device |
|---|---|---|---|
| **Subpage Heroes & Section Headers** | `kinetic` (lines) + `parallax` | `data-sc-kinetic="lines"`, `data-sc-parallax="-0.3"` | Splits display serif headings into descender-safe line masks that rise cleanly on entry while the background plate moves with subtle depth. |
| **Lead Legal Manifestos** | `scrub-text` (progressive word illumination) | `data-sc-scrub-text` | Scroll position directly illuminates each word from `0.22` opacity to `1.0` obsidian ink, turning reading into deliberate examination (derived from *STILL / FORM*). |
| **Advocate Portraits & Chambers Photos** | `reveal` (curtain & frame wipes) + lens scale | `data-sc-reveal="curtain" \| "frame"` | Uncovers portraits and boardroom photography via `clip-path` wipes while the inner image settles from `scale(1.14)` to `scale(1.0)`. |
| **Chambers Metrics & Scope Figures** | `count` (real numbers only) | `data-sc-count="0 10"` | Ticks verified figures (`10+` Advocates, `9` Disciplines, `100%` Rigor, `6` EAC States, `2` Pupils, `4` Hrs Clearance) with cubic ease-out and `tabular-nums`. |
| **Chapter Boundaries & Dividers** | `rule-draw` (architectural hairlines) | `data-sc-rule` | Draws horizontal 1px dividers from `scaleX(0)` to `scaleX(1)` across the container (derived from *PP Neue Montreal*). |
| **Cards, Rosters & Primary CTAs** | `flow` + `in` + `pointer` (`tilt`, `spotlight`, `magnet`) | `data-sc-in`, `data-sc-stagger="65"`, `data-sc-tilt="4.5"`, `data-sc-spotlight`, `data-sc-magnet="0.22"` | Staggers grid children once on entry (never re-hiding on scroll up) and adds spring-damped physical response to fine pointers. |
| **Whole-Page Navigation & Trace** | Signature Move: `docket-folio` | `<ChambersDocketRail />` | Live legal section folio rail with scroll playhead and chapter stamps. |

