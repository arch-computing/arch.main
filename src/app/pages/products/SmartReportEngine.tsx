import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  BarChart3,
  CalendarCheck,
  CheckCircle2,
  ChevronRight,
  Database,
  FileCheck2,
  FileText,
  GraduationCap,
  KeyRound,
  Languages,
  Layers,
  Lock,
  Mail,
  Minus,
  Palette,
  Pause,
  Phone,
  Play,
  Plus,
  Printer,
  ShieldCheck,
  Sparkles,
  WifiOff,
} from "lucide-react";
import { HeroAtmosphere } from "../../components/shared/HeroAtmosphere";
import { ScrollReveal, ScrollStaggerGroup, ScrollStaggerItem } from "../../components/shared/ScrollMotion";
import { WhatHappensNextSection } from "../../components/shared/WhatHappensNextSection";
import { CTASection } from "../../components/CTASection";
import {
  PaymentRailsStrip,
  WhatsAppIcon,
} from "../../components/shared/ChannelBrandIcons";
import { getMailtoHref, getPhoneHref, getWhatsAppHref } from "../../utils/contactLinks";
import { useAutoShowcase } from "../../hooks/useAutoShowcase";
import { BRAND } from "../../brand";

const ENGINE_MODULES = [
  {
    id: "control-room",
    title: "Control Room",
    tag: "REPORTING-CYCLE PIPELINE",
    icon: BarChart3,
    image: "/images/showcase/control-room.jpg",
    headline: "Reporting-Cycle Control Room & Anomaly Radar",
    description:
      "Gives Head Teachers and Directors of Studies a single real-time cockpit tracking every cohort from Marks Entered -> Verified -> Remarks Done -> Approved -> Batch A4 Printed, flagging missing comments before print day.",
    bullets: [
      "5-stage pipeline telemetry across all 19 cohorts",
      "Instant anomaly flags for missing teacher remarks or incomplete scores",
      "PowerSync local WA-SQLite health & pending outbox status",
    ],
    stack: ["Reporting Pipeline", "PowerSync WA-SQLite", "Role-Scoped Telemetry"],
  },
  {
    id: "marks-entry",
    title: "Marks Matrix",
    tag: "KEYBOARD ASSESSMENT BENCH",
    icon: Layers,
    image: "/images/showcase/marks-entry.jpg",
    headline: "High-Throughput Secular & Theology Marks Matrix",
    description:
      "Built for 20+ teachers working simultaneously during intense term deadlines — navigate by keyboard across BOT, MOT, and EOT scales with instant UNEB D1–F9 division calculation and optimistic local saves.",
    bullets: [
      "Keyboard-first score matrix with Ctrl+S optimistic persistence",
      "Real-time UNEB D1–F9 and aggregate division computation",
      "Validation locked to 0–100 bounds with zero stale totals",
    ],
    stack: ["TanStack Matrix", "UNEB D1–F9 Engine", "Optimistic UI"],
  },
  {
    id: "report-cards",
    title: "Report Studio",
    tag: "6 PRINT-LOCKED A4 TEMPLATES",
    icon: FileText,
    image: "/images/showcase/report-cards.jpg",
    headline: "Bilingual LTR English & RTL Arabic Report Studio",
    description:
      "Generates batch A4 academic dossiers locked against CSS page overflow — uniting UNEB secular subjects and Islamic Theology RTL sections with authentic Arabic-Indic numerals, cleaned signatures, and dated stamps.",
    bullets: [
      "6 print-locked A4 templates across Primary, Nursery & Theology",
      "Automated StampGenerator seal & SignatureInkProcessor cleanup",
      "Pre-Print QA modal catches layout overflows before paper is wasted",
    ],
    stack: ["CSS @page A4 Lock", "RTL Arabic-Indic", "Pre-Print QA"],
  },
  {
    id: "classes-cohorts",
    title: "Cohorts & Brand",
    tag: "WHITE-LABEL + POSTGRES RLS",
    icon: GraduationCap,
    image: "/images/showcase/classes-cohorts.jpg",
    headline: "Multi-Cohort Streams & White-Label School Identity",
    description:
      "Configures custom school crests, WCAG AA contrast-guarded accent palettes, teacher stream assignments, and strict Supabase PostgreSQL Row-Level Security so staff only access cohorts they own.",
    bullets: [
      "19 structured streams spanning Nursery, Primary & Theology tracks",
      "WCAG AA contrast guard validates custom school brand colors automatically",
      "Server-side PostgreSQL RLS separates Admin, Head, DOS, Bursar & Teacher",
    ],
    stack: ["Supabase PostgreSQL RLS", "WCAG AA Guard", "White-Label Settings"],
  },
  {
    id: "attendance-roster",
    title: "Daily Roll Call",
    tag: "OFFLINE PWA ATTENDANCE",
    icon: CalendarCheck,
    image: "/images/showcase/attendance-roster.png",
    headline: "Daily Roll Call Auto-Synced to Report Cards",
    description:
      "Class teachers mark Present, Absent, Late, or Excused from tablets or laptops even when campus Wi-Fi drops. Cumulative attendance totals sync directly into each learner's End-of-Term A4 report card.",
    bullets: [
      "Touch-friendly Present / Absent / Late / Excused markers",
      "Writes reliably into local client SQLite offline queue",
      "Zero manual counting at term end — totals appear directly on reports",
    ],
    stack: ["Serwist PWA", "Local SQLite Queue", "Auto Roll-Up"],
  },
];

const PRINT_TEMPLATES = [
  { name: "Primary EOT Report", track: "UNEB P1–P7 End of Term", detail: "Full MOT + EOT weighting, UNEB D1–F9 divisions, attendance summary, Head stamp & ink signature." },
  { name: "Primary MOT Report", track: "UNEB P1–P7 Mid-Term", detail: "Concise mid-term progress sheet built for rapid parent review and early intervention." },
  { name: "Nursery EOT Report", track: "Early Years Term End", detail: "Developmental milestone assessment bands, formative teacher observations, and promotion status." },
  { name: "Nursery MOT Report", track: "Early Years Mid-Term", detail: "Warm readable parent progress snapshot calibrated for Baby, Middle & Top streams." },
  { name: "Theology MOT RTL", track: "Islamic Theology RTL", detail: "Authentic right-to-left Arabic dossier layout with IPLE grading keys and Arabic-Indic numerals." },
  { name: "Nursery Theology EOT", track: "Early Theology RTL", detail: "Combined early-years theology progress card with locked A4 margins and institution crest." },
];

const ARCHITECTURE_PILLARS = [
  {
    icon: WifiOff,
    accent: "#0F4D25",
    title: "Offline-First PowerSync + WA-SQLite",
    desc: "Campus Wi-Fi drops never stall grading week. Marks entries and attendance writes commit locally to WebAssembly SQLite first, queuing cleanly with idempotency keys and syncing to the cloud automatically once online.",
  },
  {
    icon: Lock,
    accent: "#121317",
    title: "Supabase PostgreSQL + Server-Side RLS",
    desc: "Access boundaries are enforced at the database row level — not hidden behind frontend menus. Class Teachers only edit assigned cohorts while Directors of Studies and Head Teachers oversee school-wide approval.",
  },
  {
    icon: Palette,
    accent: "#CD5E33",
    title: "White-Label Identity & WCAG Contrast Guard",
    desc: "Each school uploads its authentic crest, motto, scanned signatures (cleaned via SignatureInkProcessor into crisp alpha ink), dynamic StampGenerator seal, and custom brand accent verified for WCAG AA legibility.",
  },
  {
    icon: Printer,
    accent: "#0F766E",
    title: "Zero-Drift Pre-Print QA Pipeline",
    desc: "Before exporting hundreds of A4 PDFs, SmartPreFlight checks verify missing marks, blank remarks, contrast ratios, and print-page bounds — saving reams of paper and late-night corrections.",
  },
];

const VERIFIED_PROOF = [
  { metric: "1", label: "Live Production System", detail: "Verified active school deployment in Uganda" },
  { metric: "207", label: "Enrolled Learners", detail: "Managed continuously across term cycles" },
  { metric: "19 / 20+", label: "Staff & Teachers", detail: "19 active staff & 20+ teachers supported" },
  { metric: "19", label: "Active Cohorts", detail: "Nursery, Primary Secular & Theology tracks" },
  { metric: "1,600+", label: "Marks Records", detail: "Processed with zero stale aggregates" },
];

const FAQS = [
  {
    q: "Can our school adopt Smart Report Engine with our own badge, colors, and report templates?",
    a: "Yes. Every deployment is white-labeled with your school's crest, motto, contrast-verified accent colors, custom grading scales, dynamic institutional stamp, and verified leadership signatures. If your curriculum uses specific subject groupings or bilingual sections, we tailor the template mapping during onboarding.",
  },
  {
    q: "What happens if campus internet disconnects while teachers are entering end-of-term marks?",
    a: "Teachers continue grading without interruption. Entries save immediately to client-side PowerSync WA-SQLite storage and our Serwist PWA cache keeps screens fast offline. As soon as connectivity resumes, queued rows reconcile into PostgreSQL automatically without duplicate records.",
  },
  {
    q: "Do teachers need training or expensive computers to run this?",
    a: "No specialized hardware is required. Any modern laptop, desktop, or tablet browser runs the interface smoothly, and keyboard-first navigation lets teachers move rapidly from score to score just like a familiar spreadsheet — with built-in bounds checking and zero formula breakage.",
  },
  {
    q: "How does bilingual English & Arabic RTL reporting work?",
    a: "Secular UNEB assessments render in crisp left-to-right English layout while Theology modules render authentically right-to-left with Arabic typography and Arabic-Indic numerals — both locked to print-exact A4 proportions inside one unified system.",
  },
  {
    q: "How long does onboarding take and how does v2 Multi-Tenant + AI expansion work?",
    a: "School onboarding — importing your learner roster, configuring cohorts, mapping subjects, branding templates, and training staff — typically ships in 2–4 weeks. Our upcoming v2 release expands single-campus stability into multi-school tenancies, Secondary O-Level (S.1–S.4 NCDC CBC) and A-Level (S.5–S.6 UNEB UACE) grading tracks, AI parent progress briefs, and direct WhatsApp report card dispatch. Milestone payments accept MTN MoMo, Airtel Money, and Card with 100% institutional ownership.",
  },
];

export function SmartReportEngine() {
  const tourRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const [activeIdx, setActiveIdx] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    ENGINE_MODULES.forEach((m) => {
      const img = new Image();
      img.src = m.image;
    });
  }, []);

  const { isInView, isAutoPlaying, pause, toggleAutoPlay, hoverHandlers } = useAutoShowcase({
    containerRef: tourRef,
    firstDelayMs: 2200,
    intervalMs: 5400,
    onTick: () => setActiveIdx((prev) => (prev + 1) % ENGINE_MODULES.length),
  });

  const activeModule = ENGINE_MODULES[activeIdx];
  const isPlaying = isInView && isAutoPlaying;

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-28 pb-16 md:pt-36 md:pb-24 bg-white border-b border-[rgba(18,19,23,0.08)]">
        <HeroAtmosphere variant="education" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#6B7280] font-['JetBrains_Mono'] mb-6">
            <Link to="/" className="hover:text-[#121317] transition-colors">
              Home
            </Link>
            <ChevronRight size={13} />
            <span className="text-[#45474D]">Platform</span>
            <ChevronRight size={13} />
            <span className="text-[#121317] font-medium">Smart Report Engine</span>
          </div>

          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/95 border border-[rgba(18,19,23,0.09)] shadow-2xs mb-6">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="font-['JetBrains_Mono'] text-[11px] font-medium uppercase tracking-[0.14em] text-[#121317]">
                FLAGSHIP ACADEMIC PLATFORM · LIVE PRODUCTION IN UGANDA
              </span>
            </div>

            <h1 className="arch-display-xl text-[#121317] mb-6">
              Smart Report Engine.
            </h1>

            <p className="text-lg md:text-[21px] text-[#45474D] leading-[1.58] max-w-3xl mb-8">
              An offline-first academic control room, dual-curriculum assessment matrix, and print-locked A4 bilingual report card engine built by Arch Computing for Ugandan and East African schools — uniting{" "}
              <strong className="font-medium text-[#121317]">UNEB D1–F9</strong> and{" "}
              <strong className="font-medium text-[#121317]">Arabic Theology RTL</strong> in one accountable system.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 mb-12">
              <Link
                to="/demos/academic-control-room"
                className="arch-cta-primary px-7 py-3.5 rounded-full text-white text-sm font-medium inline-flex items-center gap-2"
              >
                <Play size={14} className="text-[#CD5E33] fill-current" />
                <span>Launch Live Interactive Sandbox</span>
                <ArrowRight size={15} />
              </Link>

              <a
                href={getWhatsAppHref(
                  "Smart Report Engine",
                  "Hello Arch Computing! I would like to book a live walkthrough of the Smart Report Engine for our school."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-full bg-white hover:bg-[#FAF7F2] border border-[rgba(18,19,23,0.14)] text-[#121317] text-sm font-medium inline-flex items-center gap-2.5 transition-all active:scale-[0.98]"
              >
                <WhatsAppIcon size={17} />
                <span>Book School Demo on WhatsApp</span>
              </a>

              <Link
                to="/contact?service=Smart%20Report%20Engine"
                className="px-5 py-3.5 rounded-full bg-[#F2F4F8] hover:bg-[#E7EBF2] text-[#121317] text-sm font-medium inline-flex items-center gap-2 transition-colors"
              >
                <span>Request Onboarding Quote</span>
              </Link>
            </div>
          </div>

          {/* Hero Flagship Browser Stage */}
          <ScrollReveal>
            <div className="rounded-[26px] md:rounded-[32px] overflow-hidden border border-[rgba(18,19,23,0.12)] bg-[#121317] shadow-[0_28px_72px_rgba(18,19,23,0.14)]">
              <div className="px-4 sm:px-6 py-3 bg-[#14161D] border-b border-white/10 flex items-center justify-between gap-4">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#CD5E33]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                  <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                  <span className="ml-2 font-['JetBrains_Mono'] text-[11.5px] text-[#A1A6B3] truncate">
                    arch-smart-engine // reporting-cycle-control-room
                  </span>
                </div>
                <span className="hidden sm:inline-flex items-center gap-2 font-['JetBrains_Mono'] text-[11px] text-emerald-400 shrink-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  POWERSYNC WA-SQLITE · OFFLINE-FIRST
                </span>
              </div>

              <div className="bg-[#FAF7F2] aspect-[16/9] overflow-hidden">
                <img
                  src="/images/showcase/control-room.jpg"
                  alt="Arch Smart Report Engine Reporting-Cycle Control Room with 207 learners across 19 cohorts"
                  className="w-full h-full object-cover object-top"
                  decoding="async"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 mt-6">
              {VERIFIED_PROOF.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl bg-white border border-[rgba(18,19,23,0.08)] p-4 md:p-5 shadow-2xs"
                >
                  <div className="text-2xl md:text-[28px] font-[600] tracking-[-0.025em] text-[#121317] tabular-nums">
                    {item.metric}
                  </div>
                  <div className="text-xs font-semibold text-[#121317] mt-1">{item.label}</div>
                  <div className="text-[11.5px] text-[#6B7280] mt-0.5 leading-snug">{item.detail}</div>
                </div>
              ))}
            </div>
            <p className="text-xs text-[#6B7280] mt-3">
              Metrics reflect our verified live production school system in Uganda; illustrative demo visuals use synthetic school names to protect client operational privacy.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Interactive 5-Module Product Tour */}
      <section ref={tourRef} className="py-20 md:py-28 bg-[#FAF7F2]/65 border-b border-[rgba(18,19,23,0.08)]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 mb-3">
                <span className="w-4 h-px bg-[#0F4D25]" />
                <span className="font-['JetBrains_Mono'] text-[11px] font-medium uppercase tracking-[0.15em] text-[#0F4D25]">
                  COMPLETE WORKFLOW TOUR
                </span>
              </div>
              <h2 className="arch-display-lg text-[#121317] mb-3">
                Five synchronized workspaces. Zero spreadsheet chaos.
              </h2>
              <p className="text-base text-[#45474D] leading-relaxed">
                Click any workspace below to inspect how teachers, Directors of Studies, Head Teachers, and administrators work in lockstep.
              </p>
            </div>

            <button
              type="button"
              onClick={toggleAutoPlay}
              className="w-fit inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[rgba(18,19,23,0.1)] font-['JetBrains_Mono'] text-[11px] font-medium text-[#121317]"
            >
              {isAutoPlaying ? (
                <>
                  <Pause size={12} className="text-emerald-600" />
                  <span>Auto-Tour Running</span>
                </>
              ) : (
                <>
                  <Play size={12} className="text-[#CD5E33] fill-current" />
                  <span>Paused · Click to Resume</span>
                </>
              )}
            </button>
          </div>

          <div
            {...hoverHandlers}
            className="rounded-3xl bg-white border border-[rgba(18,19,23,0.09)] shadow-[0_20px_56px_rgba(18,19,23,0.06)] overflow-hidden"
          >
            {/* Module Switcher Pills */}
            <div className="p-3 sm:p-4 bg-[#F8F9FC] border-b border-[rgba(18,19,23,0.08)] flex items-center gap-2 overflow-x-auto hide-scrollbar">
              {ENGINE_MODULES.map((mod, idx) => {
                const Icon = mod.icon;
                const active = idx === activeIdx;
                return (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => {
                      setActiveIdx(idx);
                      pause();
                    }}
                    className={`relative shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      active ? "text-white" : "text-[#45474D] hover:bg-white hover:text-[#121317]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="engineModulePill"
                        transition={
                          reduceMotion
                            ? { duration: 0.15 }
                            : { type: "spring", stiffness: 420, damping: 34 }
                        }
                        className="absolute inset-0 rounded-full bg-[#121317]"
                        aria-hidden="true"
                      />
                    )}
                    <Icon size={15} className={`relative z-10 ${active ? "text-[#CD5E33]" : "text-[#6B7280]"}`} />
                    <span className="relative z-10">{mod.title}</span>
                  </button>
                );
              })}
            </div>

            {isPlaying && (
              <motion.div
                key={`bar-${activeIdx}`}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 5.4, ease: "linear" }}
                className="h-[2px] bg-[#CD5E33] origin-left"
              />
            )}

            <div className="p-5 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8">
                <div className="relative rounded-2xl overflow-hidden border border-[rgba(18,19,23,0.1)] bg-[#FAF7F2] aspect-[16/9]">
                  <AnimatePresence initial={false}>
                    <motion.img
                      key={activeModule.id}
                      src={activeModule.image}
                      alt={activeModule.headline}
                      initial={reduceMotion ? false : { opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={reduceMotion ? undefined : { opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-0 w-full h-full object-cover object-top"
                    />
                  </AnimatePresence>
                </div>
              </div>

              <div className="lg:col-span-4 space-y-5 min-h-[340px] flex flex-col justify-center">
                <div className="font-['JetBrains_Mono'] text-[11px] font-medium uppercase tracking-[0.15em] text-[#CD5E33]">
                  {activeModule.tag}
                </div>
                <h3 className="text-2xl font-[500] tracking-[-0.02em] text-[#121317] leading-snug">
                  {activeModule.headline}
                </h3>
                <p className="text-[15px] text-[#45474D] leading-relaxed">
                  {activeModule.description}
                </p>
                <div className="space-y-2.5 pt-1">
                  {activeModule.bullets.map((b) => (
                    <div key={b} className="flex items-start gap-2.5 text-sm text-[#121317]">
                      <CheckCircle2 size={16} className="text-[#0F4D25] shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </div>
                  ))}
                </div>
                <div className="pt-4 border-t border-[rgba(18,19,23,0.08)] flex flex-wrap gap-2">
                  {activeModule.stack.map((tag) => (
                    <span
                      key={tag}
                      className="font-['JetBrains_Mono'] text-[11px] px-3 py-1 rounded-full bg-[#FAF7F2] border border-[rgba(18,19,23,0.08)] text-[#121317]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6 Print-Locked Templates */}
      <section className="py-20 md:py-24 bg-white border-b border-[rgba(18,19,23,0.08)]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="max-w-2xl mb-12">
            <div className="inline-flex items-center gap-2 mb-3">
              <Languages size={15} className="text-[#CD5E33]" />
              <span className="font-['JetBrains_Mono'] text-[11px] font-medium uppercase tracking-[0.15em] text-[#45474D]">
                PRINT-LOCKED DUAL-CURRICULUM TEMPLATES
              </span>
            </div>
            <h2 className="arch-display-lg text-[#121317] mb-3">
              Six pixel-exact A4 templates built for batch printing.
            </h2>
            <p className="text-base text-[#45474D] leading-relaxed">
              Every template enforces locked CSS @page geometry, Pre-Print QA checks, transparent ink teacher/head signatures, and dynamic dated seals — so page breaks never shift mid-batch.
            </p>
          </div>

          <ScrollStaggerGroup className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {PRINT_TEMPLATES.map((tpl) => (
              <ScrollStaggerItem
                key={tpl.name}
                className="rounded-2xl p-6 bg-[#FAF7F2]/70 border border-[rgba(18,19,23,0.08)] hover:border-[rgba(18,19,23,0.2)] transition-colors"
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="font-['JetBrains_Mono'] text-[10.5px] uppercase tracking-[0.13em] text-[#0F4D25] font-semibold">
                    {tpl.track}
                  </span>
                  <FileCheck2 size={16} className="text-[#CD5E33]" />
                </div>
                <h3 className="text-lg font-semibold text-[#121317] mb-2">{tpl.name}</h3>
                <p className="text-sm text-[#45474D] leading-relaxed">{tpl.detail}</p>
              </ScrollStaggerItem>
            ))}
          </ScrollStaggerGroup>

          <div className="mt-10 rounded-2xl border border-[#CD5E33]/25 bg-[#FFF9F6] p-6 md:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <div className="font-['JetBrains_Mono'] text-[11px] uppercase tracking-[0.14em] text-[#CD5E33] font-semibold mb-1.5">
                ACTIVE V2 ROADMAP · MULTI-TENANT + AURA AI
              </div>
              <h3 className="text-lg md:text-xl font-medium text-[#121317] mb-2">
                Expanding from proven Primary &amp; Nursery schools to multi-tenant Secondary &amp; AI workflows.
              </h3>
              <p className="text-sm text-[#45474D] leading-relaxed">
                Alongside our live UNEB Primary (P.1–P.7), Nursery, and Theology RTL core, v2 introduces multi-school tenancy switching, Uganda Secondary O-Level (S.1–S.4 NCDC CBC 20% project + 80% UCE) &amp; A-Level (S.5–S.6 UNEB UACE /20 pts) schemas, AI parent progress briefs, and direct WhatsApp report dispatch.
              </p>
            </div>
            <Link
              to="/demos/academic-control-room"
              className="shrink-0 inline-flex items-center justify-center gap-2 rounded-full bg-[#121317] text-white px-5 py-3 text-sm font-medium hover:bg-[#1E2027] transition-colors"
            >
              Preview v2 Multi-Tenant Sandbox →
            </Link>
          </div>
        </div>
      </section>

      {/* Architecture Pillars */}
      <section className="py-20 md:py-24 bg-[#F8F9FC] border-b border-[rgba(18,19,23,0.08)]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="max-w-2xl mb-12">
            <div className="inline-flex items-center gap-2 mb-3">
              <Database size={15} className="text-[#0F4D25]" />
              <span className="font-['JetBrains_Mono'] text-[11px] font-medium uppercase tracking-[0.15em] text-[#45474D]">
                UNDER THE HOOD
              </span>
            </div>
            <h2 className="arch-display-lg text-[#121317] mb-3">
              Engineered for Ugandan school reality, not brittle demos.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {ARCHITECTURE_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-2xl bg-white p-7 border border-[rgba(18,19,23,0.08)] shadow-2xs"
                >
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center mb-4"
                    style={{ backgroundColor: `${pillar.accent}12`, color: pillar.accent }}
                  >
                    <Icon size={20} />
                  </div>
                  <h3 className="text-xl font-[500] text-[#121317] mb-2">{pillar.title}</h3>
                  <p className="text-[15px] text-[#45474D] leading-relaxed">{pillar.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Onboarding, Ownership & Direct Channels */}
      <section className="py-20 md:py-24 bg-[#121317] text-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 mb-5">
                <Sparkles size={13} className="text-[#F4A282]" />
                <span className="font-['JetBrains_Mono'] text-[10.5px] uppercase tracking-[0.14em] text-[#F4A282]">
                  SCHOOL ONBOARDING · 2–4 WEEKS
                </span>
              </div>
              <h2 className="arch-display-lg text-white mb-4">
                Deploy across your school before next term exams.
              </h2>
              <p className="text-base text-[#B6BAC7] leading-relaxed mb-7 max-w-2xl">
                We migrate existing Excel/CSV rosters, configure your UNEB and/or Theology grading rules, white-label every A4 template with your crest and stamp, and train your staff in person or remotely across Uganda.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={getWhatsAppHref(
                    "Smart Report Engine",
                    "Hello Arch Computing! We'd like to schedule a Smart Report Engine demo for our school administration team."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="arch-cta-accent px-6 py-3.5 rounded-full text-white text-sm font-medium inline-flex items-center gap-2.5"
                >
                  <WhatsAppIcon size={17} />
                  <span>Chat About School Setup</span>
                </a>
                <a
                  href={getPhoneHref()}
                  className="px-5 py-3.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 text-white text-sm font-medium inline-flex items-center gap-2 transition-colors"
                >
                  <Phone size={15} className="shrink-0" />
                  <span>{BRAND.phoneDisplay}</span>
                </a>
                <a
                  href={getMailtoHref(
                    "Smart Report Engine",
                    "School Onboarding Inquiry — Smart Report Engine"
                  )}
                  className="px-5 py-3.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 text-white text-sm font-medium inline-flex items-center gap-2 transition-colors"
                >
                  <Mail size={15} className="text-[#CD5E33] shrink-0" />
                  <span>Email Team</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-white/6 border border-white/12 p-6 md:p-7 space-y-5">
                <div>
                  <div className="font-['JetBrains_Mono'] text-[11px] uppercase tracking-[0.14em] text-[#A1A6B3]">
                    MILESTONE BILLING &amp; OWNERSHIP
                  </div>
                  <div className="text-xl font-medium text-white mt-1">
                    100% Data &amp; Asset Ownership
                  </div>
                </div>

                <div className="space-y-3 text-sm text-[#D1D5DB]">
                  <div className="flex items-start gap-2.5">
                    <KeyRound size={16} className="text-[#F4A282] shrink-0 mt-0.5" />
                    <span>Zero per-student ransom traps — your institution owns its full PostgreSQL ledger and exports.</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <ShieldCheck size={16} className="text-emerald-400 shrink-0 mt-0.5" />
                    <span>Milestone payments tied to live staging verification and successful batch A4 report testing.</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/12">
                  <div className="font-['JetBrains_Mono'] text-[10.5px] uppercase tracking-[0.13em] text-[#A1A6B3] mb-3">
                    ACCEPTED UGANDA &amp; GLOBAL RAILS
                  </div>
                  <PaymentRailsStrip dark />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-20 md:py-24 bg-white border-b border-[rgba(18,19,23,0.08)]">
        <div className="max-w-4xl mx-auto px-6 md:px-12">
          <div className="text-center mb-12">
            <span className="font-['JetBrains_Mono'] text-[11px] font-medium uppercase tracking-[0.15em] text-[#CD5E33]">
              SCHOOL QUESTIONS ANSWERED
            </span>
            <h2 className="arch-display-md text-[#121317] mt-2">
              Everything principals &amp; directors ask before onboarding
            </h2>
          </div>

          <div className="divide-y divide-[rgba(18,19,23,0.09)] border-t border-b border-[rgba(18,19,23,0.09)]">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="py-5">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="text-base md:text-lg font-medium text-[#121317]">{item.q}</span>
                    <span className="w-8 h-8 rounded-full bg-[#F8F9FC] border border-[rgba(18,19,23,0.08)] flex items-center justify-center shrink-0 text-[#121317]">
                      {isOpen ? <Minus size={15} /> : <Plus size={15} />}
                    </span>
                  </button>
                  {isOpen && (
                    <p className="mt-3 pr-10 text-[15px] text-[#45474D] leading-relaxed">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <WhatHappensNextSection />
      <CTASection />
    </div>
  );
}
