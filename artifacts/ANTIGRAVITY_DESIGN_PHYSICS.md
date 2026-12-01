# Arch Computing × Google Antigravity — Design Physics & Visual Architecture (`ANTIGRAVITY_DESIGN_PHYSICS.md`)

> **Benchmark Sources Verified Live (`1440x900` Chromium DOM/CSS Inspection):**
> - `https://antigravity.google/`
> - `https://antigravity.google/use-cases/design-ux`
> **Brand Alignment:** [BRAND_CONTEXT.md](file:///home/hassan-hatim/arch.main/artifacts/BRAND_CONTEXT.md)

---

## 1. Observed Typography & Proportional Rhythm (`SEEN`)

| Token / Role | Observed Value (`antigravity.google` / `design-ux`) | Arch Computing Standard |
|---|---|---|
| Primary Font | `"Google Sans Flex", "Google Sans", sans-serif` | `'Google Sans Flex', 'Inter', system-ui, sans-serif` |
| Data / Labels | Monospace pill / eyebrow tags | `'JetBrains Mono', ui-monospace, monospace` (`0.6875rem`, uppercase, `0.14em–0.16em` tracking) |
| Hero H1 (Homepage) | `80px`, weight `450`, line-height `88px` | `clamp(2.5rem, 1.8rem + 2.8vw, 5rem)`, weight `450`, tight `-0.03em` tracking |
| Subpage H1 (`design-ux`) | `42px`, weight `450`, ls `-0.73px`, lh `43.68px` | `36px–48px`, weight `450`, `-0.025em` tracking |
| Section H2 | `42px`, weight `450`, ls `-0.73px`, lh `43.68px` | `30px–42px`, weight `450`, `-0.025em` tracking |
| Feature Card H3 | `22px`, weight `500`, ls `-0.33px`, lh `28.16px` | `20px–22px`, weight `500`, `-0.015em` tracking |

---

## 2. Verified Shape Corners & Radius Scale (`SEEN`)

Observed `:root` shape tokens on `antigravity.google`:
- `--shape-corner-xs: 4px`
- `--shape-corner-sm: 8px`
- `--shape-corner-md: 16px`
- `--shape-corner-lg: 24px`
- `--shape-corner-xl: 24px`
- `--shape-corner-2xl: 48px`
- `--shape-corner-rounded: 9999px`

### Arch CSS Fix Diagnosis
In `src/styles/theme.css`, `@theme inline` previously derived `--radius-lg: var(--radius)` (`16px`), causing small `w-8 h-8 rounded-lg` utility boxes on `/contact` and dashboards to render as `50%` circles (`16px` radius on a `32px` square). Standardizing:
- `rounded-sm`: `0.375rem` (`6px`)
- `rounded-md`: `0.5rem` (`8px`)
- `rounded-lg`: `0.625rem` (`10px`)
- `rounded-xl`: `0.875rem` (`14px`)
- `rounded-2xl`: `1rem` (`16px`)
- `rounded-3xl`: `1.5rem` (`24px`)

---

## 3. Exact Motion Curves, Springs & Hover Physics (`SEEN`)

Observed CSS easing variables and transitions on `antigravity.google`:
- `--ease-out-quart: cubic-bezier(.165, .84, .44, 1)` (primary UI reveal / drawer curve)
- `--ease-out-quint: cubic-bezier(.23, 1, .32, 1)` (smooth decelerating settle)
- `cubic-bezier(0.22, 1, 0.36, 1)` (signature `.feature-interactive-card` and `.quote-bento-card` hover settle)
- `--dls-ease: cubic-bezier(.2, .8, .2, 1)` (interactive pill/chip state transitions)
- `--dls-spring: cubic-bezier(.34, 1.36, .64, 1)` (delightful spring confirm / icon bounce)
- **Tactile Press Feedback:** `transform: scale(0.97)` over `160ms ease-out` (observed `scale(0.98)` on share buttons; standardized to `0.97` inside `prefers-reduced-motion: no-preference`).
- **Reduced Motion & Pointer Gating:** Continuous parallax/hover tracking is gated behind `@media (hover: hover) and (pointer: fine)` and `@media (prefers-reduced-motion: no-preference)` / `useReducedMotion()`.

### Interactive Feature Card Physics (`.feature-interactive-card`)
1. **Geometry:** `border-radius: 28px`, `min-height: 430px` (`380px+` compact desktop), `padding: 32px`, deep atmospheric gradient backdrop.
2. **3D Perspective Tilt:** `transform: perspective(1100px) rotateX(var(--rx)) rotateY(var(--ry)) translateZ(0)`, transition `0.35s cubic-bezier(0.22, 1, 0.36, 1)`.
3. **Pointer-Tracked Spotlight:** `radial-gradient(360px circle at var(--mouse-x) var(--mouse-y), var(--card-spotlight-color), transparent 70%)`, opacity `calc(0.55 + var(--hover-alpha) * 0.45)`.
4. **1.5px Masked Specular Border Glow:** `radial-gradient(280px circle at var(--mouse-x) var(--mouse-y), var(--card-accent), transparent 70%)` masked to content-box perimeter (`opacity: calc(0.25 + var(--hover-alpha) * 0.75)`).
5. **Counter-Parallax Icon Stage:**
   - Foreground squircle icon chip (`64px–68px`, `border-radius: 20px`) with outer dashed ring (`inset: -5px`, `border-radius: 24px`) shifting `+10px` toward pointer (`translate3d(calc(var(--dx) * 10px), calc(var(--dy) * 10px), 0)`).
   - Opposing background watermark shifting `-18px` with `rotate(calc(var(--dx) * 8deg))` (`opacity: 0.08 -> 0.16` on hover).

---

## 4. Relevant Stories 12-Col Bento Grid (`SEEN`)

Observed `.quotes-bento-grid` layout on `/use-cases/design-ux`:
- **Desktop Grid:** `grid-template-columns: repeat(12, minmax(0, 1fr))`, `gap: 20px`.
  - **3 Cards:** `col-span-4` each (`4 / 4 / 4`).
  - **4 Cards:** Row 1 `7 + 5`, Row 2 `5 + 7` (`7 / 5 / 5 / 7`).
- **Card Surface & Physics:**
  - Rest surface `#F8F9FC`, `border-radius: 24px`, `border: 1px solid rgba(33, 34, 38, 0.06)`, `padding: 28px 32px`.
  - Hover: background transitions to `#FFFFFF`, `border-color: rgba(33, 34, 38, 0.16)`, `transform: translateY(-2px)`, `box-shadow: 0 12px 32px rgba(18, 19, 23, 0.05)` (`0.3s cubic-bezier(0.22, 1, 0.36, 1)`).
  - Top-right faint radial accent glow + muted watermark icon (`opacity: 0.55`, highlights on hover).
  - Hairline-separated footer (`border-top: 1px solid rgba(33, 34, 38, 0.06)`, `padding-top: 16px`) showing practitioner role & discipline + navigation affordance.

---

## 5. Unified Arch Icon System & Art Direction Rules

1. **Standardized Lucide Stroke Weight:** `strokeWidth={1.65}` for primary feature/card icons (`18px–24px`), `strokeWidth={1.75}` for small `14px–16px` inline utility icons.
2. **Open Borderless Default:** Cards, contact rows, delivery strips, and capability lists render **open borderless** `lucide-react` icons tinted cleanly with each domain's accent hex (`#CD5E33` Software, `#0F766E` Web, `#2563EB` Database/Education, `#5B4CE6` Aura AI, `#BE185D` Design, `#0F9D76` Healthcare). No circular borders around capability or info icons.
3. **Crushed Circular Borders:** Reserve `rounded-full` strictly for pill buttons, nav filter capsules, status dots, and carousel/scroll circular triggers. Stage badges (`OrbitalDock` chips, `InteractiveFeatureCards` stages, confirmation banners) use crisp squircles (`rounded-[14px]` or `rounded-[20px]`).
4. **Anti-Hurain Art Direction:** Replace Hurain's beige-cap SVG line cards (`WhatHappensNextSection`) and 7-column black/orange cap table cards (`DeliveryPipelineSection`) with custom interactive rail tracks, spotlight panes, hairline-divided cadence strips, and bespoke Arch SVG vector assets under `public/assets/arch/`.
