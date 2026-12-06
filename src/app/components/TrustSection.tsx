import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import {
  BarChart3,
  FileText,
  GraduationCap,
  CalendarCheck,
  CheckCircle2,
  Layers,
  ArrowRight,
} from "lucide-react";
import { ScrollReveal, ScrollStaggerGroup, ScrollStaggerItem } from "./shared/ScrollMotion";
import { useAutoShowcase } from "../hooks/useAutoShowcase";

const LIVE_STATUS_TOASTS = [
  "19 cohorts verified · Reporting cycle live",
  "Ctrl+S · Saved to PowerSync WA-SQLite",
  "6 Print-Locked A4 Templates · LTR + RTL",
  "Supabase PostgreSQL RLS · Zero conflicts",
  "Daily Roll Call synced to Term Reports",
];

const SHOWCASE_SCREENS = [
  {
    id: "control-room",
    title: "Control Room",
    label: "Reporting-Cycle Pipeline",
    icon: BarChart3,
    image: "/images/showcase/control-room.jpg",
    headline: "Academic & Reporting Control Room",
    description:
      "Real-time cohort telemetry tracking every stream from Marks Entered through Verified, Remarks & Stamp, Head Approval, and Batch A4 Print.",
    specs: ["5-stage reporting pipeline", "Anomaly flags for missing remarks", "PowerSync WA-SQLite health"],
    tech: ["PowerSync SQLite", "Supabase RLS", "Reporting Engine"],
  },
  {
    id: "marks-entry",
    title: "Marks Entry",
    label: "Dual-Curriculum Matrix",
    icon: Layers,
    image: "/images/showcase/marks-entry.jpg",
    headline: "High-Throughput Assessment Matrix",
    description:
      "Keyboard-navigable marks entry used by 20+ teachers simultaneously across BOT, MOT & EOT assessments with live UNEB D1–F9 and Arabic IPLE grading.",
    specs: ["Keyboard shortcuts (Ctrl+S)", "Instant UNEB aggregate calc", "0–100 validation guardrails"],
    tech: ["TanStack Matrix", "UNEB D1–F9", "Optimistic UI"],
  },
  {
    id: "report-cards",
    title: "Report Studio",
    label: "Bilingual A4 Print Engine",
    icon: FileText,
    image: "/images/showcase/report-cards.jpg",
    headline: "6 Print-Locked Bilingual Report Cards",
    description:
      "Automated batch generation of English LTR and Arabic Theology RTL dossiers featuring Arabic-Indic numerals, dynamic dated stamps, and clean signatures.",
    specs: ["Pre-Print QA overflow guard", "RTL Arabic-Indic numerals", "StampGenerator & Ink cleanup"],
    tech: ["CSS @page A4 Lock", "RTL Arabic Script", "Pre-Print QA"],
  },
  {
    id: "classes-cohorts",
    title: "Class Cohorts",
    label: "White-Label & RLS",
    icon: GraduationCap,
    image: "/images/showcase/classes-cohorts.jpg",
    headline: "19 Cohorts & White-Label Identity",
    description:
      "Structured enrollment across Nursery, Lower/Upper Primary, and Theology tracks with custom school accents checked by automated WCAG AA contrast guards.",
    specs: ["19 active cohorts", "WCAG AA brand accent guard", "Server-side PostgreSQL RLS"],
    tech: ["PostgreSQL RLS", "WCAG Contrast Guard", "White-Label"],
  },
  {
    id: "attendance-roster",
    title: "Daily Roll Call",
    label: "Offline-First Attendance",
    icon: CalendarCheck,
    image: "/images/showcase/attendance-roster.png",
    headline: "Class Attendance & Daily Roll Call",
    description:
      "Touch-ready classroom roll call resilient to campus Wi-Fi drops, rolling cumulative term attendance automatically onto printed report cards.",
    specs: ["Auto-syncs to EOT reports", "Local WA-SQLite offline queue", "Serwist PWA offline shell"],
    tech: ["Serwist PWA", "Offline Queue", "Touch Ready"],
  },
];

const VERIFIED_STATS = [
  { value: "1", label: "System in Production", sub: "Active school deployment" },
  { value: "207", label: "Enrolled Learners", sub: "Managed across 19 cohorts" },
  { value: "20+ / 19", label: "Teachers & Staff", sub: "Over 20 teachers · 19 active staff" },
  { value: "1,600+", label: "Marks Records", sub: "Logged in live pipeline" },
];

export function TrustSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  const [activeTab, setActiveTab] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);

  useEffect(() => {
    SHOWCASE_SCREENS.forEach((s) => {
      const img = new Image();
      img.src = s.image;
    });
  }, []);

  const {
    isInView,
    isAutoPlaying,
    pause,
    hoverHandlers,
  } = useAutoShowcase({
    containerRef: sectionRef,
    firstDelayMs: 2000,
    intervalMs: 5200,
    onTick: () => {
      setDirection(1);
      setActiveTab((prev) => (prev + 1) % SHOWCASE_SCREENS.length);
    },
  });

  const activeScreen = SHOWCASE_SCREENS[activeTab];
  const isPlaying = isInView && isAutoPlaying;

  const handleSelectTab = (idx: number) => {
    setDirection(idx >= activeTab ? 1 : -1);
    setActiveTab(idx);
    pause();
  };

  return (
    <section
      ref={sectionRef}
      id="proof"
      className="py-12 md:py-24 bg-[#F8F9FC] border-t border-[rgba(18,19,23,0.08)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
        {/* Header */}
        <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-5 md:gap-6 mb-7 md:mb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[rgba(18,19,23,0.08)] mb-3 md:mb-4">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="font-['JetBrains_Mono'] text-[11px] font-medium tracking-[0.14em] uppercase text-[#121317]">
                VERIFIED IN PRODUCTION
              </span>
            </div>

            <h2 className="text-[clamp(1.75rem,5.2vw,2.625rem)] font-[450] tracking-[-0.025em] leading-[1.12] text-[#121317] mb-2.5 md:mb-3">
              Smart Report Engine &amp; Control Room.
            </h2>

            <p className="text-[15px] md:text-[17px] text-[#374151] leading-[1.6]">
              Instead of generic portfolio mockups, inspect every real module of our live Ugandan school operations and bilingual reporting system.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <Link
              to="/products/smart-report-engine"
              className="w-fit min-h-[44px] px-5 py-2.5 rounded-full bg-[#121317] hover:bg-[#2F3034] active:scale-[0.97] text-sm font-medium text-white inline-flex items-center gap-2 transition-all"
            >
              <span>Explore Smart Report Engine</span>
              <ArrowRight size={14} className="text-[#CD5E33] shrink-0" />
            </Link>
            <Link
              to="/demos/academic-control-room"
              className="w-fit min-h-[44px] px-5 py-2.5 rounded-full bg-white hover:bg-[#EFF2F7] active:scale-[0.97] border border-[rgba(18,19,23,0.1)] text-sm font-medium text-[#121317] inline-flex items-center gap-2 transition-all"
            >
              <span>Launch Live Sandbox</span>
            </Link>
          </div>
        </ScrollReveal>

        {/* Verified Stats Strip */}
        <ScrollStaggerGroup className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4 mb-5 md:mb-8">
          {VERIFIED_STATS.map((stat) => (
            <ScrollStaggerItem
              key={stat.label}
              className="bg-white rounded-2xl p-3.5 sm:p-5 md:p-6 border border-[rgba(18,19,23,0.08)] hover:border-[rgba(18,19,23,0.16)] md:hover:-translate-y-0.5 md:hover:shadow-[0_8px_24px_rgba(18,19,23,0.04)] transition-all duration-200"
            >
              <div className="text-xl sm:text-2xl md:text-3xl font-[500] text-[#121317] tracking-[-0.02em] mb-1">
                {stat.value}
              </div>
              <div className="text-[13px] sm:text-sm font-medium text-[#121317] leading-snug">{stat.label}</div>
              <div className="text-[11.5px] sm:text-[13px] text-[#4B5563] mt-0.5 leading-snug">{stat.sub}</div>
            </ScrollStaggerItem>
          ))}
        </ScrollStaggerGroup>

        {/* Interactive Screenshot Frame */}
        <ScrollReveal y={20}>
          <div
            className="bg-white rounded-2xl sm:rounded-3xl border border-[rgba(18,19,23,0.08)] shadow-[0_16px_44px_rgba(18,19,23,0.05)] overflow-hidden"
            {...hoverHandlers}
          >
            {/* Tabs Bar */}
            <div className="flex items-center justify-between gap-3 p-2.5 sm:p-3 md:p-4 bg-[#F8F9FC] border-b border-[rgba(18,19,23,0.08)]">
              <div className="flex items-center gap-1.5 overflow-x-auto hide-scrollbar min-w-0">
                {SHOWCASE_SCREENS.map((screen, idx) => {
                  const Icon = screen.icon;
                  const isActive = activeTab === idx;
                  return (
                    <button
                      key={screen.id}
                      type="button"
                      onClick={() => handleSelectTab(idx)}
                      className={`relative shrink-0 min-h-[44px] flex items-center gap-2 px-3.5 sm:px-4 py-2.5 rounded-full text-[13px] sm:text-sm font-medium transition-colors active:scale-[0.97] whitespace-nowrap cursor-pointer ${
                        isActive ? "text-white" : "text-[#45474D] hover:bg-white hover:text-[#121317]"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="trustTabPill"
                          transition={
                            reduceMotion
                              ? { duration: 0.16 }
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
                      <span className="relative z-10">{screen.title}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Screen View */}
            <div className="p-4 sm:p-6 md:p-9">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-7 lg:gap-8 items-center">
                <div className="lg:col-span-8">
                  <div className="rounded-xl sm:rounded-2xl overflow-hidden border border-[rgba(18,19,23,0.1)] ring-1 ring-inset ring-black/10 bg-[#121317]">
                    <div className="relative bg-[#121317] px-3.5 sm:px-4 py-2 sm:py-2.5 flex items-center justify-between gap-2 border-b border-white/10">
                      <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#CD5E33]/80 shrink-0" />
                        <span className="w-2.5 h-2.5 rounded-full bg-white/20 shrink-0" />
                        <span className="w-2.5 h-2.5 rounded-full bg-white/20 shrink-0" />
                        <span className="ml-1.5 sm:ml-2 text-[11px] sm:text-xs text-[#A1A6B3] font-['JetBrains_Mono'] truncate">
                          arch-engine // {activeScreen.id}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="inline-flex items-center gap-1.5 text-[10px] sm:text-[11px] text-emerald-400 font-['JetBrains_Mono']">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                          LIVE PRODUCTION
                        </span>
                      </div>

                      {/* GPU progress track under window top chrome */}
                      {isPlaying && (
                        <motion.div
                          key={`prog-${activeTab}`}
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{ duration: 5.2, ease: "linear" }}
                          className="absolute bottom-0 left-0 right-0 h-[2px] origin-left bg-[#CD5E33]"
                          aria-hidden="true"
                        />
                      )}
                    </div>

                    <div className="relative aspect-[16/9] w-full bg-[#F8F9FC] overflow-hidden">
                      <AnimatePresence custom={direction} initial={false}>
                        <motion.img
                          key={activeScreen.id}
                          custom={direction}
                          src={activeScreen.image}
                          alt={activeScreen.headline}
                          loading="lazy"
                          initial={reduceMotion ? false : { opacity: 0, x: direction * 18 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={reduceMotion ? undefined : { opacity: 0, x: -direction * 14 }}
                          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                          className="absolute inset-0 w-full h-full object-cover object-top"
                          decoding="async"
                        />
                      </AnimatePresence>

                      {/* Live module telemetry toast */}
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={`toast-${activeTab}`}
                          initial={reduceMotion ? false : { opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={reduceMotion ? undefined : { opacity: 0, y: -4 }}
                          transition={{ duration: 0.24, delay: reduceMotion ? 0 : 0.08 }}
                          className="hidden sm:inline-flex items-center gap-2 absolute bottom-3 left-3 px-3 py-1.5 rounded-full bg-[#121317]/92 backdrop-blur-md border border-white/15 font-['JetBrains_Mono'] text-[10.5px] text-white shadow-lg"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
                          <span>{LIVE_STATUS_TOASTS[activeTab]}</span>
                        </motion.div>
                      </AnimatePresence>
                    </div>
                  </div>

                  <p className="text-[11.5px] sm:text-xs text-[#4B5563] mt-2 font-medium">
                    Client institution name withheld for operational privacy.
                  </p>
                </div>

                <div className="lg:col-span-4 flex flex-col justify-between min-h-[420px] min-[375px]:min-h-[385px] sm:min-h-[340px] lg:min-h-[385px]">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={`meta-${activeScreen.id}`}
                      initial={reduceMotion ? false : { opacity: 0, x: direction * 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={reduceMotion ? undefined : { opacity: 0, x: -direction * 8 }}
                      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                      className="flex flex-col justify-between h-full"
                    >
                      <div>
                        <div className="font-['JetBrains_Mono'] text-[11px] sm:text-xs font-medium uppercase tracking-[0.14em] text-[#B54D25] mb-1.5 sm:mb-2">
                          {activeScreen.label}
                        </div>
                        <h3 className="text-lg sm:text-xl md:text-2xl font-[450] tracking-[-0.02em] text-[#121317] mb-2 sm:mb-3 leading-snug">
                          {activeScreen.headline}
                        </h3>
                        <p className="text-sm md:text-[15.5px] text-[#374151] leading-relaxed mb-4 md:mb-6">
                          {activeScreen.description}
                        </p>

                        <div className="space-y-2 md:space-y-2.5 mb-4 md:mb-7">
                          {activeScreen.specs.map((spec) => (
                            <div key={spec} className="flex items-start gap-2 sm:gap-2.5 text-[13.5px] sm:text-sm text-[#121317]">
                              <CheckCircle2 size={15} className="text-[#CD5E33] shrink-0 mt-0.5" />
                              <span>{spec}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="pt-3.5 md:pt-5 border-t border-[rgba(18,19,23,0.08)]">
                        <div className="font-['JetBrains_Mono'] text-[11px] sm:text-xs text-[#4B5563] font-medium uppercase tracking-[0.12em] mb-2">
                          Architecture Stack
                        </div>
                        <div className="flex flex-wrap gap-1.5 sm:gap-2">
                          {activeScreen.tech.map((t) => (
                            <span
                              key={t}
                              className="font-['JetBrains_Mono'] text-[11px] sm:text-xs px-2.5 sm:px-3 py-1 rounded-full bg-[#F8F9FC] border border-[rgba(18,19,23,0.08)] text-[#121317]"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
