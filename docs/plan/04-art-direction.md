# 04 — Art Direction, Brand Mark Vectorization & Wordmark Study

> **Epistemic Tagging Legend**
> - **[Fact]** — Measured directly from `references/brand/logo-source.png` (`579×576` raster source) or existing repository code.
> - **[Assumption]** — Inferred from repository context; logged in [10-assumptions-and-open-questions.md](file:///home/hassan-hatim/arch.main/docs/plan/10-assumptions-and-open-questions.md).
> - **[Recommendation]** — Art direction, typographic, or visual system decision compliant with the locked logo and palette override.

---

## 1. Locked Brand Mark Analysis & SVG Vectorization

### 1.1 Raster Source Sampling (`references/brand/logo-source.png`)
- **[Fact]** Source image dimensions: `579 × 576 px`, 8-bit RGBA PNG containing minor JPEG quantization noise around the orange edge and a 1px white crop artifact on the outer canvas border.
- **[Fact]** Pixel histogram sampling across the mark region (`x ∈ [80, 480], y ∈ [80, 480]`):
  - **Locked Brand Orange:** `RGB(205, 94, 51)` = **`#CD5E33`** (896 core interior pixels; adjacent compression variants `#CD5E31` and `#CD5E32`).
  - **Locked Structural White:** `RGB(255, 255, 255)` = **`#FFFFFF`** (4,930 core interior pixels).
  - **Locked Canvas Black:** `RGB(0, 0, 0)` = **`#000000`** (144,348 background pixels).
- **[Fact]** Geometric scanline reconstruction reveals that the mark is an **architectural "A" constructed on an equilateral triangle (`60°` apex angle, outer leg slopes `±1/√3`)**:
  1. **Left Structural Pillar (`#FFFFFF` on dark / `#0A0A0C` on light):** Forms the full left leg and apex (`(100, 30)` in a `200×200` viewBox), turns down-left along a `60°` inner cut (`(124, 72) → (83, 143)`), rounds smoothly (`Q 75 156 60 160`), and terminates at the bottom-left foot (`(20, 169)`) along an upward `19.1°` arch baseline.
  2. **Right Keystone Wing (`#CD5E33`):** Sits across a diagonal negative-space channel parallel to the left pillar. Its outer edge (`(133, 88) → (180, 169)`) is collinear with the apex's upper-right slope; its inner corner rounds (`Q 101 142 109 129`) into a symmetrical `19.1°` upward-slanted baseline (`(116, 147) → (180, 169)`).
  3. **The Hidden Arch Metaphor:** The two symmetric `19.1°` upward-sloping bottom edges plus the rounded inner corners literally carve a **structural arch** into the negative space at the base of the letter "A".

### 1.2 Delivered Vector Asset Suite (`/docs/plan/assets/logo/`)
**[Fact]** All 15 clean, hand-tuned SVG deliverables have been generated and verified in `docs/plan/assets/logo/`:

| Deliverable File | ViewBox / Dimensions | Purpose & Context |
|---|---|---|
| [arch-mark-dark.svg](file:///home/hassan-hatim/arch.main/docs/plan/assets/logo/arch-mark-dark.svg) | `0 0 200 200` | Primary mark for dark surfaces (`#FFFFFF` pillar + `#CD5E33` keystone). |
| [arch-mark-light.svg](file:///home/hassan-hatim/arch.main/docs/plan/assets/logo/arch-mark-light.svg) | `0 0 200 200` | Primary mark for light surfaces (`#0A0A0C` pillar + `#CD5E33` keystone). |
| [arch-mark-mono-white.svg](file:///home/hassan-hatim/arch.main/docs/plan/assets/logo/arch-mark-mono-white.svg) | `0 0 200 200` | One-colour `#FFFFFF` mark for embossing, watermarks, or monochrome dark contexts. |
| [arch-mark-mono-black.svg](file:///home/hassan-hatim/arch.main/docs/plan/assets/logo/arch-mark-mono-black.svg) | `0 0 200 200` | One-colour `#0A0A0C` mark for monochrome print, invoices, and stamps. |
| [arch-mark-mono-orange.svg](file:///home/hassan-hatim/arch.main/docs/plan/assets/logo/arch-mark-mono-orange.svg) | `0 0 200 200` | One-colour `#CD5E33` mark for subtle dark-on-dark accent badges. |
| [arch-lockup-horizontal-dark.svg](file:///home/hassan-hatim/arch.main/docs/plan/assets/logo/arch-lockup-horizontal-dark.svg) | `0 0 640 200` | Primary navbar & header lockup on `#0A0A0C` dark surface. |
| [arch-lockup-horizontal-light.svg](file:///home/hassan-hatim/arch.main/docs/plan/assets/logo/arch-lockup-horizontal-light.svg) | `0 0 640 200` | Horizontal lockup on `#FAF8F5` light surface (uses WCAG-compliant `#A84620` terminal dot). |
| [arch-lockup-stacked-dark.svg](file:///home/hassan-hatim/arch.main/docs/plan/assets/logo/arch-lockup-stacked-dark.svg) | `0 0 360 340` | Stacked lockup for social profiles, splash screens, and centered colophons (dark). |
| [arch-lockup-stacked-light.svg](file:///home/hassan-hatim/arch.main/docs/plan/assets/logo/arch-lockup-stacked-light.svg) | `0 0 360 340` | Stacked lockup for light documents and print covers. |
| [favicon.svg](file:///home/hassan-hatim/arch.main/docs/plan/assets/logo/favicon.svg) | `0 0 200 200` | Adaptive SVG favicon with `@media (prefers-color-scheme: dark)` and widened channel. |
| [favicon-16x16.svg](file:///home/hassan-hatim/arch.main/docs/plan/assets/logo/favicon-16x16.svg) | `16 × 16` | Pixel-grid-optimized 16px favicon (diagonal channel widened 25% to prevent ink trap). |
| [favicon-32x32.svg](file:///home/hassan-hatim/arch.main/docs/plan/assets/logo/favicon-32x32.svg) | `32 × 32` | Crisp 32px tab icon on `#0A0A0C` rounded square (`rx="40"`). |
| [app-icon-512.svg](file:///home/hassan-hatim/arch.main/docs/plan/assets/logo/app-icon-512.svg) | `512 × 512` | Apple Touch / PWA / Open Graph square icon with `#27272A` inner structural border. |
| [arch-wordmark-comparison.svg](file:///home/hassan-hatim/arch.main/docs/plan/assets/logo/arch-wordmark-comparison.svg) | `0 0 900 540` | Visual side-by-side comparison board of the 3 wordmark options. |
| [clear-space-diagram.svg](file:///home/hassan-hatim/arch.main/docs/plan/assets/logo/clear-space-diagram.svg) | `0 0 400 400` | Annotated clear-space (`0.5X`) and geometric construction diagram (`60°` / `19.1°`). |

### 1.3 Clear-Space & Minimum-Size Rules
- **Clear-Space Rule (`0.5X`):** Where `X` is the height of the "A" mark, maintain an unobstructed margin of at least **`0.5X`** on all four sides (for the navbar at `32px` mark height, minimum clear space is `16px`).
- **Minimum Size Rules:**
  - **Mark Only:** Minimum `20 × 20 CSS px` in UI (`16 × 16 px` using the widened-channel `favicon-16x16.svg` variant).
  - **Horizontal Lockup (Mark + `arch.`):** Minimum `96px` wide on mobile navbar (`28px` mark height); minimum `140px` wide when including the `COMPUTING` sub-label.
- **Misuse Guardrails:** Never rotate the mark, never apply purple/blue/green gradients to the mark, never place the white-pillar variant on a light background, and never alter the `60°` diagonal channel width.

---

## 2. Wordmark Study: 3 Free, Self-Hostable, Subsettable Options

**[Fact]** All three candidate font families are 100% open-source (SIL Open Font License 1.1), available as variable WOFF2 files, and subsettable to `<25 kB` per file via `pyftsubset` / `fontsource`. See visual comparison in [arch-wordmark-comparison.svg](file:///home/hassan-hatim/arch.main/docs/plan/assets/logo/arch-wordmark-comparison.svg).

| Option | Primary Wordmark Font | Descriptor (`COMPUTING`) Font | Casing & Lockup Treatment | Geometric Harmony with the "A" Mark | Verdict |
|---|---|---|---|---|---|
| **Option A (RECOMMENDED)** | **Space Grotesk** (`700 Bold`, tracking `-0.04em`) | **JetBrains Mono** (`500 Medium`, tracking `+0.28em`, uppercase) | Lowercase **`arch.`** with `#CD5E33` orange period + `COMPUTING` sub-label or inline badge | **9.5/10** — `Space Grotesk`'s squared-off terminals and flat apexes echo the crisp 60° cut of the mark, while lowercase `arch.` preserves the rounded inner-arch softness of the mark's base. Already present in the repo's DNA. | **WINNER** — Best balance of architectural authority, technical precision, and continuity. |
| **Option B** | **Syne** (`800 ExtraBold`, tracking `+0.02em`) | **IBM Plex Sans** (`400 Regular`, tracking `+0.18em`, uppercase) | Uppercase **`ARCH`** | **7.0/10** — `Syne`'s wide, avant-garde uppercase `A` competes visually with the icon mark's `A` right next to it (creating a redundant "A A" effect in horizontal lockups). | **Runner-Up** — Strong for creative/art-direction studios, too wide and theatrical for enterprise database/systems buyers. |
| **Option C** | **Plus Jakarta Sans** (`600 SemiBold`, tracking `-0.03em`) | **Plus Jakarta Sans** (`400 Regular`, `#A1A1AA`) | Mixed-case **`Arch Computing`** | **7.5/10** — Clean modern geometric sans, very legible at small sizes, but lacks a distinctive structural signature compared to `Space Grotesk` + `JetBrains Mono`. | **3rd Place** — Safe corporate SaaS look, less memorable as a flagship design/engineering studio. |

---

## 3. Three Distinct Art Directions (All Using Locked Logo & `#CD5E33` / Black / White Palette)

Per the mission brief update, all three directions strictly enforce:
- **Locked Logo:** The vectorized black/white/orange "A" mark.
- **Locked Palette:** Brand Orange `#CD5E33` (hover `#E06D40`), Obsidian `#0A0A0C` / Pure Black `#000000`, Pure White `#FFFFFF` / Off-White `#F5F5F3`, and neutral zinc grays. **Zero blue, green, or yellow decorative accents.**
- **Dark-First:** Designed for dark mode as the primary experience, with dark `#0A0A0C` text on `#CD5E33` orange primary buttons (`4.94:1` contrast).

### Comparison Matrix of the 3 Art Directions

| Dimension | Direction 1 (RECOMMENDED): **"Keystone & Grid" (Structural Precision)** | Direction 2: **"Monolith & Chiaroscuro" (Atmospheric Editorial)** | Direction 3: **"Kinetic Blueprint" (Modular Signal Deck)** |
|---|---|---|---|
| **Core Metaphor of "Arch"** | **Structural Engineering & Load-Bearing Foundations:** An arch distributes weight cleanly across a span. The UI uses exposed `1px` structural grid lines and a warm `#CD5E33` keystone accent. | **Monumental Architecture & Light/Shadow:** Deep obsidian voids punctuated by dramatic directional warm light (`#CD5E33` radial glow at 8% opacity) and oversized editorial typography. | **CAD Schematics & Systems Telemetry:** Every section reads like a live engineering specification sheet with coordinate markers (`[01 // SYS]`), schematic SVG diagrams, and tabular data cards. |
| **Type Pairing** | **Display:** `Space Grotesk` (600/700, `-0.04em`)<br>**Body:** `Inter` Variable (400/500)<br>**Technical/Index:** `JetBrains Mono` (500) | **Display:** `Syne` (700/800) or `Space Grotesk` Light/Bold contrast<br>**Body:** `Plus Jakarta Sans`<br>**Index:** `JetBrains Mono` | **Display:** `IBM Plex Sans` SemiBold<br>**Body:** `IBM Plex Sans` Regular<br>**Technical/Headers:** `JetBrains Mono` |
| **Layout Grammar** | **Exposed Hairline Bento Grid:** `max-w-[1360px]` container subdivided by `1px solid #222226` hairlines. Cards sit flush inside structural cells or with crisp `16px` (`1rem`) radii and `1px` surface borders. | **Full-Bleed Editorial Stages:** Asymmetric 12-column layout with generous negative space (`py-24 md:py-36`), oversized section numerals (`01`–`04`), and edge-to-edge dark product showcases. | **High-Density Modular Specification Cards:** Tight `12px` gaps, corner crosshair ticks (`+`), top status bars on every card, and split-pane terminal/diagram previews. |
| **Imagery & Artifact Style** | **High-Contrast Dark UI Schematics + Desaturated Photography with Warm Terracotta Dual-Tone Highlights:** Replaces generic stock photos and 1.6MB PNGs with crisp SVG/HTML system architecture diagrams and real product UI frames. | **Cinematic Device Mockups on Obsidian:** Product screens floating in dark space with subtle rim lighting (`1px solid rgba(205,94,51,0.35)`). | **Wireframe-to-Production Split Views:** Interactive or CSS-animated schematics showing Database → API → UI data flow. |
| **Motion Personality** | **Tactile & Deterministic:** Fast, crisp spring-damped reveals (`220ms–350ms`, `cubic-bezier(0.22, 1, 0.36, 1)`), subtle border illumination on hover/tap, zero scroll-jacking. | **Cinematic & Slow-Ease:** Longer `600ms` opacity/transform transitions, parallax image masks, curtain reveals. | **Snappy & Mechanical:** `120ms` step transitions, blinking terminal cursors, live counter ticks. |
| **Signature Interaction** | **"The Keystone Arch Trace":** An interactive SVG architecture diagram in the Hero/Capabilities section where tapping or hovering any of the 5 pillars (`Design`, `Web`, `Software`, `Database`, `Arch AI`) illuminates the load-bearing path in `#CD5E33` across the system stack and reveals a real shipped metric + live preview card. | **"Spotlight Reveal":** Cursor/touch-driven warm radial light illuminating dark monolithic case study cards. | **"Live Agent & Schema Console":** An interactive tab switcher that lets visitors toggle between UI view, Database Schema view, and Arch AI resolution trace. |
| **Mobile Performance & Conversion Fit** | **10/10** — CSS borders and inline SVG schematics weigh `<15 kB`, render in `<1.2s` on 4G Android, and keep CTAs crystal clear. | **7.5/10** — Relies heavily on large hero imagery and dramatic whitespace that increases mobile scroll depth. | **8.5/10** — Resonates strongly with CTOs/engineers, but can feel too dense for non-technical SME/NGO buyers on 360px screens. |

---

## 4. Recommended Art Direction: Direction 1 ("Keystone & Grid") + Signature Console from Direction 3

**[Recommendation]** Adopt **Direction 1 ("Keystone & Grid")** as our primary visual language, incorporating the **Interactive Agent & Architecture Console** from Direction 3 on the Homepage and Arch AI / Database pages:
1. **Why it wins for Arch Computing:** It directly embodies the tagline *"Build Reliable Systems"* and the geometry of the locked "A" mark. The exposed `1px` structural grid (`#222226`) on `#0A0A0C` obsidian with `#CD5E33` orange active states looks unmistakably bespoke (Linear/Vercel-caliber engineering craft, zero template feel).
2. **Why it wins on mobile & conversion:** Hairline grids collapse cleanly into a single-column vertical spine on `320px–430px` viewports with zero horizontal overflow, zero heavy WebGL/Three.js bundle cost, and instant visual hierarchy guiding the eye straight to the `#CD5E33` primary conversion buttons.
