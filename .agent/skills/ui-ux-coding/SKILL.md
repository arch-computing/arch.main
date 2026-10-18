---
name: ui-ux-coding
description: "Use when assessing, designing, implementing, or fixing UI/UX for the Arch Computing website, or improving frontend interfaces in this React/Vite project. Covers focused visual audits, responsive interactions, accessibility, and build verification."
---

# UI/UX Coding

Assess and improve the Arch Computing website with focused, production-minded UI changes. Use for page and section redesigns, navigation and interaction work, responsive fixes, accessibility improvements, and visual polish. Prefer the smallest coherent change that achieves the requested outcome.

## Workflow

### 1. Establish the target

- Identify the page or component, intended audience, user goal, and requested outcome.
- If the target or success criteria are materially unclear, ask a small number of specific questions; otherwise proceed using the existing interface as context.
- Treat the current app and the user's request as the source of truth. Older design notes may describe past work or another brand and should not override the live site.

### 2. Trace the existing UI

Before editing, inspect the target component, its stylesheet, its route or parent, and one nearby implementation that establishes local patterns. Start from the code that directly controls the requested behavior. Relevant anchors include `src/app/App.tsx`, `src/app/routes.tsx`, `src/app/brand.ts`, `src/app/components/`, `src/app/pages/`, and `src/styles/`.

The project is React + Vite. Reuse its existing component and styling conventions rather than assuming Tailwind or introducing a new design system. Existing dependencies include React Router, Motion, Radix UI, and Lucide React; use them where the target already follows those patterns. Avoid adding dependencies for ordinary UI work.

### 3. Assess and shape the change

- Check hierarchy, content fit, responsive layout, existing brand assets, interaction states, and accessibility in the target context.
- Keep the site's established visual language unless the request explicitly calls for a redesign. Avoid unrelated page-wide restyling.
- Choose a clear visual direction with intentional typography, color, spacing, and imagery. Use real project assets when they help users understand the content; do not add decorative visuals that compete with it.
- Make controls appropriate to their actions, with semantic elements, clear labels, keyboard access, visible focus, and useful hover/active/disabled states.
- Keep layouts stable across responsive sizes; check for clipped content, overflow, overlap, and navigation that obscures page content.
- Respect reduced-motion preferences and avoid animation that interferes with reading or interaction.

### 4. Implement narrowly

- Reuse components, tokens, assets, and interaction patterns already present in the target area.
- Keep the change close to its owning component and stylesheet; preserve existing routes and public behavior unless the request requires a change.
- Prefer meaningful responsive constraints over viewport-dependent typography or layout hacks.
- Use Lucide icons for icon-only controls where the project already uses them, and provide accessible names and tooltips when needed.
- Avoid emoji as UI icons, unnecessary nested cards, gratuitous gradients or decorative blobs, and motion that shifts layout.
- Do not invent copy, product claims, or destinations when the source content is unknown; ask or preserve existing content.

### 5. Verify the result

Run the available project build:

```bash
npm run build
```

For visible UI changes, run `npm run dev` and inspect the affected page at desktop and mobile widths when browser verification is available. Check the relevant interaction, not just the initial appearance. Fix regressions within the touched area and rerun the focused check.

Before delivery, confirm:
- [ ] The change addresses the requested user goal and stays within scope.
- [ ] The existing site's visual and implementation conventions are respected.
- [ ] Layout and text work at desktop and mobile sizes without clipping or overlap.
- [ ] Interactive controls work by keyboard and expose clear states and names.
- [ ] Motion respects reduced-motion preferences where applicable.
- [ ] `npm run build` passes; any unavailable visual checks are disclosed.

## Example prompts

- “Review the homepage UI and implement the highest-impact improvements.”
- “Make the navbar easier to use on mobile without changing the desktop design.”
- “Improve this page's visual hierarchy while keeping its current content and brand.”
- “Check this interaction for keyboard and reduced-motion issues, then fix them.”
