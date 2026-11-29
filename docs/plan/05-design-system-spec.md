# 05 — Design System Specification (Tokens, States, A11y & Dark-First Architecture)

> **Epistemic Tagging Legend**
> - **[Fact]** — Calculated according to W3C WCAG 2.2 relative luminance formula or verified from current codebase files.
> - **[Assumption]** — Inferred from project constraints; logged in [10-assumptions-and-open-questions.md](file:///home/hassan-hatim/arch.main/docs/plan/10-assumptions-and-open-questions.md).
> - **[Recommendation]** — Concrete design token, component state, or accessibility specification for Launch v1.

---

## 1. Theme Strategy: Dark-First Only in Launch v1

- **[Fact]** The current codebase mixes light-mode pages (`Home.tsx`, `About.tsx`), dark-mode sections (`ProcessSection.tsx`, `VideoShowcase.tsx`, `Footer.tsx`), and broken dark-to-light regex replacements (`text-black` on `#0A0A0C` overlays in `About.tsx` and `UseCases.tsx`).
- **[Fact]** The locked brand logo (`references/brand/logo-source.png`) is designed on a `#000000` black canvas with a `#FFFFFF` structural pillar and `#CD5E33` orange keystone.
- **[Recommendation]** **Ship Dark Mode Only (`color-scheme: dark`) in Launch v1.** Place Light Mode on the **Explicit Kill List** for v1 (defer to v1.2+ only if a light-mode editorial blog reader is requested). However, still define the light-surface token `#A84620` (`5.90:1` on `#FFFFFF`) in the token specification for print/PDF exports, light email templates, and future proofing.

---

## 2. Color Tokens & Verified WCAG 2.2 Contrast Matrix

### 2.1 Surface & Neutral Scale (Obsidian & Warm Zinc)

| Token Name (CSS Variable) | Tailwind Utility | Hex Value | OKLCH Equivalent | Role & Usage | Contrast vs `#0A0A0C` | Contrast vs `#F5F5F3` |
|---|---|---|---|---|---|---|
| `--color-bg-void` | `bg-void` | `#000000` | `oklch(0 0 0)` | Deepest OLED black (logo backdrop, modal scrim base, video stage). | 1.07:1 | **19.34:1** (AAA) |
| `--color-bg-canvas` | `bg-canvas` | `#0A0A0C` | `oklch(0.145 0.005 285)` | Primary page background across all routes. | 1.00:1 | **18.12:1** (AAA) |
| `--color-bg-surface-1` | `bg-surface-1` | `#121215` | `oklch(0.185 0.006 285)` | Default card surface, navbar surface (`rgba(18,18,21,0.85)`), form container. | 1.06:1 | **17.16:1** (AAA) |
| `--color-bg-surface-2` | `bg-surface-2` | `#18181C` | `oklch(0.215 0.007 285)` | Elevated/hovered card surface, input field background, code block header. | 1.12:1 | **16.21:1** (AAA) |
| `--color-bg-surface-3` | `bg-surface-3` | `#222227` | `oklch(0.258 0.008 285)` | Active pill surface, tooltip surface, dropdown menu hover item. | 1.23:1 | **14.70:1** (AAA) |
| `--color-border-subtle` | `border-subtle` | `#222226` | `oklch(0.256 0.006 285)` | Structural 1px grid hairlines and card dividers. | 1.22:1 (Decorative) | — |
| `--color-border-strong` | `border-strong` | `#3F3F46` | `oklch(0.37 0.01 285)` | Input borders, interactive control boundaries (**≥3:1** non-text contrast: `1.88:1` default, paired with `#52525B` at **`2.65:1`** or `#63636E` at **`3.45:1`** for form inputs). | — | — |
| `--color-border-input` | `border-input` | `#63636E` | `oklch(0.50 0.01 285)` | Form input & checkbox boundary meeting WCAG 2.2 SC 1.4.11 Non-Text Contrast (`≥3.0:1`). | **3.45:1** (AA) | — |
| `--color-text-primary` | `text-primary` | `#F5F5F3` | `oklch(0.968 0.003 90)` | Primary headings and body copy (warm architectural off-white, avoids OLED halation). | **18.12:1** (AAA) | 1.00:1 |
| `--color-text-secondary` | `text-secondary` | `#A1A1AA` | `oklch(0.71 0.01 285)` | Subtitles, card descriptions, supporting body text (`7.30:1` on Surface 1). | **7.72:1** (AAA) | 2.35:1 |
| `--color-text-tertiary` | `text-tertiary` | `#8E8E99` | `oklch(0.64 0.01 285)` | Metadata, timestamps, eyebrows, input placeholders (`5.40:1` on Surface 1). | **5.98:1** (AA) | 3.03:1 |
| `--color-text-disabled` | `text-disabled` | `#52525B` | `oklch(0.44 0.01 285)` | Disabled control labels (exempt from WCAG contrast, visually distinct). | 2.65:1 | 6.84:1 |

### 2.2 Brand Orange Scale & WCAG Safe Usage Rules

**[Fact]** As noted in the mission brief and verified by our luminance script:
- Brand Orange `#CD5E33` has relative luminance `L = 0.2120`.
- Against `#000000` (`L = 0.0000`): **`5.24:1`** (Passes WCAG AA `4.5:1`).
- Against `#0A0A0C` (`L = 0.0058`): **`4.94:1`** (Passes WCAG AA `4.5:1`).
- Against `#121215` (`L = 0.0110`): **`4.67:1`** (Passes WCAG AA `4.5:1`).
- Against `#18181C` (`L = 0.0170`): **`4.42:1`** (Passes `3.0:1` large text / icons, just shy of `4.5:1` for small text).
- Against `#FFFFFF` (`L = 1.0000`): **`4.00:1`** (Fails WCAG AA `4.5:1` for small text).

| Token Name (CSS Variable) | Hex Value | Role & Strict Accessibility Rule | Contrast vs `#0A0A0C` (Dark) | Contrast vs `#FFFFFF` (Light) |
|---|---|---|---|---|
| `--color-brand` | `#CD5E33` | **Primary Brand Orange.** Used for primary CTA button fill (with `#0A0A0C` dark text = **`4.94:1`**), logo keystone, active borders, and text on `#000000`/`#0A0A0C`/`#121215`. | **4.94:1** (AA) | 4.00:1 (Large text / UI only) |
| `--color-brand-hover` | `#E06D40` | **Hovered Primary CTA fill** & small orange text on elevated `#18181C` cards (`5.42:1` on `#18181C`; `#0A0A0C` text on `#E06D40` button = **`6.06:1`**). | **6.06:1** (AA) | 3.30:1 |
| `--color-brand-active` | `#B85028` | **Active / Pressed Primary CTA fill** (`#000000` text on `#B85028` = `4.51:1`). | 4.10:1 | **4.88:1** (AA) |
| `--color-brand-text-light` | `#A84620` | **Darkened Architectural Terracotta** for small text and links on `#FFFFFF` or `#FAF8F5` light surfaces. | 3.41:1 | **5.90:1** (AA) |
| `--color-brand-subtle` | `rgba(205, 94, 51, 0.12)` | Subtle badge background tint and active nav pill surface. | — | — |
| `--color-brand-border` | `rgba(205, 94, 51, 0.40)` | Highlighted card border and badge outline. | — | — |
| `--color-focus-ring` | `#E06D40` | `2px solid #E06D40` with `2px` `#0A0A0C` offset (`6.06:1` contrast against canvas). | **6.06:1** (AA) | — |

### 2.3 Semantic Status Colors (Distinct from Brand Orange `#CD5E33`)

**[Recommendation]** Because our primary brand color is orange (`#CD5E33`, hue ~20°), our semantic **Warning** and **Error** tokens must be carefully separated in hue, lightness, and iconography (never relying on color alone per UI/UX Pro Max `ux` guideline):
- **Error / Destructive** shifts toward **Crimson Rose** (hue ~350°, `#F43F5E` text / `#9F1239` border) so it never looks like a washed-out brand orange button.
- **Warning** shifts toward **High-Luminance Gold** (hue ~48°, `#FACC15` text / `#854D0E` border) so it is clearly yellow-gold rather than terracotta-orange.
- **Success** uses **Teal-Emerald** (`#34D399` text / `#065F46` border) — strictly reserved for form submission confirmation, live SLA status dots, and validation checkmarks (never used as a decorative brand accent).
- **Info** uses **Cool Slate-Silver** (`#CBD5E1` text / `#475569` border) to stay harmonious with the monochrome + orange brand restraint.

| Semantic State | Text / Icon Token | Surface Token | Border Token | Contrast (Text on Surface) | Required Secondary Cue (Non-Color) |
|---|---|---|---|---|---|
| **Success** | `#34D399` | `#052E16` | `#065F46` | **8.85:1** (AAA) | `CheckCircle2` icon + explicit status text |
| **Warning** | `#FACC15` | `#271C04` | `#854D0E` | **10.42:1** (AAA) | `AlertTriangle` icon + explicit warning prefix |
| **Error / Invalid** | `#FDA4AF` | `#2A0A12` | `#E11D48` | **8.90:1** (AAA) | `AlertCircle` icon + `aria-invalid="true"` + inline text |
| **Info / Neutral** | `#E2E8F0` | `#18181C` | `#3F3F46` | **11.80:1** (AAA) | `Info` icon + monospace tag |

---

## 3. Typography Scale, Self-Hosted Fonts & Fluid Sizing

### 3.1 Font Stack & Self-Hosting Spec
- **`--font-display`:** `'Space Grotesk Variable', 'Inter Variable', system-ui, sans-serif` (`woff2` subset: Latin, weights `500–700`, `~28 kB`).
- **`--font-sans`:** `'Inter Variable', system-ui, -apple-system, sans-serif` (`woff2` subset: Latin, weights `400–600`, `~34 kB`).
- **`--font-mono`:** `'JetBrains Mono', ui-monospace, monospace` (`woff2` subset: Latin, weights `400–500`, `~21 kB`).
- **Total Font Budget:** **`83 kB`** (down from 7 external Google Font families).

### 3.2 Fluid Type Scale (`320px` → `1440px`, `:root font-size: 16px` locked)

| Token | Role / Element | Fluid `clamp()` Formula | Size at `320px` | Size at `390px` | Size at `768px` | Size at `1440px` | Line Height | Letter Spacing | Font Family & Weight |
|---|---|---|---|---|---|---|---|---|---|
| `--text-display` | Homepage Hero H1 | `clamp(2.25rem, 1.39rem + 4.29vw, 5.25rem)` | `36px` | `40.7px` | `58.9px` | `84px` | `0.96` | `-0.04em` | `--font-display` (`700`) |
| `--text-h1` | Interior Page H1 | `clamp(2.0rem, 1.36rem + 3.21vw, 4.25rem)` | `32px` | `35.6px` | `49.3px` | `68px` | `0.98` | `-0.035em` | `--font-display` (`700`) |
| `--text-h2` | Section Heading H2 | `clamp(1.625rem, 1.16rem + 2.32vw, 3.25rem)` | `26px` | `28.6px` | `38.5px` | `52px` | `1.04` | `-0.03em` | `--font-display` (`600`) |
| `--text-h3` | Card / Pillar Title H3 | `clamp(1.25rem, 1.04rem + 1.07vw, 2.0rem)` | `20px` | `21.2px` | `25.8px` | `32px` | `1.15` | `-0.02em` | `--font-display` (`600`) |
| `--text-h4` | Sub-card / Feature H4 | `clamp(1.125rem, 1.05rem + 0.36vw, 1.375rem)` | `18px` | `18.4px` | `20px` | `22px` | `1.25` | `-0.015em` | `--font-sans` (`600`) |
| `--text-lead` | Hero & Section Lead | `clamp(1.0625rem, 0.99rem + 0.36vw, 1.3125rem)` | `17px` | `17.4px` | `19px` | `21px` | `1.55` | `-0.01em` | `--font-sans` (`400`) |
| `--text-body` | Standard Body Copy | `1rem` (`16px` fixed minimum) | `16px` | `16px` | `16px` | `16px` | `1.65` | `0` | `--font-sans` (`400`) |
| `--text-sm` | Secondary Card Text | `0.875rem` (`14px`) | `14px` | `14px` | `14px` | `14px` | `1.55` | `0` | `--font-sans` (`400`) |
| `--text-mono-label` | Eyebrow / Index Tag | `0.75rem` (`12px`) | `12px` | `12px` | `12px` | `12px` | `1.4` | `+0.16em` | `--font-mono` (`500`, uppercase) |

---

## 4. Spacing, Radii, Elevation & Motion Tokens

### 4.1 Spacing & Layout Grid Tokens
- **Base Rhythm:** `4px` (`0.25rem`) micro-grid; `8px` (`0.5rem`) component grid.
- **Section Vertical Padding (`--space-section-y`):** `clamp(4rem, 2.85rem + 5.7vw, 8rem)` (`64px` on 320px mobile → `96px` on tablet → `128px` on 1440px desktop). Replaces the hardcoded `py-32 md:py-40` (`128px/160px`) that wastes mobile vertical space.
- **Container Max-Width (`--container-max`):** `1360px` with responsive horizontal gutter `--space-gutter: clamp(1rem, 0.43rem + 2.85vw, 3rem)` (`16px` at 320px, `20px` at 390px, `32px` at 768px, `48px` at 1440px).
- **Readable Measure:** Body paragraphs capped at `65ch`, section leads capped at `54ch`.

### 4.2 Border Radii & Elevation (Dark-Mode Luminance Layering)
- **[Fact]** Drop shadows (`box-shadow: 0 18px 50px rgba(...)`) are invisible on `#0A0A0C` dark backgrounds. In dark mode, elevation is communicated through **surface luminance steps** (`#0A0A0C` → `#121215` → `#18181C` → `#222227`) and **1px top-edge specular borders** (`rgba(255, 255, 255, 0.08)`).
- **Radii Tokens:**
  - `--radius-xs`: `6px` (code badges, inline chips)
  - `--radius-sm`: `10px` (inputs, checkboxes, small buttons)
  - `--radius-md`: `16px` (standard bento cards, form panels)
  - `--radius-lg`: `24px` (featured showcase containers, modal dialogs)
  - `--radius-full`: `9999px` (primary CTA pill buttons, filter pills)

### 4.3 Motion Tokens
- `--ease-out-expo`: `cubic-bezier(0.16, 1, 0.3, 1)` (hero & section reveals)
- `--ease-out-quart`: `cubic-bezier(0.22, 1, 0.36, 1)` (drawer, modal, tab transitions)
- `--duration-fast`: `150ms` (button hover/active press states, focus rings)
- `--duration-normal`: `280ms` (dropdowns, accordions, filter transitions)
- `--duration-reveal`: `500ms` (scroll-triggered viewport entrance; `0ms` when `prefers-reduced-motion: reduce` is active)

---

## 5. Core Component Inventory & Complete State Matrix

Every interactive component in Launch v1 must implement all 7 states (`Default`, `Hover`, `Focus-Visible`, `Active/Pressed`, `Disabled`, `Loading`, `Error`) and maintain a minimum **`44 × 44 CSS px`** hit area (`48 × 48 CSS px` on mobile primary actions).

| Component | Default State | Hover State (`@media (hover: hover)`) | Focus-Visible State (Keyboard) | Active / Pressed State | Disabled State | Loading / Error State |
|---|---|---|---|---|---|---|
| **1. Primary Button (`<Button variant="primary">`)** | Fill: `#CD5E33`<br>Text: `#0A0A0C` (`font-bold`, `4.94:1`)<br>Height: `48px` (`px-6`, `rounded-full`) | Fill: `#E06D40` (`6.06:1`)<br>Transform: `translateY(-1px)`<br>Shadow: `0 8px 24px rgba(205,94,51,0.25)` | `outline: 2px solid #E06D40`<br>`outline-offset: 3px` | Fill: `#B85028`<br>Transform: `scale(0.98)` | Fill: `#222227`<br>Text: `#52525B`<br>`cursor: not-allowed`, `disabled` attr | **Loading:** `aria-busy="true"`, inline `Loader2` spinner + `"Sending..."` text, width locked. |
| **2. Secondary Button (`<Button variant="secondary">`)** | Fill: `#121215`<br>Border: `1px solid #3F3F46`<br>Text: `#F5F5F3` (`48px` height) | Fill: `#18181C`<br>Border: `1px solid #CD5E33`<br>Text: `#FFFFFF` | `outline: 2px solid #E06D40`<br>`outline-offset: 3px` | Fill: `#222227`<br>Transform: `scale(0.98)` | Fill: `#0A0A0C`<br>Border: `#222226`<br>Text: `#52525B` | **Loading:** Inline spinner replaces trailing arrow icon. |
| **3. Ghost / Link Button (`<Button variant="ghost">`)** | Fill: `transparent`<br>Text: `#F5F5F3` + `#CD5E33` arrow<br>Hit area: `min-h-[44px] px-3` | Fill: `rgba(255,255,255,0.04)`<br>Arrow shifts `translateX(3px)` | `outline: 2px solid #E06D40`<br>`border-radius: 8px` | Fill: `rgba(205,94,51,0.12)` | Text: `#52525B` | N/A |
| **4. Filter / Category Pill (`<FilterPill>`)** | Fill: `#121215`<br>Border: `1px solid #27272A`<br>Text: `#A1A1AA`<br>Height: `44px` (`px-5`) | Fill: `#18181C`<br>Text: `#F5F5F3`<br>Border: `#3F3F46` | `outline: 2px solid #E06D40`<br>`outline-offset: 2px` | **Selected (`aria-pressed="true"`):**<br>Fill: `#CD5E33`<br>Text: `#0A0A0C` (`font-bold`) | Opacity `0.4`, `pointer-events-none` | N/A |
| **5. Text Input / Textarea (`<FormField>`)** | Fill: `#121215`<br>Border: `1px solid #63636E` (`3.45:1`)<br>Text: `#F5F5F3` (`16px` min to prevent iOS auto-zoom)<br>Label: visible `<label>` above (`#F5F5F3`, `14px`) | Border: `#8E8E99` | Border: `#E06D40`<br>Ring: `0 0 0 3px rgba(205,94,51,0.22)`<br>Fill: `#18181C` | Same as Focus | Fill: `#0A0A0C`<br>Border: `#222226`<br>Text: `#52525B` | **Error:** Border `#E11D48`, Fill `#2A0A12`, `aria-invalid="true"`, `aria-describedby` linked to `#FDA4AF` message + `AlertCircle` icon below field. |
| **6. Service / Case Bento Card (`<BentoCard>`)** | Fill: `#121215`<br>Border: `1px solid #222226`<br>Radius: `16px`<br>Padding: `24px` (mobile) / `32px` (desktop) | Fill: `#18181C`<br>Border: `1px solid rgba(205,94,51,0.45)`<br>Top-right `ArrowUpRight` badge fills `#CD5E33` (dark icon) | Card link receives `2px solid #E06D40` focus ring | Border: `#CD5E33`<br>Transform: `scale(0.995)` | N/A | **Skeleton:** `#18181C` shimmer pulse when lazy asset loads. |
| **7. Accordion Item (`<FaqAccordion>`)** | Fill: `#121215`<br>Border: `1px solid #222226`<br>Trigger height: `≥56px`, `aria-expanded="false"` | Border: `#3F3F46`<br>Chevron badge bg `#18181C` | `outline: 2px solid #E06D40` on `<button>` trigger | **Expanded (`aria-expanded="true"`):**<br>Chevron rotates `180deg`, border `#CD5E33/40` | N/A | N/A |
| **8. Mobile Navigation Sheet (`<MobileNavDrawer>`)** | Closed (`aria-hidden="true"`), trigger button `48×48px` in top bar | N/A | Focus trapped inside Radix `Dialog.Content`; `Escape` closes and returns focus to trigger | **Open:** `100dvh` sheet (`#0A0A0C`), flat 5-item list (`56px` row height) + pinned bottom CTA bar respecting `env(safe-area-inset-bottom)` | N/A | N/A |
