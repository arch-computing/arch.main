# STATE — Arch Computing Marketing Website

**Branch:** `phase3/launch-infra` (from `build/master-homepage`, safety tag `pre-infra-2026-12-12`)
**Last Task:** Arch Agent Platform Unification, Alibaba-Inspired Portfolio Matrix & Right-Edge AI Assistant Dock (2026-12-17)
**Preview URL:** `https://preview.arch-computing.pages.dev` (latest immutable: `https://0b24be02.arch-computing.pages.dev`)

## Current Architecture
- **Static SPA + Live Arch Agent API Foundation:** Built with Vite (`dist/`), hosted on Cloudflare Pages (`_redirects`, `_headers`, `robots.txt`). Founder explicitly lifted the Zero-Data restriction on 2026-12-17 to enable live Arch Agent AI assistant foundation and transparent enterprise policies.
- **Zero Ad Tracking / Opt-In Assistant Storage:** Zero cookies, zero advertising pixels, zero third-party trackers. Only if a visitor actively messages the optional right-edge Arch Agent assistant (`Ask Arch`) does the browser write `arch_agent_conv_id` to `sessionStorage` and POST to `https://arch-ai-pied-psi.vercel.app/api/chat` (with grounded local fallback).
- **Flagship Product Hub (`/products/arch-agent`):** Full Arch Agent SaaS & architecture hub unified across Navbar, Hero, Platform Matrix, Services, Aura AI custom engineering (`/services/aura-ai`), and Demos.
- **Direct Visitor-Initiated Enquiries:** All contact flows (`Contact.tsx`, `ContactSection.tsx` modal, `Support.tsx` triage) format a sanitized message (<=1,500 chars) and open `https://wa.me/256762336559?text=...`, `mailto:archcomputing3@gmail.com`, `tel:+256762336559`, or clipboard copy.
- **Pre-Launch Lock Active:** `X-Robots-Tag: noindex, nofollow`, `robots.txt Disallow: /`, and `<meta name="robots" content="noindex, nofollow" />`. See `docs/LAUNCH_SWITCH.md` to go public.
- **Enforcing CSP Active:** `default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; font-src 'self'; connect-src 'self' https://arch-ai-pied-psi.vercel.app; frame-ancestors 'none'; base-uri 'self'; form-action 'self'`.

## Legal & Founder Review Flags (Required Before Launch)
- **LEGAL REVIEW REQUIRED BEFORE LAUNCH**
- **Founder Question 1:** `PDPO registration status` (not mentioned on the site).
- **Founder Question 2:** Retention window for enquiry messages (`[NEEDS-FOUNDER]` in `src/app/components/policies.tsx` Privacy Policy).
- **Founder Question 3:** Final custom production domain to replace `https://arch-computing.pages.dev` in `src/app/utils/seo.ts` (`SITE_URL`) and `index.html` JSON-LD before running `docs/LAUNCH_SWITCH.md`.

## Known Notes / Gaps
- `package.json` has no `typecheck` or `lint` script (`typescript` is not installed locally).
- Lighthouse mobile (throttled 4G): `/` **92**, `/resources/case-studies` **96**, `/contact` **97**, `/services/software-development` **87** (3 points below 90 due to sequential chunk waterfall / 3.2s LCP on `ServicePageTemplate`).
