# Launch Switch Checklist (Going Public)

Pre-launch builds lock search engines out in **three places** (`X-Robots-Tag`, `robots.txt`, and `<meta name="robots">`). Remove **all three** together only after founder sign-off and legal review.

## Pre-Launch Blockers (Must Clear First)
1. Complete legal review (`docs/STATE.md`: `LEGAL REVIEW REQUIRED BEFORE LAUNCH`).
2. Confirm `PDPO registration status` and replace `[NEEDS-FOUNDER]` retention window in `src/app/components/policies.tsx`.
3. Set the final custom production domain in `SITE_URL` (`src/app/utils/seo.ts`).

## Exact Steps to Go Public
1. **`public/_headers`:**
   - Remove `X-Robots-Tag: noindex, nofollow`.
   - Once the custom domain is final and HTTPS is verified, optionally add `; includeSubDomains` to `Strict-Transport-Security`.
2. **`public/robots.txt`:**
   - Replace `Disallow: /` with:
     ```txt
     User-agent: *
     Allow: /
     ```
3. **`index.html`:**
   - Remove `<meta name="robots" content="noindex, nofollow" />`.
4. **Rebuild & Verify:**
   - Run `npm run build` and verify `curl -I` on the deployed URL shows no `X-Robots-Tag: noindex`.
5. **Deploy Production:**
   - Merge approved branch and run `npx wrangler pages deploy dist --project-name arch-computing --branch main`.
