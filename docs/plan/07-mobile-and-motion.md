# 07 — Mobile-First Strategy, Performance Motion & Zero-Backend Lead Capture

> **Epistemic Tagging Legend**
> - **[Fact]** — Verified directly from repository CSS/TSX files or browser platform specifications.
> - **[Assumption]** — Inferred from regional/target market context; logged in [10-assumptions-and-open-questions.md](file:///home/hassan-hatim/arch.main/docs/plan/10-assumptions-and-open-questions.md).
> - **[Recommendation]** — Mobile UX, motion budget, or frontend lead-capture architecture decision.

---

## 1. Mobile-First UX & Ergonomic Architecture

**[Fact]** Baseline target device for Launch v1 verification: **Mid-range Android smartphone (e.g., Moto G Power / Samsung Galaxy A-series, `360×800px` and `390×844px` viewports, 4x CPU throttling, throttled 4G at `1.6 Mbps` / `150ms` RTT)** plus small viewport stress test at **`320×568px`**.

### 1.1 Thumb-Zone Navigation & Sticky Conversion Bar
- **[Fact]** In `Navbar.tsx` (lines 298–373), the mobile top bar places the hamburger toggle on the **top-left** (`flex: 0 0 40px`, `40×40px` — below the 44px minimum!), the logo in the middle-left, and a bright blue `#0016e0` `"CONTACT US"` pill (`min-height: 40px` — also below 44px!) on the top-right. When opened, `.mobile-menu-overlay` (`Navbar.css` line 260) uses `top: 80px` and renders nested accordion dropdowns (`Capabilities`, `Use Cases`, `Resources`) with `36px`-tall sub-links (`padding: 9px 12px`).
- **[Recommendation]** Re-architect mobile navigation for one-handed thumb ergonomics:
  1. **Top Header Bar (`height: 64px` on mobile, `72px` on desktop):**
     - **Left:** Vectorized Arch mark + `arch.` wordmark (`min-h-[44px]` home link).
     - **Right:** Compact `"Start Project"` pill (`height: 44px`, `#CD5E33` fill, `#0A0A0C` bold text) + Hamburger/Close toggle button (`48 × 48 px` hit target, right-aligned in the natural right-thumb arc).
  2. **Flat Full-Screen Mobile Menu Sheet (`100dvh`, `#0A0A0C` canvas):**
     - Eliminate nested mobile accordion sub-menus. Render **5 primary destinations** (`Capabilities`, `Work & Case Studies`, `Arch AI`, `About & FAQs`, `Contact`) as full-width `56px`-tall rows (`font-display 22px`, `border-b border-[#222226]`), followed by a compact 2×2 grid of direct service pills (`Design`, `Web`, `Software`, `Database`) each `48px` tall.
     - **Pinned Bottom Action Zone inside Sheet (`padding-bottom: max(1.5rem, env(safe-area-inset-bottom))`):** Full-width Primary CTA (`Book Architecture Call →`, `52px` tall) + one-tap `WhatsApp` and `Email` quick actions.
  3. **Smart Sticky Bottom Conversion Bar on Long-Scroll Service/Work Pages (`<MobileStickyBar />`):**
     - Appears on `<768px` viewports after the user scrolls past the Hero (`scrollY > 600px`) and hides automatically when approaching the footer or when the keyboard/modal is open.
     - Contains two thumb-zone actions (`height: 48px`): Primary `"Scope Project →"` (`#CD5E33`) and Secondary `"WhatsApp"` icon/pill (`#18181C`), padded with `padding-bottom: max(0.75rem, env(safe-area-inset-bottom))`.

### 1.2 Tap Target Compliance (`≥ 44×44 CSS px` Mandatory)
- **[Fact]** Our audit identified multiple interactive elements failing the `44×44px` minimum across the current site:
  - Navbar mobile contact button (`min-height: 40px`, `Navbar.css` line 475) and mobile nav toggle (`40×32px` at `360px`, line 514).
  - Mobile submenu links (`height: ~38px`, `Navbar.css` line 350).
  - Case study `"Explore"` buttons on `Design.tsx` (line 296, `py-2.5 text-[8px]` = `32px` tall!) and `Web.tsx` (line 403, `34px` tall).
  - Custom checkbox in `ContactSection.tsx` (line 58, `22×22px` visual box with small vertical row height).
  - Footer legal links (`Privacy Policy`, `Terms of Service`, `Cookie Policy` in `Footer.tsx` lines 166–168: `height: 16px` inline buttons with zero vertical padding!).
- **[Recommendation]** Apply a global utility/component rule: every `<Button>`, `<FilterPill>`, nav link, accordion header, and form control must have a physical layout box or pseudo-element hit area (`after:absolute after:-inset-2`) of at least **`44 × 44 CSS px`** (`48 × 48 px` on primary mobile CTAs) with at least `8px` gap between adjacent targets.

### 1.3 Mobile Form Ergonomics, Input Types & Virtual Keyboard Behavior
- **[Recommendation]** Every field in `<LeadCaptureForm />` must be configured for frictionless mobile entry:

| Field | HTML Element & `type` | `inputMode` | `autoComplete` | Mobile Keyboard & UX Rule |
|---|---|---|---|---|
| **Full Name** | `<input type="text" required>` | `"text"` | `"name"` | `autoCapitalize="words"`, `enterKeyHint="next"`, `font-size: 16px` (`1rem`) to prevent iOS Safari auto-zoom. |
| **Work Email** | `<input type="email" required>` | `"email"` | `"email"` | `autoCapitalize="none"`, `autoCorrect="off"`, `spellCheck={false}`, `enterKeyHint="next"`. |
| **Phone / WhatsApp** | `<input type="tel">` | `"tel"` | `"tel"` | Opens numeric/phone keypad immediately; country prefix selector (`+256`, `+254`, `+250`, `+1`, `+44`, etc.) uses a native `<select>` or bottom-anchored popover that never clips off-screen on `320px`. |
| **Service Pillars** | `<button type="button" role="checkbox" aria-checked>` | N/A | N/A | Tappable pill grid (`min-h-[44px]`) — zero virtual keyboard invocation required! |
| **Project Context** | `<textarea rows={3} required>` | `"text"` | `"off"` | Auto-expands up to 6 rows; `enterKeyHint="send"`; on focus, `scrollIntoView({ block: 'center', behavior: 'smooth' })` so the virtual keyboard never hides the active field or submit button. |

### 1.4 Safe-Area Insets, Viewport Units & Orientation Handling
- **[Recommendation]**
  1. Add `viewport-fit=cover` to `<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />` in `index.html`.
  2. Apply `padding-top: env(safe-area-inset-top)`, `padding-bottom: env(safe-area-inset-bottom)`, and `padding-inline: max(var(--space-gutter), env(safe-area-inset-left))` to fixed/sticky headers, drawers, and bottom bars.
  3. Replace all `100vh` / `min-h-screen` on hero and content sections with **`min-h-[100svh]`** (or content-driven padding on landscape mobile `@media (max-height: 500px) and (orientation: landscape)` so landscape phones never clip headings or overlap CTAs).

---

## 2. Purposeful Motion & Capability-Aware Fallbacks

### 2.1 Audit of Current Motion & WebGL Excess
- **[Fact]** The current codebase runs **6 different continuous `requestAnimationFrame` canvas/WebGL loops**:
  1. `ParticleEngine.ts` (Three.js GPGPU shader simulation, 555 lines — unused dead code).
  2. `SupportParticleEngine.ts` (Three.js GPGPU shader simulation, 659 lines, pulls in **510.92 kB** of Three.js for `/capabilities`, `/support`, and the broken `CTASection.tsx`).
  3. `TargetAudienceSection.tsx` (1,500-particle 2D canvas loop with offscreen text rasterization running continuously on the Homepage).
  4. `VideoShowcase.tsx` (`ParticleStarfield` 2D canvas loop + `OrbitalDock.tsx` running 13 concurrent `useAnimationFrame` sine-wave callbacks on every frame!).
  5. `ParticleLogoFormation.tsx` & `ParticleVideoRenderer.tsx` (additional 2D particle loops).
  6. `AntigravityHero.tsx` (18 SVG wave paths animating `pathLength`, `x`, `y`, and `opacity` simultaneously plus a rotating `<motion.svg>` container).
- **[Fact]** On a mid-range Android phone, running 18 SVG `pathLength` animations + 13 `useAnimationFrame` dock icons + a 600-particle 2D canvas + a WebGL shader canvas simultaneously saturates the main thread and GPU, draining battery and degrading INP.

### 2.2 Motion Architecture Rules for Launch v1

| Motion Tier | Permitted Properties | Budget & Trigger Rule | `prefers-reduced-motion: reduce` & `Save-Data` Fallback |
|---|---|---|---|
| **Tier 1: Micro-Interactions (Buttons, Cards, Nav, Inputs)** | `transform` (`translate3d`, `scale`), `opacity`, `border-color`, `background-color` | `150ms–250ms` CSS transitions. Zero JS frame loops. | Instant color/border state change (`transition-duration: 0.01ms`); focus rings remain 100% visible. |
| **Tier 2: Section & List Entrances** | `transform: translateY(16px → 0)`, `opacity: 0 → 1` | Triggered once via `whileInView` (`viewport={{ once: true, margin: "-60px" }}`), max 4 staggered items (`50ms` stagger). **Never** gate Hero H1 or CTAs behind a typewriter timer. | Render at final `opacity: 1, transform: none` immediately on mount. |
| **Tier 3: Signature Architectural Diagram ("The Keystone Arch Trace")** | SVG `stroke-dashoffset` / CSS class toggle + opacity crossfade | Runs only when in viewport (`IntersectionObserver`); user-driven tap/hover interaction on the 5 system nodes. | Static illuminated SVG schematic with instant tab switching on tap/click. |
| **Tier 4: Heavy WebGL / Continuous Particle Canvases** | **KILL LIST FOR LAUNCH V1** | **Remove `three` (`510.92 kB`), `SupportParticleEngine.ts`, `ParticleEngine.ts`, and the 13-icon `useAnimationFrame` loop in `OrbitalDock.tsx`.** | If any ambient 2D canvas is used in v1.1+, it must check `!prefersReducedMotion && !navigator.connection?.saveData && navigator.hardwareConcurrency >= 4` and pause via `IntersectionObserver` when offscreen. |

---

## 3. Frontend-Only Lead Capture Architecture (Zero Backend Work)

Per Constraint #1: *"Frontend only. No backend, auth, database or API work. `supabase/` and `utils/supabase` exist: map what is wired, isolate it, don't extend it. Design lead capture behind an interface with a mock implementation for now."*

### 3.1 Audit of Existing Supabase Wiring
- **[Fact]** Currently in the repository:
  - `utils/supabase/info.tsx` reads `import.meta.env.PUBLIC_SUPABASE_PROJECT_ID` and `PUBLIC_SUPABASE_ANON_KEY`.
  - `src/utils/supabaseClient.ts` instantiates `createClient(supabaseUrl, supabaseAnonKey)`.
  - `supabase/migrations/00000_create_contacts.sql` defines `public.contacts` with anonymous insert RLS policy.
  - `supabase/functions/server/index.tsx` is a stub Hono edge function with only a `/make-server-13a999b9/health` endpoint.
  - **Crucial Fact:** `src/utils/supabaseClient.ts` is **not imported by a single component in `src/app/`**! `ContactSection.tsx` (lines 193–200) simply calls `setTimeout(() => { setSending(false); setSuccess(true); }, 1500)` and discards the user's input!
- **[Recommendation]** Keep `supabase/`, `utils/supabase/`, and `src/utils/supabaseClient.ts` untouched and isolated. Do not import `@supabase/supabase-js` into the frontend bundle (keeping it out of the dependency graph saves ~45 kB gzipped). Build a clean, decoupled `LeadService` interface in `src/app/services/leadService.ts`.

### 3.2 Comparison of Immediate Zero-Backend Lead Capture Options

| Option | How It Works (Frontend Only) | Setup Effort | Conversion UX on Mobile | Reliability & Data Ownership | Role in Launch v1 |
|---|---|---|---|---|---|
| **1. `MockLeadService` + `localStorage` Outbox + Instant Action Handoff** | Validates payload, persists to `localStorage` (`arch_leads_outbox`), simulates network latency (`400ms`), and presents a confirmation card with 1-click **"Send via WhatsApp"** / **"Open in Email Client"** / **"Book Call Now"** buttons pre-filled with the user's brief. | **2 hours** (100% self-contained in repo, zero external account required to pass CI/build). | **9.5/10** — Instant feedback, zero dead-end, and hands off warm leads directly to WhatsApp/Email/Calendar even before a backend is wired. | **100% deterministic in dev/staging.** In production without an API key, the WhatsApp/mailto handoff guarantees the lead still reaches the team. | **DEFAULT ADAPTER IN CODEBASE** (Ships immediately in Milestone 1). |
| **2. Third-Party Form Endpoint Adapter (`Web3Forms` / `Formspree`)** | `fetch('https://api.web3forms.com/submit', { method: 'POST', body: JSON.stringify({ access_key, ...lead }) })` configured via a single public env var `VITE_FORM_ENDPOINT_KEY`. | **30 mins** (Swap-in adapter implementing `LeadService`). | **10/10** — Seamless in-page submission; sends instant email + Slack/Webhook notification to `info@arch.com`. | Free tier supports 250–1,000 submissions/mo with spam protection; zero backend server maintenance. | **BUILT-IN ADAPTER** (Activates automatically when `VITE_FORM_ENDPOINT_KEY` is set). |
| **3. Booking Link / Embed (`Cal.com` / `Calendly`)** | Direct link/popup to `https://cal.com/arch-computing/discovery` configured via `VITE_BOOKING_URL`. | **15 mins** | **9.5/10** — Highest-intent B2B conversion path; eliminates back-and-forth scheduling emails. | Handled entirely by Cal.com/Calendly; syncs directly to founder's Google Calendar. | **PRIMARY CTA OPTION** alongside the brief form on `/contact`. |
| **4. WhatsApp Click-to-Chat (`wa.me`)** | Deep link `https://wa.me/256XXXXXXXXX?text=...` URL-encoded with the visitor's selected services and project summary. | **15 mins** | **10/10 for East African & Startup Buyers** — The #1 B2B communication channel in Uganda/Kenya/Rwanda. | Zero infrastructure failure modes; instant real-time thread with founder. | **DIRECT CHANNEL & POST-SUBMIT ACCELERATOR** on `/contact` and mobile sticky bar. |
| **5. Structured `mailto:` Fallback** | `mailto:info@arch.com?subject=Project%20Brief%3A%20[Company]&body=...` | **15 mins** | **7/10** — Depends on user having a configured mail client, but works offline/anywhere. | 100% zero-dependency fallback. | **TERTIARY FALLBACK** on `/contact` and footer. |

### 3.3 `LeadService` Interface & Swappable Adapter Specification

**[Recommendation]** Define the contract in `src/app/services/leadService.ts` so the UI (`<LeadCaptureForm />`) never knows or cares whether the active transport is the mock service, a third-party form endpoint, or (in a future phase) Supabase:

```typescript
// src/app/services/leadService.ts

export type ServicePillarId =
  | 'design'
  | 'web'
  | 'software-development'
  | 'database'
  | 'aura-ai';

export type BudgetRangeId =
  | 'under-5k'
  | '5k-15k'
  | '15k-50k'
  | '50k-plus'
  | 'undecided';

export interface LeadSubmissionPayload {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  services: ServicePillarId[];
  budget?: BudgetRangeId;
  message: string;
  sourcePath: string;      // e.g. "/services/database"
  submittedAtIso: string;  // ISO-8601 timestamp
}

export interface LeadSubmissionResult {
  ok: boolean;
  referenceId: string;     // e.g. "ARCH-20261129-8F3A"
  mode: 'mock' | 'webhook';
  whatsappUrl: string;     // Pre-filled wa.me URL with formatted brief
  mailtoUrl: string;       // Pre-filled mailto:info@arch.com URL
  bookingUrl: string;      // Pre-filled Cal.com / Calendly URL
  errorMessage?: string;
}

export interface LeadService {
  submitLead(payload: LeadSubmissionPayload): Promise<LeadSubmissionResult>;
}
```

- **How `MockLeadService` behaves by default:**
  1. Validates required fields (`name`, `email`, `services.length >= 1`, `message.length >= 10`).
  2. Generates a deterministic reference code (`ARCH-YYYYMMDD-XXXX`) and stores the record in `localStorage.getItem('arch_leads_outbox')` for inspection/debugging.
  3. Builds pre-populated `whatsappUrl`, `mailtoUrl`, and `bookingUrl` strings containing the user's exact inputs so the confirmation screen lets the user immediately start a WhatsApp chat or book a calendar slot without re-typing a single word (satisfying WCAG 2.2 SC 3.3.7 Redundant Entry).
  4. When `import.meta.env.VITE_FORM_WEBHOOK_URL` is provided at deploy time, `createLeadService()` automatically switches to `WebhookLeadService` with zero UI code changes.
