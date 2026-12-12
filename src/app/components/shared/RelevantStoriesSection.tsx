import { Link } from "react-router";
import { ArrowRight, Compass, Layers, PenTool, Sparkles } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { DomainThemeKey, getDomainTheme } from "../../data/domainThemes";
import { MobileSnapDots, useMobileSnapCarousel } from "./InteractiveFeatureCards";

export interface RelevantStoryItem {
  eyebrow: string;
  title: string;
  body: string;
  role: string;
  discipline: string;
  metricTag?: string;
  href?: string;
  linkLabel?: string;
  icon?: LucideIcon;
}

const STORIES_BY_THEME: Partial<Record<DomainThemeKey, RelevantStoryItem[]>> = {
  design: [
    {
      eyebrow: "BILINGUAL TYPOGRAPHY & PRINT",
      title: "Dual English LTR & Arabic RTL report card hierarchy built straight into design tokens.",
      body: "Instead of maintaining separate manual templates per language stream, we mapped a single printable report-card grid supporting seamless Latin LTR and Arabic RTL alignment for over 20 teachers and 207 learners.",
      role: "Product Design & Frontend Engineering",
      discipline: "Design Systems · PDF Spec",
      metricTag: "1,600+ marks rendered",
      href: "/demos/academic-control-room",
      linkLabel: "Inspect live report view",
      icon: PenTool,
    },
    {
      eyebrow: "390PX MOBILE ERGONOMICS",
      title: "Designing MTN MoMo & Airtel Money checkout around thumb reach on entry-level phones.",
      body: "In Uganda, most buyers check out over 3G/4G on compact mobile screens. We eliminated multi-step address clutter in favor of single-screen reference verification and instant confirmation states.",
      role: "UX Architecture",
      discipline: "Mobile Commerce · 390px UI",
      href: "/demos/commerce-pos-momo",
      linkLabel: "Try MoMo checkout flow",
      icon: Sparkles,
    },
    {
      eyebrow: "ZERO DESIGN-TO-CODE DRIFT",
      title: "Shipping editable Design Files mapped 1-to-1 with CSS custom properties.",
      body: "Every typography ramp, surface token polarity (Pure White, Whisper, Obsidian), and interactive Focus/Disabled state transfers cleanly into production React components with zero translation guesswork.",
      role: "Brand & System Architect",
      discipline: "Tokens & Source Ownership",
      href: "/services/design/design-systems",
      linkLabel: "Inspect token specs",
      icon: Layers,
    },
    {
      eyebrow: "TASK-FIRST INTERNAL TOOLS",
      title: "Decluttering dense operational registers so new counter staff commit fewer entry errors.",
      body: "Moving from crowded spreadsheets to role-scoped action screens—showing Reception only scheduling while reserving clinical or financial fields behind strict permissions.",
      role: "Interaction Design",
      discipline: "Role-Scoped Workflows",
      href: "/demos/clinic-patient-ops",
      linkLabel: "Launch clinic sandbox",
      icon: Compass,
    },
  ],
  ai: [
    {
      eyebrow: "READ-ONLY GROUNDING",
      title: "Wrapping natural-language manager queries in PostgreSQL SELECT-only reporting views.",
      body: "Rather than giving language models broad database credentials, Aura AI (Beta) executes queries strictly through read-only views with explicit row caps and parameter logging.",
      role: "AI Systems Architecture",
      discipline: "Aura AI Governance",
      href: "/services/aura-ai/rag-knowledge-systems",
      linkLabel: "Inspect SQL guardrails",
      icon: Layers,
    },
    {
      eyebrow: "HUMAN-IN-THE-LOOP ROUTING",
      title: "Queueing drafted WhatsApp fee & booking responses for fast staff approval.",
      body: "Incoming enquiries are classified and matched against business records automatically, while sensitive financial or policy replies pause in the review queue for one-tap human sign-off.",
      role: "Workflow Engineering",
      discipline: "WhatsApp Triage",
      href: "/demos/aura-ai-control-tower",
      linkLabel: "Open Control Tower demo",
      icon: Sparkles,
    },
    {
      eyebrow: "DETERMINISTIC AUDIT LOGS",
      title: "Tracing every automated extraction step from incoming message to CRM payload.",
      body: "Operators inspect the source input, redaction mask, structured JSON fields, and fallback trigger on one screen so nothing runs as an unexplainable black box.",
      role: "Platform Operations",
      discipline: "Auditability · 1–2 Weeks",
      href: "/services/aura-ai/ai-governance-security",
      linkLabel: "View governance controls",
      icon: Compass,
    },
  ],
  data: [
    {
      eyebrow: "OFFLINE-FIRST INDEXEDDB SYNC",
      title: "Protecting term marks entry through intermittent Wi-Fi and campus power cuts.",
      body: "When connectivity drops mid-entry, records write deterministically to browser IndexedDB with conflict-safe timestamps and flush cleanly in sequence once signal returns.",
      role: "Database & Sync Engineering",
      discipline: "Offline Resilience",
      href: "/resources/case-studies",
      linkLabel: "Read case architecture",
      icon: Layers,
    },
    {
      eyebrow: "ROW-LEVEL ISOLATION",
      title: "Enforcing teacher, bursar, and principal boundaries inside PostgreSQL policies.",
      body: "Access checks live inside the database engine rather than relying solely on frontend hiding—preventing cross-cohort leaks or unauthorized mark edits.",
      role: "Schema Security",
      discipline: "PostgreSQL RLS",
      href: "/services/database",
      linkLabel: "Test RLS policy explorer",
      icon: Compass,
    },
    {
      eyebrow: "SPREADSHEET NORMALIZATION",
      title: "Cleaning inconsistent E.164 phone numbers and duplicate rows before go-live cutover.",
      body: "Automated migration scripts validate totals, flag malformed Uganda mobile prefixes (+256), and reconcile row counts against legacy workbooks before teams switch over.",
      role: "Migration Engineering",
      discipline: "Zero-Loss Cutover",
      href: "/services/database/legacy-data-migration",
      linkLabel: "Inspect cleanup pipeline",
      icon: Sparkles,
    },
  ],
  web: [
    {
      eyebrow: "MTN MOMO & AIRTEL CHECKOUT",
      title: "Designing instant UGX & USD payment flows that convert on mobile connections.",
      body: "Server-verified webhooks reconcile mobile money transaction references cleanly with customer receipts and order dashboards so operators never manually match screenshots.",
      role: "Commerce Engineering",
      discipline: "Storefronts & Gateways",
      href: "/demos/commerce-pos-momo",
      linkLabel: "Test store & MoMo demo",
      icon: Sparkles,
    },
    {
      eyebrow: "PERFORMANCE BUDGETING",
      title: "Keeping marketing and catalogue bundles lean so pages stay snappy on 3G/4G mobile.",
      body: "Code splitting lazy route chunks, optimizing SVG graphics, and enforcing clean font subsets keep interaction responsiveness fast for Ugandan and international buyers alike.",
      role: "Frontend Performance",
      discipline: "Core Web Vitals",
      href: "/services/web/high-conversion-sites",
      linkLabel: "View speed specs",
      icon: Layers,
    },
    {
      eyebrow: "PRIVATE CLIENT PORTALS",
      title: "Replacing email attachments with scoped document vaults and milestone trackers.",
      body: "Clients log into a branded workspace to approve milestones, inspect receipts, and download verified PDFs on any device.",
      role: "Portal Architecture",
      discipline: "Client Experience",
      href: "/services/web/client-portals",
      linkLabel: "Inspect client portals",
      icon: Compass,
    },
  ],
};

const DEFAULT_STORIES: RelevantStoryItem[] = [
  {
    eyebrow: "EDUCATION CONTROL ROOM",
    title: "Consolidating 207 learners, 20+ teachers & 1,600+ marks into one live system.",
    body: "Replaced scattered paper and spreadsheet mark sheets with role-scoped dashboards, automated subject averages, and bilingual English/Arabic PDF report generation.",
    role: "Uganda Production System",
    discipline: "Smart Report Engine",
    href: "/demos/academic-control-room",
    linkLabel: "Launch live demo",
    icon: Layers,
  },
  {
    eyebrow: "MILESTONE CLARITY",
    title: "Shipping testable working increments every week via MTN MoMo, Airtel & Card milestones.",
    body: "Teams click through staging URLs on real data before releasing each milestone—culminating in 100% Source Code & Design Files handover.",
    role: "Founder-Led Delivery",
    discipline: "Kampala & Mukono",
    href: "/contact",
    linkLabel: "Scope your milestone plan",
    icon: Compass,
  },
  {
    eyebrow: "GOVERNED AUTOMATION",
    title: "Adding 1–2 week Aura AI (Beta) sprints with human sign-off on top of clean data.",
    body: "Connects WhatsApp triage and natural-language SQL queries to existing operations without exposing unguarded database writes.",
    role: "Aura AI (Beta)",
    discipline: "Human-Gated Workflows",
    href: "/demos/aura-ai-control-tower",
    linkLabel: "Inspect Control Tower",
    icon: Sparkles,
  },
];

export function RelevantStoriesSection({
  themeKey = "brand",
  surface = "whisper",
  stories,
  eyebrow = "RELEVANT STORIES & FIELD NOTES",
  title = "Relevant architecture & workflow stories",
}: {
  themeKey?: DomainThemeKey;
  surface?: "white" | "whisper";
  stories?: RelevantStoryItem[];
  eyebrow?: string;
  title?: string;
}) {
  const theme = getDomainTheme(themeKey);
  const items = stories ?? STORIES_BY_THEME[themeKey] ?? DEFAULT_STORIES;
  const isFourCardLayout = items.length === 4;
  const { trackRef, activeIndex, onScroll, scrollToIndex } = useMobileSnapCarousel(items.length);

  const getColSpanClass = (idx: number) => {
    if (isFourCardLayout) {
      // Antigravity exact 4-item bento rhythm: 7 / 5 / 5 / 7
      return idx === 0 || idx === 3 ? "lg:col-span-7" : "lg:col-span-5";
    }
    if (items.length === 3) {
      return "lg:col-span-4";
    }
    return "lg:col-span-6";
  };

  return (
    <section
      className={`py-12 md:py-24 overflow-x-clip border-t border-[rgba(18,19,23,0.08)] ${
        surface === "whisper" ? "bg-[#F8F9FC]" : "bg-white"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7 md:mb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2.5 mb-2.5 md:mb-3">
              <span className="w-5 h-px" style={{ backgroundColor: theme.accentHex }} aria-hidden="true" />
              <span className="font-['JetBrains_Mono'] text-[10.5px] sm:text-[11px] font-medium uppercase tracking-[0.16em] text-[#45474D]">
                {eyebrow}
              </span>
            </div>
            <h2 className="text-[clamp(1.6rem,5.8vw,2.625rem)] md:text-[42px] font-[450] tracking-[-0.025em] leading-[1.1] text-[#121317]">
              {title}
            </h2>
          </div>

          <Link
            to="/resources/case-studies"
            className="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-medium text-[#121317] hover:opacity-80 active:scale-[0.97] transition-all shrink-0"
          >
            <span>Explore case architecture</span>
            <ArrowRight size={14} style={{ color: theme.accentHex }} />
          </Link>
        </div>

        <div tabIndex={0}
          ref={trackRef}
          onScroll={onScroll}
          className="flex md:grid md:grid-cols-2 lg:grid-cols-12 gap-3.5 md:gap-5 overflow-x-auto md:overflow-visible snap-x snap-mandatory hide-scrollbar -mx-4 px-4 sm:-mx-6 sm:px-6 md:mx-0 md:px-0 pb-2 md:pb-0"
        >
          {items.map((story, idx) => {
            const Icon = story.icon ?? Sparkles;
            const spanCls = getColSpanClass(idx);
            const isHeroSlot = isFourCardLayout && idx === 0;

            return (
              <article
                key={story.title}
                className={`group relative w-[84vw] max-w-[320px] shrink-0 snap-center md:w-auto md:max-w-none rounded-2xl sm:rounded-[24px] border border-[rgba(33,34,38,0.07)] hover:border-[rgba(33,34,38,0.18)] p-5 sm:p-7 md:p-8 flex flex-col justify-between overflow-hidden active:scale-[0.98] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] md:hover:-translate-y-0.5 md:hover:shadow-[0_12px_32px_rgba(18,19,23,0.05)] ${spanCls} ${
                  surface === "whisper" ? "bg-white" : "bg-[#F8F9FC] hover:bg-white"
                }`}
              >
                {/* Top-right subtle radial accent glow */}
                <div
                  className="pointer-events-none absolute inset-0 opacity-70"
                  style={{
                    background: `radial-gradient(110% 90% at 100% 0%, ${theme.accentHex}0D 0%, transparent 62%)`,
                  }}
                  aria-hidden="true"
                />

                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-3 mb-3 sm:mb-4">
                    <span
                      className="font-['JetBrains_Mono'] text-[10px] sm:text-[10.5px] font-semibold uppercase tracking-[0.14em]"
                      style={{ color: theme.accentDarkHex }}
                    >
                      {story.eyebrow}
                    </span>
                    <Icon
                      size={18}
                      strokeWidth={1.65}
                      className="text-[#9AA3B0] group-hover:text-[#121317] transition-colors shrink-0"
                      aria-hidden="true"
                    />
                  </div>

                  <h3
                    className={`font-[450] tracking-[-0.02em] text-[#121317] leading-[1.25] mb-2.5 sm:mb-3 ${
                      isHeroSlot ? "text-[18px] sm:text-xl md:text-2xl" : "text-[17px] sm:text-lg md:text-xl"
                    }`}
                  >
                    {story.title}
                  </h3>

                  <p
                    className={`text-[#45474D] leading-[1.6] mb-5 sm:mb-7 ${
                      isHeroSlot ? "text-[14px] sm:text-[15.5px] md:text-base" : "text-[13.5px] sm:text-[14.5px]"
                    }`}
                  >
                    {story.body}
                  </p>
                </div>

                <div className="relative z-10 pt-3.5 sm:pt-4 border-t border-[rgba(33,34,38,0.08)] flex flex-wrap items-center justify-between gap-2.5">
                  <div>
                    <div className="text-[13px] sm:text-[13.5px] font-medium text-[#121317]">{story.role}</div>
                    <div className="text-xs text-[#6B7280]">{story.discipline}</div>
                  </div>

                  {story.href && (
                    <Link
                      to={story.href}
                      className="inline-flex items-center gap-1.5 min-h-[44px] px-1 text-xs font-medium text-[#121317] hover:underline active:scale-[0.97] transition-transform"
                    >
                      <span>{story.linkLabel ?? "Inspect"}</span>
                      <ArrowRight
                        size={13}
                        style={{ color: theme.accentHex }}
                        className="transition-transform group-hover:translate-x-1"
                      />
                    </Link>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        <MobileSnapDots
          count={items.length}
          activeIndex={activeIndex}
          onSelect={scrollToIndex}
          accentHex={theme.accentHex}
          label="Stories carousel"
        />
      </div>
    </section>
  );
}
