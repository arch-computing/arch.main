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