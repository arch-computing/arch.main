import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { motion, AnimatePresence, useInView, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Bot,
  CalendarCheck,
  CheckCircle2,
  Database,
  FileText,
  GraduationCap,
  Layers,
  Pause,
  Play,
  Shield,
  Sparkles,
  Store,
  WifiOff,
} from "lucide-react";

const WORK_STATUS_TOASTS = [
  "19 cohorts verified · Telemetry synced",
  "Ctrl+S · 84/100 → D2 auto-graded",
  "Bilingual A4 PDF · LTR + RTL aligned",
  "IndexedDB synced · Zero conflicts",
  "10 Present · Auto-synced to reports",
];

interface ShowcaseScreen {
  id: string;
  tabLabel: string;
  eyebrow: string;
  title: string;
  image: string;
  caption: string;
  highlights: string[];
  icon: typeof BarChart3;
}

const SCHOOL_SCREENS: ShowcaseScreen[] = [
  {
    id: "control-room",
    tabLabel: "Control Room",
    eyebrow: "MODULE 01 · OPERATIONS & TELEMETRY",
    title: "Academic & Reporting Control Room",
    image: "/images/showcase/control-room.jpg",
    caption:
      "Live visibility across all 19 cohorts—tracking marks completion, submission deadlines, and term averages across both secular and theology streams.",
    highlights: [
      "Real-time marks completion per cohort",
      "Deadline outlier alerts for school leadership",
      "Unified secular & theology oversight",
    ],
    icon: BarChart3,
  },
  {
    id: "marks-entry",
    tabLabel: "Marks Entry",
    eyebrow: "MODULE 02 · HIGH-THROUGHPUT MATRIX",
    title: "Keyboard-Driven Assessment Grid",
    image: "/images/showcase/marks-entry.jpg",
    caption:
      "Engineered for speed and accuracy during busy end-of-term grading windows—supporting both percentage marks and letter grades with optimistic saving.",
    highlights: [
      "Used by over 20 teachers on desktop & mobile",
      "1,600+ marks records logged in live pipeline",
      "Audit-ready validation with instant mean calculation",
    ],
    icon: Layers,
  },
  {
    id: "report-cards",
    tabLabel: "Bilingual PDF Reports",
    eyebrow: "MODULE 03 · ENGLISH / ARABIC PDF ENGINE",
    title: "Dual-Curriculum Bilingual Report Cards",
    image: "/images/showcase/report-cards.jpg",
    caption:
      "Generates print-ready composite dossiers combining English LTR and Arabic RTL typography, grading keys, attendance summaries, and staff signatures.",
    highlights: [
      "True RTL/LTR bilingual layout fidelity",
      "Batch cohort generation in one click",
      "Zero manual desktop publishing per learner",
    ],
    icon: FileText,
  },
  {
    id: "classes-cohorts",
    tabLabel: "Class Cohorts",
    eyebrow: "MODULE 04 · ENROLLMENT & STREAMS",
    title: "Cohort & Stream Architecture",
    image: "/images/showcase/classes-cohorts.jpg",
    caption:
      "Clean structural mapping for 207 enrolled learners across 19 active cohorts spanning Nursery, Lower Primary, Upper Primary, and Theology.",
    highlights: [
      "207 enrolled learners across 19 active cohorts",
      "Role-scoped access for 19 active staff",
      "IndexedDB offline sync when campus internet drops",
    ],
    icon: GraduationCap,
  },
  {
    id: "attendance-roster",
    tabLabel: "Daily Roll Call",
    eyebrow: "MODULE 05 · ATTENDANCE PIPELINE",
    title: "Daily Attendance & Term Roll-Up",
    image: "/images/showcase/attendance-roster.png",
    caption:
      "Fast daily roll call that feeds directly into end-of-term report card attendance tallies without duplicate paper registers.",
    highlights: [
      "Offline-queued attendance capture",
      "Automatic sync into end-of-term reports",
      "Printable cohort attendance sheets",
    ],
    icon: CalendarCheck,
  },
];

const VERIFIED_METRICS = [
  {
    value: "1",
    label: "System in Production",
    detail: "Live school deployment",
  },
  {
    value: "207",
    label: "Enrolled Learners",
    detail: "Across 19 active cohorts",
  },
  {
    value: "20+ / 19",
    label: "Teachers & Staff",
    detail: "Over 20 teachers · 19 active staff",
  },
  {
    value: "1,600+",
    label: "Marks Records",
    detail: "Logged in live pipeline",
  },
];

const ARCHITECTURE_STACK = [
  "React",
  "Supabase",
  "PostgreSQL",
  "IndexedDB Offline Sync",
  "Bilingual English / Arabic RTL-LTR PDF Engine",
  "Role-Based Access Control",
];

const LABS_INITIATIVES = [
  {
    id: "arch-ai-beta",
    status: "BETA · ACTIVE DEVELOPMENT",
    timeline: "1–2 week integration sprint",
    icon: Bot,
    title: "Aura AI (Beta)",
    summary:
      "Practical workflow automation connected directly to the tools Ugandan teams already use every day—built without fragile AI hype.",
    capabilities: [
      {
        name: "WhatsApp Enquiry Automation",
        desc: "Captures structured client questions, answers standard FAQs from verified business info, and routes qualified leads straight to your team.",
      },
      {
        name: "Scheduled Operational Reports",
        desc: "Compiles daily or weekly summaries of sales, attendance, or pending tasks and delivers them automatically to decision-makers.",
      },
      {
        name: "Receipt & Payment Matching",
        desc: "Cross-checks Mobile Money confirmations and payment references against invoices or orders to cut manual reconciliation time.",
      },
    ],
    ctaLabel: "Explore Aura AI (Beta)",
    ctaHref: "/services/aura-ai",
  },
  {
    id: "sme-momo-templates",
    status: "LABS · REUSABLE ARCHITECTURE",
    timeline: "2–4 week tailored rollout",
    icon: Store,
    title: "SME Operations & MoMo Sync Templates",
    summary:
      "Pre-tested starter foundations for shops, clinics, and service businesses so custom software doesn’t have to start from zero.",
    capabilities: [
      {
        name: "POS, Inventory & Reorder Ledgers",
        desc: "Clean stock movement logs, multi-user permissions, and low-stock alerts designed for tablets, phones, and counter desktops.",
      },
      {
        name: "MTN MoMo & Airtel Money Reconciliation",
        desc: "Structured payment reference tracking alongside milestone invoicing and Card payment records.",
      },
      {
        name: "Offline-Capable Field Capture",
        desc: "IndexedDB-backed forms that keep working during network drops and reconcile cleanly once connectivity returns.",
      },
    ],
    ctaLabel: "See sector use cases",
    ctaHref: "/use-cases?filter=smes",
  },
];

export function WorkShowcase({ showIntro = true }: { showIntro?: boolean }) {
  const galleryRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(galleryRef, { amount: 0.15 });
  const reduceMotion = useReducedMotion();

  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const activeScreen = SCHOOL_SCREENS[activeIndex];
  const ActiveIcon = activeScreen.icon;
  const isPlaying = isInView && !isPaused && !isHovered && !reduceMotion;

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setDirection(1);
      setActiveIndex((prev) => (prev + 1) % SCHOOL_SCREENS.length);
    }, 4800);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const handleSelectScreen = (idx: number) => {
    setDirection(idx >= activeIndex ? 1 : -1);
    setActiveIndex(idx);
    setIsPaused(true);
  };

  return (
    <div className="bg-white">
      {/* SECTION 1: LIVE PRODUCTION CASE STUDY */}
      <section className={`${showIntro ? "py-20 md:py-28" : "py-12 md:py-16"} bg-[#F8F9FC] border-t border-[rgba(18,19,23,0.08)]`}>
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          {showIntro ? (
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2.5 mb-4">
                  <span className="w-5 h-px bg-[#CD5E33]" aria-hidden="true" />
                  <span className="font-['JetBrains_Mono'] text-[11px] font-medium uppercase tracking-[0.16em] text-[#45474D]">
                    PRODUCTION CASE STUDY
                  </span>
                </div>
                <h2 className="text-3xl sm:text-4xl md:text-[42px] font-[450] tracking-[-0.025em] leading-[1.12] text-[#121317]">
                  Smart Report Engine &amp; Academic Control Room
                </h2>
              </div>

              <Link
                to="/resources/case-studies"
                className="w-fit px-5 py-2.5 rounded-full bg-white hover:bg-[#EFF2F7] border border-[rgba(18,19,23,0.1)] text-sm font-medium text-[#121317] inline-flex items-center gap-2 shrink-0"
              >
                <span>Inspect full breakdown</span>
                <ArrowRight size={14} className="text-[#CD5E33]" />
              </Link>
            </div>
          ) : (
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
              <div className="max-w-3xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[rgba(18,19,23,0.08)] mb-4">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="font-['JetBrains_Mono'] text-[11px] font-medium tracking-[0.14em] uppercase text-[#121317]">
                    LIVE PRODUCTION · EDUCATION
                  </span>
                </div>
                <h2 className="text-2xl sm:text-3xl md:text-[38px] font-[450] tracking-[-0.025em] leading-[1.14] text-[#121317] mb-3">
                  Smart Report Engine &amp; Academic Control Room
                </h2>
                <p className="text-base md:text-[17px] text-[#45474D] leading-[1.6]">
                  An end-to-end academic operations platform built for a Ugandan dual-curriculum school—unifying daily attendance, offline-resilient marks entry, and bilingual English/Arabic PDF report generation.
                </p>
              </div>

              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FAF6F3] border border-[rgba(205,94,51,0.22)] text-xs text-[#121317] shrink-0 w-fit">
                <Shield size={14} className="text-[#CD5E33] shrink-0" />
                <span>Institution name omitted for client privacy</span>
              </div>
            </div>
          )}

          {/* Verified Production Metrics */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {VERIFIED_METRICS.map((metric) => (
              <div
                key={metric.label}
                className="bg-white rounded-2xl p-5 md:p-6 border border-[rgba(18,19,23,0.08)]"
              >
                <div className="text-2xl sm:text-3xl font-[500] text-[#121317] tracking-[-0.02em] mb-1">
                  {metric.value}
                </div>
                <div className="text-sm font-medium text-[#121317]">{metric.label}</div>
                <div className="text-xs text-[#6B7280] mt-0.5">{metric.detail}</div>
              </div>
            ))}
          </div>

          {/* Interactive 5-Screen Gallery */}
          <div
            ref={galleryRef}
            onPointerMove={(e) => {
              if (e.pointerType === "mouse") setIsHovered(true);
            }}
            onMouseLeave={() => setIsHovered(false)}
            className="bg-white rounded-3xl border border-[rgba(18,19,23,0.08)] shadow-[0_16px_44px_rgba(18,19,23,0.05)] overflow-hidden mb-10"
          >
            {/* Screen Selector Tabs */}
            <div className="flex items-center justify-between gap-3 p-3 md:p-4 bg-[#F8F9FC] border-b border-[rgba(18,19,23,0.08)]">
              <div className="flex items-center gap-1.5 overflow-x-auto hide-scrollbar min-w-0">
                {SCHOOL_SCREENS.map((screen, idx) => {
                  const Icon = screen.icon;
                  const isActive = activeIndex === idx;
                  return (
                    <button
                      key={screen.id}
                      type="button"
                      onClick={() => handleSelectScreen(idx)}
                      className={`relative shrink-0 flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium active:scale-[0.98] transition-colors whitespace-nowrap ${
                        isActive
                          ? "text-white"
                          : "bg-transparent text-[#45474D] hover:bg-white hover:text-[#121317]"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="workShowcaseTabPill"
                          transition={
                            reduceMotion
                              ? { duration: 0 }
                              : { type: "spring", stiffness: 420, damping: 34 }
                          }
                          className="absolute inset-0 rounded-full bg-[#121317]"
                          aria-hidden="true"
                        />
                      )}
                      <Icon
                        size={15}
                        className={`relative z-10 shrink-0 ${isActive ? "text-[#CD5E33]" : "text-[#6B7280]"}`}
                      />
                      <span className="relative z-10">{screen.tabLabel}</span>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => setIsPaused((p) => !p)}
                aria-label={isPaused ? "Resume live walkthrough" : "Pause live walkthrough"}
                className="hidden sm:inline-flex shrink-0 items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-[rgba(18,19,23,0.1)] hover:border-[rgba(18,19,23,0.22)] font-['JetBrains_Mono'] text-[10.5px] font-medium text-[#121317] transition-all active:scale-[0.98]"
              >
                {isPaused ? (
                  <>
                    <Play size={11} className="text-[#CD5E33] fill-current shrink-0" />
                    <span>Paused</span>
                  </>
                ) : (
                  <>
                    <Pause size={11} className="text-emerald-600 shrink-0" />
                    <span>Live Tour</span>
                  </>
                )}
              </button>
            </div>

            {/* Active Screenshot + Detail */}
            <div className="p-5 md:p-8 lg:p-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-8">
                  <div className="rounded-2xl overflow-hidden border border-[rgba(18,19,23,0.12)] bg-[#121317]">
                    <div className="relative bg-[#121317] px-4 py-2.5 flex items-center justify-between border-b border-white/10">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#CD5E33]/85 shrink-0" />
                        <span className="w-2.5 h-2.5 rounded-full bg-white/20 shrink-0" />
                        <span className="w-2.5 h-2.5 rounded-full bg-white/20 shrink-0" />
                        <span className="ml-2 text-xs text-[#A1A6B3] font-['JetBrains_Mono'] truncate">
                          production // {activeScreen.id}
                        </span>
                      </div>
                      <span className="inline-flex items-center gap-1.5 text-[11px] text-emerald-400 font-['JetBrains_Mono'] shrink-0">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        LIVE SYSTEM
                      </span>
                      {isPlaying && (
                        <motion.div
                          key={`work-prog-${activeIndex}`}
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{ duration: 4.8, ease: "linear" }}
                          className="absolute bottom-0 left-0 right-0 h-[2px] origin-left bg-[#CD5E33]"
                          aria-hidden="true"
                        />
                      )}
                    </div>

                    <div className="relative aspect-[16/9] w-full bg-[#F8F9FC] overflow-hidden">
                      <AnimatePresence mode="wait" custom={direction}>
                        <motion.img
                          key={activeScreen.id}
                          custom={direction}
                          src={activeScreen.image}
                          alt={activeScreen.title}
                          initial={reduceMotion ? false : { opacity: 0, x: direction * 28 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={reduceMotion ? undefined : { opacity: 0, x: -direction * 24 }}
                          transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                          className="w-full h-full object-cover object-top"
                          decoding="async"
                        />
                      </AnimatePresence>
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={`work-toast-${activeIndex}`}
                          initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
                          transition={{ duration: 0.28, delay: reduceMotion ? 0 : 0.12 }}
                          className="hidden sm:inline-flex items-center gap-2 absolute bottom-3 left-3 px-3 py-1.5 rounded-full bg-[#121317]/92 backdrop-blur-md border border-white/15 font-['JetBrains_Mono'] text-[10.5px] text-white shadow-lg"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
                          <span>{WORK_STATUS_TOASTS[activeIndex]}</span>
                        </motion.div>
                      </AnimatePresence>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-4 flex flex-col justify-between">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`work-meta-${activeScreen.id}`}
                      initial={reduceMotion ? false : { opacity: 0, x: direction * 14 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={reduceMotion ? undefined : { opacity: 0, x: -direction * 12 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <div className="inline-flex items-center gap-2 font-['JetBrains_Mono'] text-[11px] font-medium uppercase tracking-[0.14em] text-[#CD5E33] mb-3">
                        <ActiveIcon size={14} />
                        <span>{activeScreen.eyebrow}</span>
                      </div>
                      <h3 className="text-xl md:text-2xl font-[450] tracking-[-0.02em] text-[#121317] mb-3">
                        {activeScreen.title}
                      </h3>
                      <p className="text-[15px] text-[#45474D] leading-relaxed mb-6">
                        {activeScreen.caption}
                      </p>

                      <div className="space-y-2.5 pt-5 border-t border-[rgba(18,19,23,0.08)]">
                        {activeScreen.highlights.map((item) => (
                          <div key={item} className="flex items-start gap-2.5 text-sm text-[#121317]">
                            <CheckCircle2 size={16} className="text-[#CD5E33] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              {/* 5-Thumbnail Quick Strip (all 5 real screenshots visible together) */}
              <div className="mt-8 pt-6 border-t border-[rgba(18,19,23,0.08)]">
                <div className="flex items-center justify-between mb-3">
                  <span className="font-['JetBrains_Mono'] text-[11px] uppercase tracking-[0.14em] text-[#6B7280]">
                    ALL 5 PRODUCTION MODULES
                  </span>
                  <span className="text-xs text-[#6B7280]">
                    Select any screen to inspect
                  </span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                  {SCHOOL_SCREENS.map((screen, idx) => {
                    const isActive = activeIndex === idx;
                    return (
                      <button
                        key={screen.id}
                        type="button"
                        onClick={() => handleSelectScreen(idx)}
                        className={`group text-left rounded-2xl overflow-hidden border transition-all p-1.5 ${
                          isActive
                            ? "border-[#CD5E33] bg-[#FAF6F3]"
                            : "border-[rgba(18,19,23,0.08)] bg-[#F8F9FC] hover:border-[rgba(18,19,23,0.2)]"
                        }`}
                      >
                        <div className="aspect-[16/10] w-full rounded-xl overflow-hidden bg-white mb-2">
                          <img
                            src={screen.image}
                            alt={screen.tabLabel}
                            className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-300"
                            loading="lazy"
                            decoding="async"
                          />
                        </div>
                        <div className="px-1.5 pb-1">
                          <div className="text-xs font-medium text-[#121317] truncate">
                            {screen.tabLabel}
                          </div>
                          <div className="font-['JetBrains_Mono'] text-[10px] text-[#6B7280] truncate">
                            0{idx + 1}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Challenge -> Architecture -> Verified Outcomes Breakdown */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-8">
            <div className="bg-white rounded-3xl border border-[rgba(18,19,23,0.08)] p-7">
              <div className="font-['JetBrains_Mono'] text-[11px] font-medium uppercase tracking-[0.14em] text-[#CD5E33] mb-3">
                01 · THE CHALLENGE
              </div>
              <h3 className="text-xl font-[450] tracking-[-0.02em] text-[#121317] mb-3">
                Dual-curriculum bottlenecks &amp; fragile connectivity
              </h3>
              <p className="text-[15px] text-[#45474D] leading-relaxed">
                End-of-term reporting across secular and theology streams relied on fragmented spreadsheets and manual document formatting. Teachers needed reliable marks entry that wouldn’t lose work when campus internet dropped, while leadership needed real-time visibility across 19 cohorts.
              </p>
            </div>

            <div className="bg-white rounded-3xl border border-[rgba(18,19,23,0.08)] p-7">
              <div className="font-['JetBrains_Mono'] text-[11px] font-medium uppercase tracking-[0.14em] text-[#CD5E33] mb-3">
                02 · THE ARCHITECTURE
              </div>
              <h3 className="text-xl font-[450] tracking-[-0.02em] text-[#121317] mb-3">
                Offline-first React, Supabase &amp; bilingual PDF engine
              </h3>
              <p className="text-[15px] text-[#45474D] leading-relaxed">
                We engineered a React + Supabase platform backed by IndexedDB offline synchronization so marks and attendance queue safely on device and sync when online. A dedicated client-side bilingual PDF engine composes English LTR and Arabic RTL report cards cleanly in batches.
              </p>
            </div>

            <div className="bg-white rounded-3xl border border-[rgba(18,19,23,0.08)] p-7">
              <div className="font-['JetBrains_Mono'] text-[11px] font-medium uppercase tracking-[0.14em] text-[#CD5E33] mb-3">
                03 · VERIFIED OUTCOMES
              </div>
              <h3 className="text-xl font-[450] tracking-[-0.02em] text-[#121317] mb-3">
                Daily adoption across teachers &amp; administration
              </h3>
              <ul className="space-y-2.5 text-[15px] text-[#45474D]">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 size={16} className="text-[#CD5E33] shrink-0 mt-1" />
                  <span>1 production system running across 19 active cohorts and 207 enrolled learners</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 size={16} className="text-[#CD5E33] shrink-0 mt-1" />
                  <span>Used by over 20 teachers and 19 active staff with role-scoped access</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 size={16} className="text-[#CD5E33] shrink-0 mt-1" />
                  <span>1,600+ marks records logged into the live pipeline with one-click bilingual PDF output</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Stack & Privacy Footer Bar */}
          <div className="bg-white rounded-2xl border border-[rgba(18,19,23,0.08)] p-5 md:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-['JetBrains_Mono'] text-[11px] uppercase tracking-[0.14em] text-[#6B7280] mr-2 flex items-center gap-1.5">
                <Database size={13} className="text-[#CD5E33]" />
                Stack:
              </span>
              {ARCHITECTURE_STACK.map((tech) => (
                <span
                  key={tech}
                  className="font-['JetBrains_Mono'] text-xs px-3 py-1 rounded-full bg-[#F8F9FC] border border-[rgba(18,19,23,0.08)] text-[#121317]"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-2 text-xs text-[#6B7280] shrink-0">
              <WifiOff size={14} className="text-[#CD5E33] shrink-0" />
              <span>Offline-resilient architecture · Client school identity kept confidential</span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: LABS & ACTIVE DEVELOPMENT */}
      <section className="py-20 md:py-28 bg-white border-t border-[rgba(18,19,23,0.08)]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="max-w-2xl mb-12 md:mb-14">
            <div className="inline-flex items-center gap-2.5 mb-4">
              <span className="w-5 h-px bg-[#CD5E33]" aria-hidden="true" />
              <span className="font-['JetBrains_Mono'] text-[11px] font-medium uppercase tracking-[0.16em] text-[#45474D]">
                LABS &amp; ACTIVE DEVELOPMENT
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-[42px] font-[450] tracking-[-0.025em] leading-[1.12] text-[#121317] mb-4">
              Internal tools &amp; reusable templates we’re actively building.
            </h2>
            <p className="text-base md:text-[17px] text-[#45474D] leading-[1.6]">
              We keep a strict line between live client production and R&amp;D. Alongside client engagements, our team develops reusable automation and Ugandan SME foundations so new builds launch faster.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {LABS_INITIATIVES.map((lab) => {
              const Icon = lab.icon;
              return (
                <article
                  key={lab.id}
                  className="rounded-3xl bg-[#F8F9FC] border border-[rgba(18,19,23,0.08)] p-7 md:p-9 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                      <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FAF6F3] border border-[rgba(205,94,51,0.22)] font-['JetBrains_Mono'] text-[11px] font-medium uppercase tracking-[0.12em] text-[#B54D25]">
                        <Sparkles size={12} className="text-[#CD5E33]" />
                        {lab.status}
                      </span>
                      <span className="font-['JetBrains_Mono'] text-xs text-[#45474D] px-3 py-1 rounded-full bg-white border border-[rgba(18,19,23,0.08)]">
                        {lab.timeline}
                      </span>
                    </div>

                    <div className="flex items-center gap-3.5 mb-4">
                      <div className="w-11 h-11 rounded-2xl bg-[#121317] text-white flex items-center justify-center shrink-0">
                        <Icon size={20} strokeWidth={1.7} />
                      </div>
                      <h3 className="text-2xl font-[450] tracking-[-0.02em] text-[#121317]">
                        {lab.title}
                      </h3>
                    </div>

                    <p className="text-[15px] text-[#45474D] leading-relaxed mb-7">
                      {lab.summary}
                    </p>

                    <div className="space-y-4 mb-8">
                      {lab.capabilities.map((cap) => (
                        <div
                          key={cap.name}
                          className="bg-white rounded-2xl border border-[rgba(18,19,23,0.07)] p-4"
                        >
                          <div className="text-sm font-medium text-[#121317] mb-1">
                            {cap.name}
                          </div>
                          <p className="text-[13.5px] text-[#45474D] leading-relaxed">
                            {cap.desc}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-5 border-t border-[rgba(18,19,23,0.08)] flex flex-wrap items-center justify-between gap-4">
                    <Link
                      to={lab.ctaHref}
                      className="inline-flex items-center gap-2 text-sm font-medium text-[#121317] hover:text-[#CD5E33]"
                    >
                      <span>{lab.ctaLabel}</span>
                      <ArrowUpRight size={15} className="text-[#CD5E33]" />
                    </Link>

                    <Link
                      to="/contact"
                      className="px-4 py-2 rounded-full bg-white hover:bg-[#EFF2F7] border border-[rgba(18,19,23,0.1)] text-xs font-medium text-[#121317]"
                    >
                      Request early access
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
