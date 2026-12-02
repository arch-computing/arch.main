import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { Activity, CalendarCheck, Check, CheckCircle2, Pause, Play, ShieldCheck } from "lucide-react";
import { DomainThemeKey, getDomainTheme } from "../../data/domainThemes";

interface PipelineStage {
  num: string;
  title: string;
  highlight?: boolean;
  bullets: string[];
  gateLabel: string;
}

export type DeliveryPresetKey =
  | "software"
  | "web"
  | "aura-ai"
  | "database"
  | "design"
  | "education"
  | "healthcare"
  | "retail"
  | "ngo"
  | "professional";

interface DeliveryPreset {
  eyebrow: string;
  title: string;
  subtitle: string;
  stages: PipelineStage[];
  signoffNote: string;
}

const DEFAULT_STAGES: PipelineStage[] = [
  {
    num: "01",
    title: "Discover",
    bullets: ["Requirement workshops", "Workflow & user mapping", "Scope & constraint review", "Clear architecture brief"],
    gateLabel: "Scope signed off",
  },
  {
    num: "02",
    title: "Design",
    bullets: ["Clickable UX prototypes", "Clean UI & design tokens", "Database & role model", "Feedback iterations"],
    gateLabel: "UX approved",
  },
  {
    num: "03",
    title: "Build",
    bullets: ["Focused build sprints", "Clean, typed engineering", "Live staging previews", "Iterative refinements"],
    gateLabel: "Build reviewed",
  },
  {
    num: "04",
    title: "Secure & Test",
    highlight: true,
    bullets: ["Mobile & desktop QA", "Access & role checks", "Offline & speed validation", "Real-user acceptance"],
    gateLabel: "QA signed off",
  },
  {
    num: "05",
    title: "Deploy",
    bullets: ["Production environment", "Custom domain & SSL", "Monitoring & backups", "Go-live checklist"],
    gateLabel: "Go-live approved",
  },
  {
    num: "06",
    title: "Handover",
    bullets: ["Team & staff training", "System walkthroughs", "Source code handover", "Design files transferred"],
    gateLabel: "Handover signed",
  },
  {
    num: "07",
    title: "Support",
    bullets: ["Post-launch adjustments", "Direct engineering access", "Security & updates", "Planned enhancements"],
    gateLabel: "Support active",
  },
];

const DELIVERY_PRESETS: Record<DeliveryPresetKey, DeliveryPreset> = {
  software: {
    eyebrow: "HOW WE DELIVER SOFTWARE",
    title: "How we deliver your software",
    subtitle:
      "Every custom software engagement follows a staged, quality-gated process — shaped around your workflows so you confirm working screens before releasing the next milestone.",
    stages: DEFAULT_STAGES,
    signoffNote: "Client sign-off at every milestone — you inspect working software before releasing payment.",
  },
  web: {
    eyebrow: "WEB & STOREFRONT PIPELINE",
    title: "How we deliver websites & online stores",
    subtitle:
      "Structured sprints from buyer messaging and mobile UI down to MTN MoMo, Airtel Money & Card checkout testing, technical SEO, and fast browser performance.",
    stages: [
      { num: "01", title: "Structure", bullets: ["Buyer flow mapping", "Catalog & portal scope", "Copy hierarchy brief", "Domain plan"], gateLabel: "Site map locked" },
      { num: "02", title: "Interface", bullets: ["390px mobile-first UI", "Desktop editorial grid", "Brand typography", "Checkout prototype"], gateLabel: "UI approved" },
      { num: "03", title: "Engineer", bullets: ["Clean React / TS build", "MoMo & Card hooks", "Portal auth routes", "CMS / admin tables"], gateLabel: "Staging live" },
      { num: "04", title: "Speed & SEO", highlight: true, bullets: ["Bundle budget audit", "JSON-LD & meta tags", "Checkout verification", "Mobile data test"], gateLabel: "QA signed off" },
      { num: "05", title: "Launch", bullets: ["DNS & SSL setup", "Analytics hookup", "Redirect checks", "Live smoke pass"], gateLabel: "Site live" },
      { num: "06", title: "Handover", bullets: ["Editor walkthroughs", "Order ledger training", "Full Source Code", "Design Files transfer"], gateLabel: "IP handed over" },
      { num: "07", title: "Growth", bullets: ["Page optimizations", "Catalog extensions", "Security maintenance", "WhatsApp tweaks"], gateLabel: "SLA active" },
    ],
    signoffNote: "Preview your staging domain on your phone and confirm MoMo checkout before final launch.",
  },
  "aura-ai": {
    eyebrow: "AURA AI PILOT PROCESS",
    title: "How we ship governed Aura AI pilots",
    subtitle:
      "Every Beta automation sprint begins with strict permission boundaries and grounded views — so AI assists staff reliably without inventing answers or mutating core tables.",
    stages: [
      { num: "01", title: "Audit", bullets: ["Workflow selection", "Data & SQL readiness", "Guardrail definition", "Failure path map"], gateLabel: "Boundaries set" },
      { num: "02", title: "Ground", bullets: ["Read-only SQL views", "Private RAG chunks", "PII redaction rules", "Prompt templates"], gateLabel: "Context clean" },
      { num: "03", title: "Orchestrate", bullets: ["Typed JSON tools", "WhatsApp / webhook API", "Retry & fallback code", "Audit logger"], gateLabel: "Pilot testable" },
      { num: "04", title: "Red-Team", highlight: true, bullets: ["Prompt injection test", "Confidence threshold", "Human gate check", "Token cost ceiling"], gateLabel: "Guardrails pass" },
      { num: "05", title: "Shadow Run", bullets: ["Side-by-side drafts", "Operator review queue", "Edge-case tuning", "Accuracy check"], gateLabel: "Shadow signed" },
      { num: "06", title: "Handover", bullets: ["Control Tower guide", "Prompt docs", "Source Code transfer", "Escalation training"], gateLabel: "Pilot live" },
      { num: "07", title: "Tune", bullets: ["New tool hooks", "Threshold tuning", "Cost optimization", "Weekly log review"], gateLabel: "Monitored" },
    ],
    signoffNote: "Human-in-the-loop approval remains enabled from day one — zero unchecked AI autonomy.",
  },
  database: {
    eyebrow: "DATA ARCHITECTURE PIPELINE",
    title: "How we architect & migrate your data",
    subtitle:
      "Moving out of messy Excel files requires careful normalization, duplicate detection, and Row-Level Security verification before your team switches over.",
    stages: [
      { num: "01", title: "Audit Data", bullets: ["Inspect workbooks", "Map paper registers", "Spot duplicates", "Define canonical IDs"], gateLabel: "Audit complete" },
      { num: "02", title: "Schema", bullets: ["Normalize tables", "Foreign keys & checks", "BTREE index plan", "RLS role matrix"], gateLabel: "ERD approved" },
      { num: "03", title: "Cleanse", bullets: ["Phone E.164 format", "Date standardization", "Conflict resolution", "Checksum scripts"], gateLabel: "Dry-run clean" },
      { num: "04", title: "Verify RLS", highlight: true, bullets: ["Teacher/Bursar tests", "SQL read-only views", "Row isolation probe", "Total cross-checks"], gateLabel: "Security verified" },
      { num: "05", title: "Cutover", bullets: ["Full snapshot backup", "Staged data import", "Audit view check", "Zero-loss launch"], gateLabel: "DB live" },
      { num: "06", title: "Handover", bullets: ["SQL migrations repo", "Schema ERD docs", "Backup playbooks", "Admin walkthrough"], gateLabel: "DB owned" },
      { num: "07", title: "Maintain", bullets: ["Scheduled snapshots", "Query optimization", "Safe schema migrations", "Direct engineering desk"], gateLabel: "Protected" },
    ],
    signoffNote: "We validate totals row-by-row on staging data before cutting over your live records.",
  },
  design: {
    eyebrow: "PRODUCT DESIGN SPRINT",
    title: "How we run a product design sprint",
    subtitle:
      "Fast, developer-ready UX flows, tokenized UI systems, and editable source deliverables — structured so stakeholders align on real mobile & desktop prototypes first.",
    stages: [
      { num: "01", title: "Map Flows", bullets: ["Operator interviews", "Screen inventory", "Task friction audit", "Information hierarchy"], gateLabel: "Flows mapped" },
      { num: "02", title: "Wireframe", bullets: ["Low-fi task screens", "390px mobile priority", "Edge-case states", "Navigation structure"], gateLabel: "Structure set" },
      { num: "03", title: "Visual UI", bullets: ["Color & type scales", "High-clarity screens", "Micro-interactions", "Accessible contrast"], gateLabel: "Direction signed" },
      { num: "04", title: "Prototype", highlight: true, bullets: ["Clickable flows", "Real staff click-test", "Tablet & desktop fit", "Friction cleanup"], gateLabel: "Prototype passed" },
      { num: "05", title: "Tokens", bullets: ["CSS variable specs", "Component library", "Empty/error states", "Responsive rules"], gateLabel: "System locked" },
      { num: "06", title: "Handover", bullets: ["Editable Design Files", "SVG icons & logos", "Exported brand kit", "Dev notes walkthrough"], gateLabel: "Files transferred" },
      { num: "07", title: "Support", bullets: ["Code design review", "New screen sprints", "Token refinements", "Direct design access"], gateLabel: "Aligned" },
    ],
    signoffNote: "Every editable Figma / Design File and exported token spec becomes 100% yours on completion.",
  },
  education: {
    eyebrow: "SCHOOL IMPLEMENTATION",
    title: "How we deploy school management systems",
    subtitle:
      "Engineered around real Ugandan term calendars, teacher workloads, bilingual English/Arabic report cards, and offline-resilient campus connectivity.",
    stages: [
      { num: "01", title: "Curriculum", bullets: ["Grading scale audit", "Stream & cohort map", "Bursar fee structure", "Bilingual LTR/RTL need"], gateLabel: "Term spec signed" },
      { num: "02", title: "Roles", bullets: ["Principal control room", "Teacher marks view", "Bursar MoMo ledger", "Report template layout"], gateLabel: "Templates signed" },
      { num: "03", title: "Import", bullets: ["Learner roster cleanup", "Cohort assignments", "Historical marks load", "Parent phone cleanup"], gateLabel: "Roster verified" },
      { num: "04", title: "Offline QA", highlight: true, bullets: ["IndexedDB drop test", "PDF batch rendering", "Subject calculation check", "Mobile phone test"], gateLabel: "Zero-loss verified" },
      { num: "05", title: "Rollout", bullets: ["Custom school domain", "Staff credentials", "Live staging rehearsal", "Security backups"], gateLabel: "Term ready" },
      { num: "06", title: "Train Staff", bullets: ["Teacher live session", "Director dashboard", "Full Source Code", "PDF engine handover"], gateLabel: "Team confident" },
      { num: "07", title: "Term Care", bullets: ["Exam period support", "Next-term rollups", "Fee updates", "Direct WhatsApp desk"], gateLabel: "Term active" },
    ],
    signoffNote: "Backed by our live Ugandan production engine managing 207 learners, 20+ teachers, and 1,600+ marks.",
  },
  healthcare: {
    eyebrow: "CLINICAL ROLLOUT",
    title: "How we deploy clinical operations software",
    subtitle:
      "Strict privacy boundaries between reception billing and clinician visit notes, designed for calm front-desk flow and reliable WhatsApp patient reminders.",
    stages: [
      { num: "01", title: "Triage Map", bullets: ["Intake counter steps", "Queue priority rules", "Clinical privacy rules", "Billing separation"], gateLabel: "Flow mapped" },
      { num: "02", title: "Role Model", bullets: ["Reception access", "Clinician note lock", "Pharmacy dispense log", "Admin audit views"], gateLabel: "Privacy approved" },
      { num: "03", title: "Build", bullets: ["Patient queue board", "Visit note templates", "MoMo/Cash receipting", "WhatsApp reminders"], gateLabel: "Staging testable" },
      { num: "04", title: "Access QA", highlight: true, bullets: ["Cross-role lock check", "Audit log validation", "Tablet bedside fit", "Backup drill"], gateLabel: "Compliance pass" },
      { num: "05", title: "Deploy", bullets: ["Encrypted cloud host", "Custom clinic domain", "SSL certificates", "Daily snapshots"], gateLabel: "Clinic live" },
      { num: "06", title: "Handover", bullets: ["Front-desk walkthrough", "Clinician training", "Source Code transfer", "Design Files transfer"], gateLabel: "Team onboarded" },
      { num: "07", title: "Support", bullets: ["Priority clinic desk", "New lab/ward modules", "Security patches", "Direct WhatsApp help"], gateLabel: "Protected" },
    ],
    signoffNote: "Clinician records remain strictly separated from front-desk payment counters at the database layer.",
  },
  retail: {
    eyebrow: "POS & BRANCH ROLLOUT",
    title: "How we launch retail & MoMo systems",
    subtitle:
      "Built for fast counter checkouts, low-stock alerts across depots, and end-of-day MTN MoMo, Airtel Money & Cash reconciliation.",
    stages: DEFAULT_STAGES,
    signoffNote: "Every cashier shift ties cash and MoMo settlements straight back to SKU movement.",
  },
  ngo: {
    eyebrow: "FIELD PROGRAMME ROLLOUT",
    title: "How we deploy field & donor platforms",
    subtitle:
      "Engineered for intermittent district connectivity with offline capture queues and verifiable grant disbursement trails.",
    stages: DEFAULT_STAGES,
    signoffNote: "Field enumerators never lose collected entries when operating outside coverage areas.",
  },
  professional: {
    eyebrow: "PRACTICE DELIVERY PROCESS",
    title: "How we build client & practice portals",
    subtitle:
      "Structured matter intake, milestone invoicing via MoMo or Card, and private document workspaces with full client ownership.",
    stages: DEFAULT_STAGES,
    signoffNote: "Client sign-off at every milestone before releasing the next build stage.",
  },
};

const CADENCE_ITEMS = [
  {
    num: "01",
    title: "Progress updates",
    kicker: "REGULAR WORKING DAYS",
    icon: Activity,
    bullets: [
      "What was built and verified on staging",
      "What is scheduled for the next session",
      "Decisions needed before the next gate",
      "Direct test links for your phone or laptop",
    ],
  },
  {
    num: "02",
    title: "Weekly walkthroughs",
    kicker: "LIVE CHECK-IN IN YOUR HOURS",
    icon: CalendarCheck,
    bullets: [
      "Completed workflows clicked through live",
      "Progress checked against agreed scope",
      "Stakeholder feedback folded straight in",
      "Clear priorities for the coming week",
    ],
  },
  {
    num: "03",
    title: "Milestone sign-off",
    kicker: "AT EACH AGREED MILESTONE",
    icon: ShieldCheck,
    bullets: [
      "Working screens validated on real data",
      "390px mobile & 1440px desktop checks passed",
      "Written deliverable confirmation shared",
      "Payment released only after inspection",
    ],
  },
];

export function DeliveryPipelineSection({
  surface = "white",
  preset = "software",
  themeKey = "brand",
}: {
  surface?: "white" | "whisper";
  preset?: DeliveryPresetKey;
  themeKey?: DomainThemeKey;
}) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const isInView = useInView(sectionRef, { amount: 0.15 });
  const spec = DELIVERY_PRESETS[preset] ?? DELIVERY_PRESETS.software;
  const theme = getDomainTheme(themeKey);
  const reduceMotion = useReducedMotion();
  const [selectedIdx, setSelectedIdx] = useState<number>(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState<boolean>(true);
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const [direction, setDirection] = useState<1 | -1>(1);
  const activeStage = spec.stages[selectedIdx] ?? spec.stages[0];

  const handleSelectStage = (idx: number) => {
    setIsAutoPlaying(false);
    setDirection(idx >= selectedIdx ? 1 : -1);
    setSelectedIdx(idx);
  };

  useEffect(() => {
    if (!isInView || !isAutoPlaying || isHovered || reduceMotion) return;
    const timer = window.setInterval(() => {
      setDirection(1);
      setSelectedIdx((prev) => (prev + 1) % spec.stages.length);
    }, 3600);
    return () => window.clearInterval(timer);
  }, [isInView, isAutoPlaying, isHovered, reduceMotion, spec.stages.length]);

  return (
    <section
      ref={sectionRef}
      id="delivery-process"
      className={`py-20 md:py-28 border-t border-[rgba(18,19,23,0.08)] ${
        surface === "whisper" ? "bg-[#F8F9FC]" : "bg-white"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Top Heading + Live Tour Toggle */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 md:mb-12">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2.5 mb-4">
              <span className="w-5 h-px" style={{ backgroundColor: theme.accentHex }} aria-hidden="true" />
              <span className="font-['JetBrains_Mono'] text-[11px] font-medium uppercase tracking-[0.16em] text-[#45474D]">
                {spec.eyebrow}
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-[42px] font-[450] tracking-[-0.025em] leading-[1.12] text-[#121317] mb-4">
              {spec.title}
            </h2>
            <p className="text-base md:text-[17px] text-[#45474D] leading-[1.6]">
              {spec.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsAutoPlaying((v) => !v)}
            aria-label={isAutoPlaying ? "Pause stage tour" : "Resume stage tour"}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white border border-[rgba(18,19,23,0.1)] text-xs font-medium text-[#45474D] hover:bg-[#F8F9FC] transition-colors cursor-pointer shrink-0 self-start md:self-auto"
          >
            {isAutoPlaying ? (
              <Pause size={12} style={{ color: theme.accentHex }} />
            ) : (
              <Play size={12} style={{ color: theme.accentHex }} />
            )}
            <span className="font-['JetBrains_Mono'] text-[10.5px] uppercase tracking-[0.08em]">
              {isAutoPlaying ? "Auto-tour" : "Paused"}
            </span>
          </button>
        </div>

        {/* Interactive Stage Rail + Spotlight Blueprint */}
        <div
          onPointerMove={(e) => {
            if (e.pointerType === "mouse") setIsHovered(true);
          }}
          onMouseLeave={() => setIsHovered(false)}
          className="rounded-[28px] bg-white border border-[rgba(18,19,23,0.08)] p-5 sm:p-7 md:p-8 shadow-[0_1px_2px_rgba(18,19,23,0.03)] mb-12"
        >
          {/* Interactive 7-Stage Selector Rail */}
          <div
            role="tablist"
            aria-label="Delivery stages"
            className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 pb-6 border-b border-[rgba(18,19,23,0.08)]"
          >
            {spec.stages.map((stage, idx) => {
              const selected = idx === selectedIdx;
              const isLastMobileOdd = spec.stages.length === 7 && idx === 6;
              return (
                <button
                  key={stage.num}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => handleSelectStage(idx)}
                  style={
                    selected
                      ? {
                          borderColor: theme.accentHex,
                        }
                      : undefined
                  }
                  className={`relative overflow-hidden text-left px-3.5 py-3 rounded-2xl border transition-colors duration-200 active:scale-[0.98] cursor-pointer ${
                    isLastMobileOdd ? "col-span-2 sm:col-span-1" : ""
                  } ${
                    selected
                      ? "shadow-xs"
                      : "bg-[#F8F9FC] border-[rgba(18,19,23,0.06)] hover:bg-white hover:border-[rgba(18,19,23,0.16)]"
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId={`pipeline-active-${preset}`}
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-2xl pointer-events-none"
                      style={{ backgroundColor: theme.softBgHex }}
                      aria-hidden="true"
                    />
                  )}
                  <div className="relative z-10 flex items-center justify-between gap-1.5 mb-1">
                    <span
                      className="font-['JetBrains_Mono'] text-[11px] font-semibold"
                      style={{ color: selected ? theme.accentDarkHex : "#6B7280" }}
                    >
                      {stage.num}
                    </span>
                    {stage.highlight && (
                      <span
                        className="w-1.5 h-1.5 rounded-full"
                        style={{ backgroundColor: theme.accentHex }}
                        title="Core verification gate"
                      />
                    )}
                  </div>
                  <div className="relative z-10 text-[13px] font-medium text-[#121317] truncate">
                    {stage.title}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Stage Spotlight Panel */}
          <div className="pt-6 md:pt-7 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${preset}-${activeStage.num}`}
                role="tabpanel"
                initial={reduceMotion ? false : { opacity: 0, x: direction * 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, x: -direction * 14 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
              >
                <div className="lg:col-span-5">
                  <div className="flex items-center gap-2.5 mb-2">
                    <span
                      className="font-['JetBrains_Mono'] text-xs font-semibold uppercase tracking-[0.14em]"
                      style={{ color: theme.accentDarkHex }}
                    >
                      STAGE {activeStage.num} OF 07
                    </span>
                    <span className="h-px w-8 bg-[rgba(18,19,23,0.12)]" aria-hidden="true" />
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-[#121317]">
                      <Check size={12} style={{ color: theme.accentHex }} />
                      <span>{activeStage.gateLabel}</span>
                    </span>
                  </div>
                  <h3 className="text-2xl md:text-3xl font-[450] tracking-[-0.02em] text-[#121317] mb-3">
                    {activeStage.title}
                  </h3>
                  <p className="text-sm text-[#45474D] leading-relaxed mb-4">
                    {spec.signoffNote}
                  </p>
                  {/* Step progress track */}
                  <div className="h-1.5 w-full rounded-full bg-[#EFF2F7] overflow-hidden">
                    <motion.div
                      className="h-full rounded-full"
                      initial={false}
                      animate={{ scaleX: (selectedIdx + 1) / spec.stages.length }}
                      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                      style={{
                        originX: 0,
                        backgroundColor: theme.accentHex,
                      }}
                    />
                  </div>
                </div>

                <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeStage.bullets.map((bullet, bIdx) => (
                    <motion.div
                      key={bullet}
                      initial={reduceMotion ? false : { opacity: 0, x: direction * 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.24,
                        delay: reduceMotion ? 0 : bIdx * 0.045,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="rounded-2xl bg-[#F8F9FC] border border-[rgba(18,19,23,0.06)] px-4 py-3.5 flex items-start gap-3"
                    >
                      <CheckCircle2
                        size={16}
                        strokeWidth={1.75}
                        style={{ color: theme.accentHex }}
                        className="shrink-0 mt-0.5"
                      />
                      <div>
                        <span className="font-['JetBrains_Mono'] text-[10px] text-[#6B7280] block mb-0.5">
                          0{bIdx + 1}
                        </span>
                        <span className="text-[13.5px] font-medium text-[#121317] leading-snug">
                          {bullet}
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Calm Hairline-Divided Cadence Strip */}
        <div>
          <div className="max-w-2xl mb-6">
            <h3 className="text-2xl md:text-[28px] font-[450] tracking-[-0.02em] text-[#121317] mb-1.5">
              You always know what was built — and what happens next
            </h3>
            <p className="text-[15px] text-[#45474D] leading-relaxed">
              Structured cadence across every sprint so milestone reviews feel straightforward.
            </p>
          </div>

          <div className="rounded-[24px] bg-white border border-[rgba(18,19,23,0.08)] grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[rgba(18,19,23,0.08)] overflow-hidden">
            {CADENCE_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.num} className="p-6 md:p-7 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <Icon
                        size={20}
                        strokeWidth={1.65}
                        style={{ color: theme.accentHex }}
                        aria-hidden="true"
                      />
                      <span className="font-['JetBrains_Mono'] text-[11px] font-medium text-[#6B7280]">
                        {item.num}
                      </span>
                    </div>

                    <div
                      className="font-['JetBrains_Mono'] text-[10.5px] font-medium uppercase tracking-[0.14em] mb-1.5"
                      style={{ color: theme.accentDarkHex }}
                    >
                      {item.kicker}
                    </div>
                    <h4 className="text-lg font-medium tracking-[-0.01em] text-[#121317] mb-4">
                      {item.title}
                    </h4>

                    <ul className="space-y-2.5">
                      {item.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2.5 text-sm text-[#45474D]">
                          <Check size={14} style={{ color: theme.accentHex }} className="shrink-0 mt-1" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
