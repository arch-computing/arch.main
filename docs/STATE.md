# Arch Computing (`arch.main`) — Project State Ledger (`STATE.md`)

**Last Updated:** 29 November 2026 (Day 2 — Hotfix Queue & Merged Prototype D Completed)
**Active Branch:** `phase2/hotfix`
**Active Phase:** Phase 2 Hotfix Lane + Prototype D Completed (Ready for Gate B Site Spec & Build Sprint)
**Source Code Status (`src/`):** All 8 hotfix commits (H1–H8) landed cleanly on `phase2/hotfix`.

---

## 1. Locked Decisions (Recorded from Founder ID: 002 & Charter)

1. **Direction:** **C + B Merged** (Probe C's live WhatsApp / MTN MoMo product-first structure + Probe B's warmth: editorial voice, warm paper alternating sections, human tone). Probe A is dropped.
2. **Audience:** Primary = businesses in Uganda; Secondary = remote clients and larger organisations, served by the same pages without fragmentation.
3. **Contact Coordinates:**
   - Single source of truth file: `src/app/brand.ts`
   - Email: `archcomputing3@gmail.com`
   - Phone: `+256762336559`
   - WhatsApp Link: `https://wa.me/256762336559`
   - Location display: "Uganda" only. No street address provided. Never invent an address.
4. **Pricing Policy:** Custom quotation based on scope. Primary pricing CTA: **'Get a quote'**. No fixed pricing tables or package tiers shown.
5. **Product Catalogue:**
   - **Arch AI:** Status = `Beta`.
   - Other products: None yet (no other products).
6. **Proof & Identity Integrity:**
   - Real projects, past clients, and founder names: **NOT PROVIDED**.
   - Rule: **Never invent them**. Use Rungs 1 & 2 of Proof Ladder (craft, interactive demos, clear delivery method) until founder provides verified client names.
7. **Legal & Policies Status:**
   - `src/app/components/policies.tsx` stripped of all Russian law (152-FZ) and Yandex references. Replaced with minimal neutral text for Uganda with no unsupported compliance claims.
   - **FLAGGED FOR LAWYER REVIEW:** The privacy and terms policy text requires formal review by a Ugandan legal professional prior to full enterprise operations.
8. **Backend / Supabase Mapping (Out of Scope):**
   - `supabase/functions/server/index.tsx` defines a Hono KV API server with routes `/make-server-23ba225e/contact` and `/newsletter`.
   - Status: Kept isolated. Frontend uses client-side WhatsApp routing and isolated contact state; `supabase/` is not modified or extended.

---

## 2. Completed Tasks (Day 2 Hotfix Queue)

- [x] **H1:** Delete `SK_DIGITECH_STATUS.md` after verifying no imports or links (commit `eaec207`).
- [x] **H2:** Clean `policies.tsx` (remove 152-FZ, Yandex, neutral Uganda text, email `archcomputing3@gmail.com`) (commit `2469a7c`).
- [x] **H3:** Replace 3 coloured pills on `Web.tsx` with Arch 'A' mark (`arch-mark-dark.svg`) (commit `68daccd`).
- [x] **H4:** Stop `/` loading Three.js (remove CTASection from Home render) (commit `8d500e0`).
- [x] **H5:** Remove YouTube embed (`dQw4w9WgXcQ` / VideoShowcase) from Home (commit `3a47a97`).
- [x] **H6:** Add catch-all 404 route and minimal 404 page; fix dead links (/case-studies, /docs, /infrastructure, /careers, etc.) to `/contact` or `/resources/case-studies` (commit `70045f0`).
- [x] **H7:** Put contact details in `src/app/brand.ts`; purge foreign/placeholder contact strings across `src/` (`Hassan`, `hardinderuz@gmail.com`, `Mukono`, `Along Kampala-Jinja Road`) (commit `c93c254`).
- [x] **H8:** Confirm `noindex` is ON site-wide and add `public/robots.txt` Disallow: / (commit `078398e`).
- [x] **R1:** Read-only recon on Three.js & particle engines (routes affected, 510 kB bundle impact, safe deletion plan documented in REPORT-002).
- [x] **Prototype D:** Built merged C+B prototype with Navbar, Hero, Who We Help (3 paths), Automation, Arch AI Beta, Footer, and sticky mobile bar in `docs/plan/prototypes/probe-d-merged.html`.

---

## 3. Next Actions

1. Founder / Supervisor review of `REPORT-002.md` and Prototype D.
2. Formulate `13-site-spec.md` (Gate B specification for Home, Automation & AI, Web & E-commerce, Software Systems, Design, Contact).
3. Proceed to Day 3 build sprint according to the Charter roadmap.
