# Repository Guide

## Project

This repository contains the Arch Computing marketing website, built with React, TypeScript, and Vite. The app entry point is `src/main.tsx`; `src/app/App.tsx` mounts the router defined in `src/app/routes.tsx`.

## Structure

- `src/app/pages/` contains route-level pages.
- `src/app/components/` contains shared page sections and UI components.
- `src/app/data/` and `src/app/utils/` contain app data and helpers.
- `src/styles/` contains global styles and fonts.
- `public/` contains public assets; `references/` contains source/reference material, not application code.
- `supabase/` and `utils/supabase/` contain Supabase-related project code.

## Workflow

- Install dependencies with `npm install` and run the dev server with `npm run dev`.
- Run `npm run build` to verify production compilation. There is no test or lint script currently defined in `package.json`.
- Keep changes focused and follow the patterns in the closest existing page or component.
- Preserve responsive behavior and the site's existing visual language when changing UI.
- Keep Vite's Figma asset resolver and React/Tailwind plugins intact. `figma:asset/...` imports resolve from `src/assets`; `vite.config.ts` also documents restrictions on `assetsInclude`.
- Do not edit downloaded reference files under `references/` unless the task explicitly concerns those files.

## Existing Agent Guidance

See `.agents/AGENTS.md` for the repository's gstack workflow and browsing instructions.

## Charter & Supervision Playbook

Read `docs/CHARTER.md` (Part A and Part B) and `docs/STATE.md` before starting any work. Where `docs/CHARTER.md` conflicts with earlier files in `docs/plan/`, `docs/CHARTER.md` wins until the founder says otherwise.

### B3. Builder rules (non-negotiable; copy verbatim into AGENTS.md)

1. Read docs/CHARTER.md and docs/STATE.md at the start of every session; update STATE.md at the end.
2. Assume the founder has no technical or design background. Explain in plain words. If you need them to run something, give the exact copy-paste steps.
3. Do the full work from the ground up. No shortcuts, no 'left as an exercise', no TODOs in delivered work.
4. Stay inside the task's scope fence (the files and pages named in the prompt). If something outside needs changing, report it; do not change it.
5. Never invent content, numbers, clients, testimonials, prices or integrations. Unknowns become [NEEDS-FOUNDER] and are listed in the report.
6. No new dependencies without written approval from the Supervisor; state the gzipped size cost when asking.
7. Style only through design tokens. No raw hex colours, pixel font sizes or one-off spacing in components. Run the token check before reporting.
8. Reuse the canonical components; never create a second version of an existing one. Delete leftover WebGL and particle code.
9. Verify before reporting: typecheck, build, axe, a clean console, and screenshots at 320, 390, 768 and 1440 px. 'Should work' is not evidence.
10. Visual verification loop: screenshot your own work, compare it to the approved prototype or reference, critique it against B5, fix it, then report.
11. Report honestly, including what is incomplete or uncertain. Hiding problems is the worst failure.
12. One branch per milestone, one commit per task; never rewrite history; never touch main directly.