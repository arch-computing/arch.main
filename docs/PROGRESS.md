# PROGRESS
2026-12-12T17:36:41+03:00 | S1 | tag pre-infra-2026-12-12 + branch phase3/launch-infra created; docs/FACTS.md derived from repo (CHARTER/STATE/FACTS/REPORT-009 absent)
2026-12-12 | T1 | Recorded read-only recon (52 active routes, storage/cookie audit, zero fetch/XHR, external Google Fonts, OG/meta gaps) in docs/reports/REPORT-020.md.
2026-12-12 | T2 | Replaced Contact wizard, modal, and Support triage packet with zero-data EnquiryComposer and sanitized WhatsApp/mailto/tel/copy actions.
2026-12-12 | T3 | Removed StayInSyncSection newsletter, CookieConsentBanner, and all localStorage/sessionStorage/document.cookie usage across src/.
2026-12-12 | T4 | Rewrote Privacy, Terms, and Cookies policies for zero-data reality and FACTS.md; flagged LEGAL REVIEW REQUIRED BEFORE LAUNCH and PDPO registration status in docs/STATE.md.
2026-12-12 | T5 | Configured Cloudflare Pages (_redirects, _headers with security headers + CSP-Report-Only + X-Robots-Tag noindex, robots.txt, index.html noindex & no external fonts), wrote DEPLOY.md and LAUNCH_SWITCH.md, and deployed preview to https://preview.arch-computing.pages.dev.
2026-12-12 | T6 | Added single-source SEO (SITE_URL, per-route title/description/canonical/OG/Twitter), 7 1200x630 OG images (40-51 KB each), and FACTS-only Organization & ProfessionalService JSON-LD.
2026-12-12 | T7 | Deleted src/utils/supabaseClient.ts, utils/supabase/info.tsx, supabase/ (3 files), uninstalled @supabase/supabase-js (8 packages removed), and verified clean vite build.
