# RESUME — 020-launch-infra-zero-data

## Done
- **S1:** Tagged `pre-infra-2026-12-12`, branched `phase3/launch-infra`.
- **T1–T4:** Recon, zero-data EnquiryComposer, removed newsletter/cookie banner/storage, rewrote legal policies (`LEGAL REVIEW REQUIRED BEFORE LAUNCH`, `PDPO registration status` logged in `docs/STATE.md`).
- **T5:** Cloudflare Pages `_redirects`, `_headers`, `robots.txt`, `index.html` noindex + Google Fonts removed, `DEPLOY.md`, `LAUNCH_SWITCH.md`, initial preview deployed (`https://preview.arch-computing.pages.dev`).
- **T6:** Single-source `SITE_URL`, per-route SEO/OG/Twitter tags, 7 `1200x630` OG images (40–51 KB), FACTS-only JSON-LD.
- **T7:** Deleted Supabase client/functions/migrations/info and `@supabase/supabase-js`.

## In Progress
- **T8:** Full verification suite (build, Playwright across all 52 routes for axe critical/serious=0 at 390 & 1440, internal link crawl, PRIVACY PROOF, CSP violation check, WhatsApp URL validation, contact sheets `390|768|1440`, Lighthouse mobile throttled 4G, preview re-deploy + `curl -I` + 5 deep-route refresh test).

## Exact Next Steps
1. Run T8 verification script and Lighthouse mobile checks.
2. Promote CSP to enforcing if 0 violations, re-deploy final preview (`npx wrangler pages deploy dist --project-name arch-computing --branch preview`), run `curl -I` and 5 deep-route refresh checks on preview URL.
3. Execute T9: update `docs/STATE.md`, `docs/FACTS.md`, `docs/reports/REPORT-020.md` with raw outputs, commit, and present 10-line summary.
