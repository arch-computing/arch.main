# Arch Computing — Source of Truth & Verified Facts (`FACTS.md`)

**Status:** Canonical Reference Document  
**Last Updated:** 30 November 2026  
**Governing Rule:** Every claim, number, deliverable, timeline, and metric rendered on `arch.main` MUST derive from this document. Any claim not confirmed below is strictly unverified and MUST NOT appear in customer-facing UI (or must be marked `[NEEDS-FOUNDER]` internally in comments).

---

## 1. Verified Founder Facts (Approved for Customer-Facing Copy)

### 1.1 Delivery Timelines
- **Standard SME Systems & Web:** **2 to 4 weeks** standard cycle (depending on defined scope).
- **Workflow Automations & Integrations:** **1 to 2 weeks** turnaround.
- **Rules:** No claims of "14-day guaranteed MVPs", "overnight delivery", or artificial countdowns.

### 1.2 Payments & Pricing
- **Payment Methods:**
  - **Mobile Money:** MTN Mobile Money & Airtel Money (standard Ugandan commercial rails).
  - **Card Payments:** Debit / Credit cards.
- **Pricing Model:** Custom quotations based on written scope requirements.
- **Currencies:**
  - Primary: **UGX (Uganda Shillings)** for Ugandan businesses.
  - Secondary: **USD** available for remote / international clients.
- **CTA:** "Get a quote" (no self-serve checkout or arbitrary fixed pricing).

### 1.3 Client Ownership
- **Handover Deliverables:**
  - **Source Code** — Complete repository / codebase.
  - **Design Files** — Interface design assets and source files.
- **Handover Condition:** **Handed over after full payment.**
- **Licensing:** No hostage code, no ongoing vendor lock-in fees for custom work. Client retains full control of what is built for them.

### 1.4 Production School System (Flagship Engineering Proof)
- **Status:** In live production in Uganda.
- **Client Identity:** Confidential (school name withheld by founder request).
- **Verified Metrics:**
  - **207 enrolled learners** managed.
  - **19 active staff** members on platform.
  - **Over 20 teachers** using the system.
  - **1,600+ student marks records** processed through the grading pipeline.
- **Verified Technical Architecture:**
  - React frontend with responsive client-side state.
  - Supabase backend (relational data & auth).
  - Resilient local offline caching for patchy campus Wi-Fi / cellular data.
  - Direct PDF generation engine compiling term report cards.

### 1.5 Engineering Experience & Company Identity
- **Experience:** **3 years** of practical software engineering, systems architecture, and interface design experience.
- **Location:** Based in **Uganda**.
- **Audience:**
  - Primary: Businesses and institutions in Uganda.
  - Secondary: Remote teams and international organisations seeking high-efficiency engineering.
- **Contact Coordinates:**
  - Email: `archcomputing3@gmail.com`
  - Phone: `+256 762 336 559`
  - WhatsApp: `https://wa.me/256762336559`

### 1.6 Products
- **Arch AI:** Status is strictly **Beta** (WhatsApp AI and business workflow engine).
- **No other commercial SaaS products are currently live.** Internal R&D tools (MoMo webhook reconciler, offline POS sync) are classified under "Arch Labs / In Development".

---

## 2. Audited & Prohibited Claims (Removed / Banned from Site)

| Claim / Phrase | Status | Disposition & Reason |
| :--- | :--- | :--- |
| **"Human fallback on every automation"** | **REMOVED** | Unverified SLA; replaced with clear manual intervention / exception routing in scope. |
| **"4 viewports / 0 guesses"** | **REMOVED** | Template slogan / agency fluff; replaced with concrete responsive breakpoints (320, 390, 768, 1440px). |
| **"98% client retention"** | **BANNED** | Unverified percentage; completely purged from all pages. |
| **"20+ production systems deployed"** | **BANNED** | Unverified count; purged from all pages. |
| **"7+ ecosystem partners"** | **BANNED** | Unverified claim; purged from all pages. |
| **"24/7 SLA Guarantees"** | **BANNED** | Impossible for early-stage team without dedicated 24h ops shift; replaced with direct WhatsApp/email support. |
| **"14-day MVP cycles"** | **BANNED** | Oversimplified promise; replaced with verified 2–4 week standard scope timeline. |
| **"0 kB Three.js" as a marketing bullet** | **BANNED** | Internal engineering metric, not a customer benefit; removed from marketing copy. |
| **Founder Names & Biographies** | **`[NEEDS-FOUNDER]`** | Withheld by founder; no placeholder names (e.g. John Doe, Alex Smith) allowed in UI. |
| **Physical Street Address** | **`[NEEDS-FOUNDER]`** | Withheld by founder; only "Uganda" is published as geographic anchor. |
| **Named Client Testimonials** | **`[NEEDS-FOUNDER]`** | None published without written founder confirmation and signed client release. |

---

## 3. Builder Verification Checklist

Before opening a pull request or submitting a Build Report, verify:
1. Does any heading, subhead, or badge mention a percentage metric not listed in Section 1? (If yes, eliminate).
2. Does any page promise unconfirmed turnaround times? (Only 2–4 weeks systems, 1–2 weeks automation permitted).
3. Does the Ownership section specify "Handed over after full payment"? (Yes, mandatory condition).
4. Are the school metrics verbatim (`207` learners, `19` staff, `20+` teachers, `1,600+` records)? (Yes, strictly accurate).
5. Are all prices indicated as custom quotations in UGX (or optional USD)? (Yes, no fake price tiers).
