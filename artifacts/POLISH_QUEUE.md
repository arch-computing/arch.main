# Arch Computing — Phase 5 Principal Design-Engineering Polish Queue (`POLISH_QUEUE.md`)

> **Branch:** `build/master-homepage`
> **Physics Spec:** [ANTIGRAVITY_DESIGN_PHYSICS.md](file:///home/hassan-hatim/arch.main/artifacts/ANTIGRAVITY_DESIGN_PHYSICS.md)
> **Brand Truth:** [BRAND_CONTEXT.md](file:///home/hassan-hatim/arch.main/artifacts/BRAND_CONTEXT.md)

---

- [x] **Q1 — Global Motion/Radius Tokens & Bespoke SVG Assets**
  - Fix `@theme inline` radius mapping in `src/styles/theme.css` (`rounded-sm/md/lg/xl/2xl/3xl`), add Antigravity easing tokens (`--ease-antigravity`, `--ease-out-quint`, `--ease-spring`), and add reduced-motion-safe `:active` tactile button press (`scale(0.97)`).
  - Create original Arch Computing SVG architectural schematics in `public/assets/arch/`: `blueprint-grid.svg`, `token-prism.svg`, `sync-mesh.svg`, `ai-guardrail.svg`.

- [x] **Q2 — Unified Icon System & `/contact` Cleanup**
  - `src/app/pages/Contact.tsx`: remove `w-8 h-8 rounded-lg` icon boxes and `2-4 weeks standard` pill clutter from `CAPABILITY_OPTIONS` cards; use open borderless domain-tinted icons, clean selected checkmarks, hover lift, and squircle `rounded-[14px]` confirmation badge.
  - Replace remaining boxed/circular icon wrappers with unified open borderless or squircle icons across `About.tsx`, `Support.tsx`, `DemosHub.tsx` (also removing timeline pill clutter on cards), `CaseStudies.tsx`, `Guides.tsx`, `ContactSection.tsx`, and `SeoSection.tsx`.

- [x] **Q3 — Anti-Hurain Redesign of `WhatHappensNextSection.tsx` & `DeliveryPipelineSection.tsx`**
  - `WhatHappensNextSection.tsx`: replace 4 Hurain beige-cap SVG line cards with an interactive 4-step Arch Onboarding Track (hover/click stage highlight, hairline top rail, large `JetBrains Mono` step numerals `01`–`04`, borderless icons, hover elevation).
  - `DeliveryPipelineSection.tsx`: preserve all 10 `DELIVERY_PRESETS` and exported props while replacing Hurain's black/orange cap table + 3 dark-cap cadence boxes with an Interactive Stage Rail (`01`–`07`) + `AnimatePresence` Stage Spotlight + scannable overview pills + calm hairline-divided 3-column Architectural Cadence Strip.

- [x] **Q4 — New `InteractiveFeatureCards.tsx` & `RelevantStoriesSection.tsx` + `ServicePageTemplate.tsx` Wiring**
  - Build `src/app/components/shared/InteractiveFeatureCards.tsx` implementing pointer-tracked spotlight, 1.5px masked specular border glow, subtle 3D perspective tilt, counter-parallax squircle icon stage + dashed ring, and `prefers-reduced-motion` safety.
  - Build `src/app/components/shared/RelevantStoriesSection.tsx` implementing Antigravity's 12-column asymmetric Bento Grid (`3` cards `4/4/4` or `4` cards `7/5/5/7`) with domain-tailored practitioner workflows & field notes (zero fake quotes/clients).
  - Extend `ServicePageTemplate.tsx` with `featureShowcase`, `"stories"` closing mode (`relevantStories`), and hover elevation on `deliverables` and `subServices`.

- [x] **Q5 — Flagship Design/Branding Upgrade & Strict FAQ Fatigue Elimination**
  - Upgrade `/services/design` (`Design.tsx`), `/services/design/product-ui-ux`, and `/services/design/design-systems` (`DesignSubPages.tsx`) with 3-pillar `InteractiveFeatureCards` and domain-specific Relevant Stories bento grids.
  - Remove `FAQAccordionSection` (`closingModule: "faqs"`) from `AuraAISubPages.tsx`, `DatabaseSubPages.tsx`, and `SoftwareSubPages.tsx` -> switch to `"stories"`.
  - Rotate `"stories"` onto vertical solutions in `SolutionPages.tsx` and embed `RelevantStoriesSection` on `/use-cases` (`UseCases.tsx`).
  - Keep `FAQAccordionSection` strictly on commercial hubs: `Home`, `Contact`, `Support`, `/resources/faqs`, and flagship `/services/*` pages (except `/services/design` which leads with stories/highlights).

- [x] **Q6 — Homepage `VideoShowcase.tsx` Multi-Scene 60fps Motion & `OrbitalDock.tsx` Squircle Tactile Strip**
  - Upgrade `VideoShowcase.tsx` & `VideoShowcase.css` with a 5-scene synchronized SVG architectural schematic layer + clickable scene indicator pills inside `.cinematic-stage`.
  - Upgrade `OrbitalDock.tsx` with Antigravity `rounded-[20px]` squircle chips, domain accent hover states, tactile spring wiggle (`whileHover`), floating label tooltip, and reduced-motion compliance.

- [x] **Q7 — Full Build, 82-Check Playwright QA & Visual Hover/Mobile Regression Check**
  - Pass `npm run build` (`0` errors) and `82/82` Playwright route checks (`ISSUES: 0 | DEAD LINKS: 0`) at `1440x900` and `390x844`.
  - Verify interactive pointer hover CSS vars (`--hover-alpha`) on `.arch-interactive-card` and reduced-motion gating, visually inspect screenshots (`/` , `/contact`, `/services/design`, `/use-cases`), update `LAUNCH_SUMMARY.md`, and commit cleanly.
