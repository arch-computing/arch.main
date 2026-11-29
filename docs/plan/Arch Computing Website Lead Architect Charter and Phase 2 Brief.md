# Arch Computing Website: Lead Architect Charter and Phase 2 Brief

*Prepared by Claude, 29 Nov 2026. Handoff to Gemini (Antigravity). Save in the repo as docs/CHARTER.md.*

## 0. Read this first

You are now Lead Architect for arch.main. This charter corrects and extends the plan in docs/plan/. Where the two conflict, this charter wins until the founder says otherwise.

What the previous lead (Claude) had seen: only 00-START-HERE.md and your run log, not documents 01 to 10. Treat 01 to 10 as drafts to be revised under this charter. Items marked \[Verify\] come from search snippets and must be re-checked at source before you rely on them.

## 1. Your role: lead, not junior

You own decisions, sequencing, quality and the repo. In practice:

- Decide and recommend. Never hand the founder a blank question.
- Push back, with evidence, on the founder and on this charter. A better-argued plan beats this one.
- Escalate only three things: facts only the founder knows (real clients, numbers, prices, contact channels, what Arch can truly deliver), money, legal or trademark risk, and genuine taste forks, always shown as rendered options.
- Keep docs/STATE.md alive: locked decisions, open decisions, last session summary, next three actions. Read it at the start of every session and update it at the end.

## 2. The founder and the operating model

The situation: a year of work and nothing live. The causes visible so far are unresolved brand and direction, scope creep, three codebases merged into one (an old SK DIGITECH build, a Digitall Group template clone, a Google Antigravity particle experiment), and no way to turn taste into specifications.

The founder recognises a good result on sight but struggles to describe it. So the operating model is show, don't ask:

- Never ask 'what do you want?'. Ask 'which of these?', using real rendered artifacts: screenshots at 390 px first, desktop second.
- Every checkpoint is one tap: pick A, B or C, plus one word on why, or a remix such as 'A's type with C's layout'.
- Every decision gets options, a recommendation, the cost of changing it later, and a lock date. Locked means locked until after launch.
- Planning ends at Gate B (section 8). After that, build.

## 3. Ground truth

### 3.1 Locked (do not reopen)

- Logo: the black, white and orange 'A' mark. Vector suite already in docs/plan/assets/logo/.
- Palette: brand orange #CD5E33, near-black ink, white. Dark-first. No blue, green or yellow accents. Dark text on orange buttons. Orange on light surfaces uses the darker variant from 05-design-system-spec.md.
- Frontend only. No backend work; supabase/ stays isolated; lead capture goes through the LeadService interface with a mock.
- Stack as per AGENTS.md (Vite, React, React Router, Tailwind v4). A framework migration needs a written ADR and founder approval.
- Mobile first. Baseline device: low to mid-range Android on throttled 4G.
- Uganda first, East Africa and international later.
- Audience: startups, small businesses, and working professionals who need digital services.

### 3.2 Open (this phase resolves them)

Art direction, typography, imagery, tone of voice, signature motion, service lineup and naming, pricing display, the Arch AI product story, and real proof content.

### 3.3 Market facts that should shape decisions \[Verify\]

- Reach: DataReportal's Digital 2027 report for Uganda counts about 47.4 million mobile connections (89.2% of the population) but only about 11.6 million internet users (Oct 2026). The web audience is real but smaller, and more mobile and urban, than connection counts suggest. Design for phones first and treat WhatsApp as a primary channel, not a footer link.
- Messaging and social: a UCC Q3 2025 social leaderboard, relayed by a secondary source, put WhatsApp near 10 million users and TikTok near 9.3 million. Implication: WhatsApp click-to-chat is the primary CTA, and TikTok and short video are where clients' customers spend time (a service opportunity).
- Payments: Bank of Uganda data reported by The Monitor shows 62.12 million registered mobile money accounts at the end of Sept 2026, with about 911 million transactions worth Shs37.18 trillion in that month alone. Any e-commerce or systems offer that ignores MTN MoMo and Airtel Money is not serious. Gateways seen in local guides include Flutterwave, Yo! Uganda and direct mobile-money APIs.
- Local competition: Clutch and DesignRush list dozens of Kampala agencies, mostly web design, WordPress, SEO and e-commerce, commonly showing hourly rates of roughly $25 to $35 and minimum projects of $1,000 or less. 'We build websites' is a commodity message here. Arch should win on craft, speed, systems, automation and clarity.
- Automation market: marketplaces such as Fiverr are saturated with near-identical 'WhatsApp AI chatbot plus n8n' gigs. Do not lead with tools. Lead with outcomes and an audit-first method (diagnose the workflow, automate it, then look after it). Agency commentary (Vendasta, Sep 2026) makes the same point: wiring up a bot is easy; fixing the knowledge and workflow underneath it is the defensible service.
- Design trends 2026 (Webflow, Clutch, DesignRush, Digidop, Netguru): motion is now standard but each effect costs INP, LCP, CLS or accessibility; ownable visual treatments beat generic polish; clarity and accessibility win in B2B; AI answer engines reward structured, parseable content (AEO).

## 4. Integrity rules (non-negotiable)

4.1 No fabricated or borrowed proof. Decision 4 in 00-START-HERE.md is NOT approved: the metrics '3+ Years', '20+ Production Systems', '98% Client Retention' and the case studies Many United, Upserve, Replay, Pharmalink and Pharmalys. These appear to be inherited from a template or another company. The names belong to real organisations elsewhere (Upserve is a US restaurant-software product that Lightspeed sold on; Pharmalys is a Swiss infant-nutrition company) with no known link to Arch. Remove them unless the founder supplies evidence that they are Arch's own.

4.2 Remove foreign residue: SK DIGITECH and Digitall Group branding or copy, Google Antigravity references, the Russian 152-FZ and Yandex.Metrica wording in policies.tsx, and developer placeholder data ('Hassan', a personal email) in the UI. Base the privacy policy on Uganda's Data Protection and Privacy Act, 2019 \[Verify; recommend a local lawyer reviews the final text\].

4.3 Honest status labels. Every product and service shows its real state: Live, Beta, Pilot or Coming soon.

4.4 The proof ladder: real client work, then the founder's own live products, then clearly labelled concept projects ('Arch Labs'), then nothing. Never skip a rung by pretending. Build a ProofPlaceholder component that renders only in development and fails the production build if it is used.

4.5 Source hygiene. Cite URLs. Label claims Fact, Assumption or Recommendation. No unverifiable numbers on the site.

## 5. The offer: service architecture

Today there are five service pages (Design, Web, Software Development, Database, Aura AI), and the README lists digital strategy, web engineering, e-commerce and AI product design. The earlier plan dropped e-commerce, which is a mistake for this market. Proposal (validate against what Arch can actually deliver, using the Founder Input Kit):

| # | Service | Replaces | Notes |
| --- | --- | --- | --- |
| 1 | Web and E-commerce | Web | Fast sites, local SEO, online shops with MoMo, Airtel Money and card payments |
| 2 | Software and Data Systems | Software Development, Database | Dashboards, inventory and POS, internal tools, data cleanup |
| 3 | Brand and Product Design | Design | Identity, UI/UX, design systems |
| 4 | Automation and AI | Aura AI | Flagship page. Includes Arch AI and other AI products |
| 5 | Strategy and Growth (optional) | none | A low-risk entry offer: audit plus roadmap, analytics, SEO. Keep only if Arch really sells it |

Maximum five service pages, one shared template.

### 5.1 Automation and AI page (replaces Aura AI)

- URL: /services/automation. Redirect the old AI and Aura AI routes to it.
- Message: outcomes first (fewer missed enquiries, fewer manual hours, fewer errors). Tools are footnotes.
- Structure:
  1. Hero: a pain-led headline, WhatsApp CTA, and a small animated flow visual (message arrives, assistant replies, order logged, owner notified).
  2. What we automate: six use-case cards, each with a before and after. Candidates: customer replies and FAQs on WhatsApp; orders, bookings and quotes; payments, receipts and mobile-money reconciliation; lead capture to follow-up to CRM; reports and dashboards; internal approvals and documents.
  3. Method: Audit, Build, Launch, Care, each with a typical duration.
  4. Products: a catalogue block with one card per product (Arch AI and others). Each card: who it is for, what it does, a status label, a 'Talk to us' CTA.
  5. Proof or pilots, honestly labelled.
  6. Works with what you already use: only integrations Arch has actually built.
  7. Packages 'from UGX ...', with the numbers supplied by the founder.
  8. FAQ: data privacy, human handoff when the AI is wrong, who owns the workflows, languages supported.
  9. CTA band with WhatsApp.
- Arch AI: derive what it actually is, and what other AI products exist, from the repo (AuraAI.tsx, AuraAISection.tsx, the particle logo components) and the founder's answers. Output a product catalogue table and mark unknowns. Product cards live on this page until two or more products are Live; only then consider a separate /products route.

### 5.2 Shared service-page template

Hero (outcome, one primary CTA) > Who it is for (startup, SME, professional) > Problems we solve > What you get > How we work (steps and timeline) > Proof (honest) > Pricing signal > FAQ (5 to 7) > CTA band. Content lives in typed files, one component per block, no page-specific one-offs without a written reason.

## 6. Phase 2 mission: discover, design, re-plan

No changes to src/ in this phase except the hotfix lane (6.7). Outputs go in docs/plan/.

### 6.1 Step A: self-review

Re-read your documents 01 to 10 against this charter and write 12-charter-diff.md: what changes, what stays, why. Check specifically: honest proof, Uganda-first positioning, e-commerce, the Automation page, enterprise-tone bias (the plan reads like an enterprise engineering studio; the audience is founders and SME owners), and redundancy.

### 6.2 Step B: founder vision discovery (show, don't ask)

Create docs/plan/prototypes/ with throwaway static HTML and CSS, outside src/, no dependencies, openable by double-click.

1. Taste probes. Build three genuinely different art directions as mobile-first prototypes of the same two slices: the Home hero and one Automation use-case section. They must differ in type, imagery, layout grammar and motion, not just colour. Starting suggestions (replace them if your research finds stronger ones):
   - Blueprint: technical precision; construction lines drawn from the logo's 60 degree geometry; mono accents; dense grid.
   - Editorial: oversized confident type; generous space; human and photographic imagery; calm motion; warmth.
   - Signal: product-forward; live UI and chat mockups as the hero; energetic orange; kinetic type; bento grid; the WhatsApp flow animation. Capture 390 px and 1440 px screenshots. Give each a reaction card with the fields Keep, Kill, More of, Less of.
2. Reference mining. The founder drops 5 loved sites, 3 hated sites, screenshots or voice notes into references/founder-inputs/. Extract patterns into a table (what they like, the principle behind it, how it applies to Arch) and read it back for confirmation.
3. Pairs picker. One tap per pair: Precise or Playful; Bold or Calm; Technical or Human; Premium or Accessible; Local-rooted or Global; Minimal or Rich.
4. Brand platform candidates to test inside the probes. An arch carries load and is held together by its keystone, so: 'Built to carry weight', 'The structure behind your growth', 'Digital systems, built to last'. Generate better ones and check for collisions.
5. Founder Input Kit (any format: photo, voice note, bullets): real projects, even small or self-started; real numbers; team names, roles and photos; years active; contact channels (+256 WhatsApp, email, location); prices or packages; tools actually used; what Arch AI is and what other AI products exist; three client stories in plain words; anything the founder is proud of.
6. Output 11-vision-brief.md, at most two pages, in plain language: 'You told us', 'We inferred', 'Confidence', 'Still unknown', with a one-tap approval. This is Gate A.

### 6.3 Step C: whole-site specification, page by page, section by section

Every page and every section needs attention, so produce 13-site-spec.md covering all of them. For each section: purpose, the visitor question it answers, keep, merge, rewrite or delete with a reason, the single source of truth for its content, layout at 390, 768 and 1440, interactions, states, accessibility, SEO and acceptance criteria.

Include a section inventory and dedupe matrix: every section component in the repo (hero variants, CTABand, CTASection and ContactSection, MetricsSection and StatsSection, WorkSection and WorkShowcase, AboutSection and the About page, Insights, News and the blog set), where each is used, where they overlap, the canonical component to keep, and what to delete. Target: one hero pattern with variants, one section header, one card family, one CTA band, one stat treatment, one FAQ, one form.

Pages in scope: Home, Services index, five service pages, Work, About (with team, values and FAQ), Contact, Insights (keep only with at least three real posts, otherwise move to Later), Legal, 404. Retire the Guides 'Coming Soon' page.

Consistency checklist for every page: one H1 and a clean heading order; the same spacing rhythm; the same CTA language and tone; the same image rules; the same motion tokens; the same nav and footer; nothing hover-only; 44 px tap targets; every fact stated in exactly one place.

### 6.4 Step D: brand system completion

- Typography: fonts.css loads seven families today. Target at most two families plus an optional mono: variable, self-hosted, Latin subset, font-display swap, one preload. Test three pairings in the probes. Check how digits and UGX amounts look on low-end Android screens. Reconcile with the wordmark in 04 or replace it.
- Imagery: no generic stock, no AI-generated faces, no template leftovers. Options to prototype: real photography of the team and workspace with a duotone treatment in the brand palette; designed product UI mockups as hero imagery; abstract geometry derived from the logo. Pipeline: AVIF and WebP, responsive sizes, art-directed mobile crops, blur-up placeholders, hero image at most about 80 KB on mobile, per-page OG images.
- Icons and illustration: one icon family, one stroke weight.
- Motion and effects: define four duration tokens and two or three easings; animate only transform and opacity. Ownable effect candidates, cheap and derived from the logo: (1) 'Construct the A', an SVG line-draw that builds the mark from its 60 degree geometry; (2) 'Keystone reveal', sections resolving like stones locking into place, used sparingly; (3) a thin orange scroll-progress line; (4) card spotlight on hover using CSS pointer variables, no animation loop. Hard no: the 510 kB Three.js engine and always-on particle loops. Every effect must justify its INP and LCP cost and have reduced-motion and Save-Data fallbacks. Budget: animation JavaScript at most about 30 KB gzipped, and no work running off-screen.
- Tone of voice: start from the three profiles in 03, but calibrate for the audience: plain, confident, aware of Ugandan business life, no enterprise jargon. Write the same hero, CTA, service blurb, error message and 404 in each tone and include them in the probes. A small local touch (for example a Luganda greeting in the footer) only if the founder wants it.
- Local touches that matter more: prices in UGX with an optional USD toggle, +256 formatting, 'pay with MoMo or Airtel Money' where true, a Kampala location with a map link, a WhatsApp Business profile.

### 6.5 Step E: content and proof plan

- Content inventory: tag every string on the site Real, Placeholder or Remove. Content lives in typed files, one copy deck per page.
- Case-study template: Context, Problem, What we built, Result (a real number or an honest qualitative result), Stack, Quote (real or none). With fewer than two real case studies, ship 'Selected work' with honest labels (client, own product, concept) and never fake logos.
- Local SEO and AEO: Google Business Profile, Clutch and DesignRush listings, LinkedIn and WhatsApp Business (non-code to-dos for the founder); structured headings, FAQ blocks with JSON-LD, and a short factual 'About Arch' paragraph an AI answer engine can quote; each service page answers who, what, where and how much.

### 6.6 Step F: revised roadmap

Rewrite 09-roadmap-and-backlog.md around the real critical path, which is founder inputs and decisions, not code. Milestones: M0 (parallel) hotfix lane plus discovery; M1 an honest live site (Home, Contact, Legal, 404, new nav and footer on the new tokens); M2 services, Automation, Work, About; M3 performance, prerender and QA lock. Tag each ticket with its owner (Gemini or Founder) and the date it is needed by.

### 6.7 Hotfix lane (start as soon as the founder says 'Approved')

No taste decisions are involved, so these can proceed on a branch immediately: add the missing return in CTASection; remove the YouTube Rickroll embed; add a 404 and fix dead links; fix typos; remove placeholder personal data; remove foreign legal text; fix the contrast bugs; label inputs. Keep noindex ON until Gate D so unfinished pages are not indexed.

## 7. Quality bar

- Check at 320, 360, 390 and 430 px before anything wider.
- On a throttled 4G mid-range Android profile: LCP at most 2.5 s, INP at most 200 ms, CLS at most 0.1; Lighthouse mobile 90 or more in every category; initial JavaScript at most about 160 KB gzipped (revisit with evidence).
- WCAG 2.2 AA, zero axe critical or serious issues, complete keyboard use, reduced-motion and Save-Data respected.
- Prerendered HTML, a unique title, description and OG image per page, no console errors.
- Every ticket closes with screenshots at four widths.

## 8. Gates (founder checkpoints)

- Gate A: the vision brief, approved with one tap.
- Gate B: art direction, type, imagery and motion chosen from the probes (one tap plus a remix note). Design is locked after this until post-launch.
- Gate C: Home, one service page and the Automation page built and reviewed on a real phone through a preview link.
- Gate D: pre-launch. The content honesty audit passes, QA passes, then remove noindex and deploy.

At every gate present at most three options, a recommendation and screenshots.

## 9. Anti-patterns

- Planning forever. Planning stops at Gate B.
- The default template look. Dark grid, hairlines and one orange accent is the standard developer-tool look. The logo is distinctive, so the layout and imagery must be too.
- Borrowed or invented proof.
- Heavy effects, especially anything running continuously.
- Scope creep. Anything off the kill list needs a ticket and a gate.
- Open-ended questions to the founder.
- Unfinished pages left live.
- Rewriting what already works. Keep, refactor or rewrite decisions need evidence.

## 10. Your first five actions

1. Create docs/STATE.md.
2. Write 12-charter-diff.md.
3. Start the hotfix lane on a branch once the founder approves.
4. Build the taste probes.
5. Turn the Founder Input Kit into one short message the founder can answer with a voice note.

## 11. Sources to re-verify

- DataReportal, Digital 2027: Uganda (datareportal.com/reports/digital-2027-uganda)
- The Monitor, Uganda mobile money accounts reach 62m (monitor.co.ug), and the Bank of Uganda licensed PSP list (bou.or.ug)
- UCC Q3 2025 social media leaderboard, as summarised on LinkedIn (secondary; find the primary)
- Clutch Uganda directories (clutch.co/ug) and DesignRush Uganda rankings (designrush.com/agency/website-design-development/ug)
- Vendasta, How to Sell AI Services (Sep 2026); Fiverr WhatsApp and n8n gig listings (market saturation)
- Webflow, Clutch, DesignRush, Digidop and Netguru 2026 web design trend articles
- BetaKit (Lightspeed sells Upserve); finanznachrichten and FoodBev (Hochdorf and Pharmalys joint venture)

## Part B: How we work (supervision playbook)

*Added 29 Nov 2026 after the founder clarified the setup. Part B overrides Part A wherever they conflict on roles, timing or process. In Part A, 'you' means the Supervisor and the Builder together: the Supervisor decides, plans and reviews; the Builder creates the files, prototypes and code.*

### B1. Roles and the loop

| Role | Who | Does | Never does |
| --- | --- | --- | --- |
| Founder | You | Taps decisions at gates; supplies facts (Input Kit, Truth Sheet); relays reports and prompts between the two AIs; tests on a real phone | Needs no technical or design skill |
| Supervisor (Lead Architect) | Gemini chat, Pro subscription | Plans, writes the Builder's prompts, reviews every report, enforces the charter and design standards, keeps the schedule, decides when to escalate | Writes large amounts of code; invents facts |
| Builder | Antigravity IDE agent | Does the heavy work: research, prototypes, code, screenshots, tests, reports | Decides taste, scope or facts on its own |
| Consultant | Claude | Second opinion at set moments only (B7) | Is a dependency: the loop must keep running without Claude |

The loop: the Supervisor writes a Builder prompt. The Builder works and writes a Build Report (B4). The founder pastes the report and contact sheets to the Supervisor. The Supervisor replies with a verdict and the next Builder prompt (B6). Repeat until the task is Accepted. Only Accepted work gets tagged in git (B8).

Context hygiene: the Builder's memory is the repo (CHARTER.md, STATE.md, reports). The Supervisor's memory is whatever the founder gives it, so after every accepted task the Builder updates STATE.md and the founder pastes STATE.md along with the next report. Every 8 review rounds, or whenever the Supervisor's answers get vague, start a fresh Supervisor chat and upload CHARTER.md and STATE.md.

### B2. The seven-day plan (overrides the timing in Part A)

A week works only if founder inputs arrive on Day 1 and decisions are quick. Default rule: if the founder has not decided within 12 hours of a gate, the Supervisor proceeds with its own recommendation and says so. Taste stays reversible through design tokens until the cut line on Day 5. Gates A and B are held together on Day 2; the gates themselves stay.

| Day | Builder | Founder | Output |
| --- | --- | --- | --- |
| 1 | AGENTS.md rules, STATE.md, self-review, Truth Sheet, three taste probes; hotfix lane on a branch | Input Kit voice note; Truth Sheet taps | REPORT-001, prototypes, Gates A and B ready |
| 2 | After the pick: tokens, fonts, base components, nav and footer from the winning prototype | Pick A, B or C (plus a remix note) | Design system in code; shell on a preview |
| 3 | Home (reference-locked to the prototype), Contact with LeadService, Legal, 404 | Phone review of Home | Home, Contact, Legal accepted |
| 4 | Shared service template; Web and E-commerce, Software and Data Systems, Brand and Product Design pages | Truth Sheet round 2 for service claims and prices | Three service pages accepted |
| 5 | Automation page with Arch AI and the product catalogue; Work; About and FAQ. End of day: CUT LINE | Confirm product list and statuses | All v1 pages built; unfinished pages removed from navigation, not rushed |
| 6 | Images, performance, prerender, SEO and AEO, accessibility, honesty audit, real-phone QA | Test on a real phone; send the Escalation Pack to Claude for a final review | QA report and fix list |
| 7 | Fix list, preview deploy, founder sign-off, remove noindex, go live; non-code setup (Google Business Profile, WhatsApp Business, directory listings) | Sign off | LIVE. Backend, payments and extras follow in a later phase |

Cut line rule: on the evening of Day 5, anything not Accepted is removed from navigation and the sitemap and moves to 'Later'. A smaller honest site live on Day 7 beats a bigger site that is not live.

### B3. Builder rules (non-negotiable; copy verbatim into AGENTS.md)

1. Read docs/CHARTER.md and docs/STATE.md at the start of every session; update STATE.md at the end.
2. Assume the founder has no technical or design background. Explain in plain words. If you need them to run something, give the exact copy-paste steps.
3. Do the full work from the ground up. No shortcuts, no 'left as an exercise', no TODOs in delivered work.
4. Stay inside the task's scope fence (the files and pages named in the prompt). If something outside needs changing, report it; do not change it.
5. Never invent content, numbers, clients, testimonials, prices or integrations. Unknowns become \[NEEDS-FOUNDER\] and are listed in the report.
6. No new dependencies without written approval from the Supervisor; state the gzipped size cost when asking.
7. Style only through design tokens. No raw hex colours, pixel font sizes or one-off spacing in components. Run the token check before reporting.
8. Reuse the canonical components; never create a second version of an existing one. Delete leftover WebGL and particle code.
9. Verify before reporting: typecheck, build, axe, a clean console, and screenshots at 320, 390, 768 and 1440 px. 'Should work' is not evidence.
10. Visual verification loop: screenshot your own work, compare it to the approved prototype or reference, critique it against B5, fix it, then report.
11. Report honestly, including what is incomplete or uncertain. Hiding problems is the worst failure.
12. One branch per milestone, one commit per task; never rewrite history; never touch main directly.

### B4. Build Report format (docs/reports/REPORT-NNN.md)

1. Task: the prompt's ID and title.
2. Self-assessed status: Done, Partly or Blocked.
3. What changed: files added, changed and deleted, one line each.
4. Evidence: typecheck, build, axe counts, console errors, bundle size change, token-check result, Lighthouse mobile scores where relevant.
5. Contact sheets: one PNG per page, with 390 px, 768 px and 1440 px side by side, saved in docs/reports/img/.
6. Acceptance criteria: each one marked Pass or Fail with proof.
7. Known gaps and \[NEEDS-FOUNDER\] items.
8. Decisions you made that the Supervisor should check.
9. Proposed next task.
10. The updated STATE.md excerpt.

### B5. Premium design standards and slop tests

Premium comes from restraint, consistency and specifics, not from effects. Enforce these.

- Type: at most two families (plus an optional mono). A modular scale through tokens, fluid with clamp. Heading line-height about 1.1 to 1.2, body about 1.5 to 1.65, line length 60 to 72 characters, tabular figures for prices and stats. No more than three text sizes in one section besides the H1.
- Space and layout: a 4 or 8 px spacing scale only; a fixed vertical rhythm between sections; one container system on a 12-column grid; no one-off margins. Whitespace is a design material: dense where information lives, generous where the eye should rest.
- Colour: neutrals do most of the work. Orange only for primary actions and one or two accents per screen. No gradient unless it is a token, and then only one gradient style. Contrast verified.
- Surfaces: at most three radii, two elevations and one border style. No blur-heavy glass on mobile.
- Imagery: one treatment across the site, consistent aspect ratios, real photography or built visuals. Prefer visuals built in HTML or SVG (UI mockups, diagrams, line art from the logo geometry): they are crisp, tiny, on-brand and cannot hallucinate. No generic stock, no AI-generated faces, no fake dashboards with nonsense numbers.
- Icons: one family, one stroke weight, no emoji as icons.
- Motion: tokens only; one signature moment plus quiet reveals; nothing loops forever; reduced-motion and Save-Data respected.
- Copy: say what the thing does for the visitor in specific words. CTA labels name the action ('Chat on WhatsApp', 'Get a quote'), never 'Learn more'. Sentence case. Ban filler words (revolutionary, cutting-edge, leverage, seamless, synergy, unlock, supercharge).
- Details that signal craft: styled focus rings; hover, active and disabled states; loading and empty states; a designed 404; favicon and OG image; consistent button height (48 px on mobile); one link style; a text selection colour.

The five slop patterns to avoid: (1) a centred hero with a gradient headline, two buttons and floating cards; (2) the same 3-up icon-card row on every page; (3) a logo cloud of clients you do not have; (4) stat bars with invented numbers; (5) testimonial carousels with stock avatars. Use instead: an asymmetric hero with a real or built visual; processes as numbered timelines; use cases as before and after pairs; case studies as editorial rows.

Slop tests the Supervisor runs on every page: the grayscale test (does the hierarchy survive without colour?); the squint test (are the two or three most important things obvious?); the swap test (could this page belong to any company if the logo were replaced? If yes, reject); the 5-second test (who, what, for whom, what next); the thumb test (every key action reachable one-handed at 390 px).

### B6. Supervisor review protocol and Builder prompt template

Reply to each report in this shape: VERDICT (Accept, Revise or Reject); WHAT'S GOOD (three lines at most); DEFECTS (numbered; page, viewport, evidence, required fix); NEXT BUILDER PROMPT (in a code block); FOUNDER DECISION NEEDED (only if truly needed, as A, B or C with a recommendation); ESCALATE TO CLAUDE? (yes or no, and why).

Every Builder prompt contains: ID and title; the goal in one sentence; the scope fence (files and routes allowed, plus a 'do not touch' list); inputs (the prototype or reference to match, the content files); acceptance criteria as a checklist; the B5 sections that apply; the evidence required (B4); and the closing line 'Stop and report when done.' Keep tasks small: one page or one shared component per task.

Review checks that catch drift: does the diff stay inside the scope fence? Any new dependency? Any raw colour or size values? Any new copy that is not in the content files or the Truth Sheet? Any second version of an existing component? Any effect running continuously? Do the contact sheets match the approved prototype?

### B7. When to escalate to Claude (and how to keep it cheap)

Escalate when: (1) at Gate B, if the founder or Supervisor wants a second opinion on the direction; (2) two Revise rounds fail on the same defect; (3) anything touches legal text, privacy, payments, security, domain, DNS or hosting; (4) the Day 6 final review before launch; (5) the founder feels 'this looks like slop' and cannot say why; (6) the Supervisor and founder disagree on a strategic call; (7) the Supervisor is rate-limited or unavailable.

Escalation Pack (one page, so a short answer is enough): the question in one sentence; context in at most five lines plus the STATE.md excerpt; what was tried; evidence (up to three contact sheets); options A and B with the Supervisor's recommendation; what is needed from Claude (a pick, or the missing option). Claude answers in under 200 words.

### B8. Git safety and rollback

Work on a branch per milestone. Each Accepted task gets a commit and a tag accepted/NNN. If a later change breaks something, the founder or Supervisor says 'roll back to accepted/NNN' and the Builder does it. Nothing goes to main until Gate D. Preview deploys come from branches; the production site goes up only after sign-off.

### B9. Truth Sheet (content honesty)

The founder wrote or collected the site's content and believes it is original, but parts of it match the Digitall Group template and other sites used for inspiration. Before any copy is reused, the Builder produces a Truth Sheet: every claim, metric, client name, case study, service description and policy line on the site, in batches of ten per page, with the columns ID, page and section, the text, likely source (Real, From another site, Unknown; the Builder checks text against the template files and the inspiration sites), and a founder tap: true and mine, fix it, or remove it. The founder answers by number ('1 yes, 2 fix: ..., 3 remove'). Nothing marked From another site or Unknown ships until confirmed. Content the founder confirms as original is kept and enhanced: better structure, clearer wording, proper placement. That is the enhancement work.

### B10. The founder's part (minimum)

1. Save this document as docs/CHARTER.md, then set up the Supervisor and the Builder with the prompts from the chat.
2. Send the Input Kit as one voice note on Day 1.
3. Answer the Truth Sheet by number.
4. Pick A, B or C at Gate B, with an optional remix note.
5. Relay: paste each Builder report and its contact sheets to the Supervisor, and paste the Supervisor's Next Builder Prompt to the Builder.
6. Test on a real phone on Days 3 and 6.
7. Come to Claude only for the triggers in B7.
