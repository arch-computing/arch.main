# RESUME — 020-launch-infra-zero-data

## Done
- **S1:** Tagged `pre-infra-2026-12-12`, branched `phase3/launch-infra`, scaffolded `docs/FACTS.md`, `docs/STATE.md`, `docs/PROGRESS.md`.
- **T1:** Recorded read-only recon in `docs/reports/REPORT-020.md`.
- **T2:** Replaced Contact wizard, modal, and Support triage packet with zero-data `EnquiryComposer` and sanitized WhatsApp/mailto/tel/copy actions.
- **T3:** Removed `StayInSyncSection`, `CookieConsentBanner`, `ui/sidebar.tsx`, and all `localStorage`/`sessionStorage`/`document.cookie` calls.
- **T4:** Rewrote Privacy, Terms, and Cookies policies for zero-data reality and `FACTS.md`; logged `LEGAL REVIEW REQUIRED BEFORE LAUNCH` and `PDPO registration status` in `docs/STATE.md`.

## In Progress
- **T5:** Cloudflare Pages config (`public/_redirects`, `public/_headers`, `public/robots.txt`, `index.html` noindex + Google Fonts removal, `docs/DEPLOY.md`, `docs/LAUNCH_SWITCH.md`). `wrangler` is authenticated (`pages:write`). Next: verify no external font CSS in `src/`, run `npm run build`, deploy preview (`npx wrangler pages deploy dist --project-name arch-computing --branch preview`), and test CSP across all routes.

## Exact Next Steps
1. Finish T5 (check `src/styles/` for external fonts, build, deploy preview, commit T5).
2. T6: Per-route SEO, OG images (`1200x630`, `<=150 KB`), `SITE_URL`, JSON-LD (`Organization` + `ProfessionalService`), commit.
3. T7: Delete Supabase client, `utils/supabase/`, `supabase/`, and `@supabase/supabase-js`, rebuild, commit.
4. T8: Full verification suite (build, axe, Lighthouse, link crawl, preview refresh, `curl -I`, Playwright PRIVACY PROOF, WhatsApp check, contact sheets).
5. T9: Update `docs/STATE.md`, `docs/FACTS.md`, `docs/reports/REPORT-020.md`, commit, and present 10-line summary.

## Key Commands
- `npm run build`
- `npx wrangler pages deploy dist --project-name arch-computing --branch preview`
