import { lazy, useState } from "react";
import { Link } from "react-router";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Database,
  FileText,
  KeyRound,
  Layers,
  Play,
  RefreshCw,
  ShieldCheck,
  WifiOff,
} from "lucide-react";
import { WorkShowcase } from "../../components/WorkShowcase";
import { HeroAtmosphere } from "../../components/shared/HeroAtmosphere";
import { LazySection } from "../../components/shared/LazySection";
import { ScrollReveal } from "../../components/shared/ScrollMotion";

const DeliveryPipelineSection = lazy(() =>
  import("../../components/shared/DeliveryPipelineSection").then((m) => ({ default: m.DeliveryPipelineSection }))
);
const WhatHappensNextSection = lazy(() =>
  import("../../components/shared/WhatHappensNextSection").then((m) => ({ default: m.WhatHappensNextSection }))
);
const CTASection = lazy(() =>
  import("../../components/CTASection").then((m) => ({ default: m.CTASection }))
);

interface ArchitectureLayer {
  id: string;
  code: string;
  title: string;
  shortLabel: string;
  badge: string;
  headline: string;
  summary: string;
  icon: typeof WifiOff;
  guarantees: string[];
  traceTitle: string;
  traceSteps: {
    step: string;
    detail: string;
    status: string;
  }[];
  verifiedStat: string;
}

const ARCHITECTURE_LAYERS: ArchitectureLayer[] = [
  {
    id: "indexeddb-offline",
    code: "01",
    title: "01 Offline IndexedDB Layer",
    shortLabel: "Offline IndexedDB Layer",
    badge: "ZERO LOST MARKS ON CAMPUS",
    headline: "Local-first queuing when campus Wi-Fi or mobile data drops.",
    summary:
      "During busy end-of-term grading windows, 20+ teachers cannot stop working whenever campus internet fluctuates. Every mark entry and daily attendance roll call writes immediately to a browser IndexedDB outbox with deterministic local state, so screens stay responsive offline and auto-flush once connectivity returns.",
    icon: WifiOff,
    guarantees: [
      "Optimistic UI updates keep keyboard marks entry instant even at 0 kbps",
      "Each queued mutation carries a client-generated idempotency key and timestamp",
      "Pending sync queue survives browser refreshes and laptop sleep cycles",
    ],
    traceTitle: "OFFLINE MUTATION QUEUE · INDEXEDDB OUTBOX",
    traceSteps: [
      {
        step: "marks.upsert · Cohort P5-B",
        detail: "idempotency_key: mk_8f21a9c4 · cached locally in IndexedDB",
        status: "QUEUED OFFLINE",
      },
      {
        step: "attendance.rollcall · Cohort P3-A",
        detail: "idempotency_key: at_44c9e102 · 28 learner states persisted",
        status: "QUEUED OFFLINE",
      },
      {
        step: "navigator.onLine → true",
        detail: "Background worker drains outbox in chronological order",
        status: "RECONCILING",
      },
    ],
    verifiedStat: "Built for 20+ teachers entering 1,600+ marks records reliably",
  },
  {
    id: "postgres-rls",
    code: "02",
    title: "02 PostgreSQL & Supabase RLS",
    shortLabel: "PostgreSQL & Supabase RLS",
    badge: "IDEMPOTENT RECONCILIATION",
    headline: "Conflict-safe sync keys and strict role-scoped database security.",
    summary:
      "When queued records reach the server, PostgreSQL reconciles them via idempotent sync keys so retries never create duplicate marks or overwritten tallies. Supabase Row-Level Security (RLS) enforces role boundaries directly inside the database across all 19 active staff and 19 active cohorts.",
    icon: Database,
    guarantees: [
      "Idempotent upsert constraints prevent duplicate writes on flaky retries",
      "PostgreSQL RLS policies scope subject teachers, class leads, and leadership",
      "Audit timestamps preserve who logged or updated each assessment score",
    ],
    traceTitle: "POSTGRESQL RECONCILIATION & RLS POLICY GUARD",
    traceSteps: [
      {
        step: "ON CONFLICT (idempotency_key) DO UPDATE",
        detail: "Safely deduplicates replayed requests after intermittent drops",
        status: "COMMITTED",
      },
      {
        step: "RLS Policy: cohort_staff_scope",
        detail: "Verifies staff_id against 19 active staff & assigned cohorts",
        status: "ENFORCED",
      },
      {
        step: "Term Roll-Up Trigger",
        detail: "Recalculates weighted totals across 207 enrolled learners",
        status: "VERIFIED",
      },
    ],
    verifiedStat: "1 system in production · 207 enrolled learners · 19 active cohorts",
  },
  {
    id: "bilingual-pdf",
    code: "03",
    title: "03 Bilingual LTR/RTL PDF Engine",
    shortLabel: "Bilingual LTR/RTL PDF Engine",
    badge: "PRINT-READY COMPOSITE DOSSIERS",
    headline: "Unified English LTR and Arabic RTL report cards compiled in one pass.",
    summary:
      "Dual-curriculum schools often waste days manually formatting separate secular and theology reports in word processors. Our deterministic PDF engine pulls reconciled PostgreSQL records and attendance tallies to render aligned English left-to-right and Arabic right-to-left composite report cards ready for print.",
    icon: FileText,
    guarantees: [
      "True bidirectional English LTR and Arabic RTL typography on a single sheet",
      "Automatic term means, grading keys, and attendance tallies from live data",
      "One-click batch generation across any of the 19 active cohorts",
    ],
    traceTitle: "COMPOSITE REPORT COMPILER · DUAL-CURRICULUM",
    traceSteps: [
      {
        step: "Fetch Cohort Snapshot",
        detail: "Joins secular marks, theology grades, and daily attendance roll-up",
        status: "HYDRATED",
      },
      {
        step: "Bidirectional Layout Pass",
        detail: "Renders English LTR columns alongside native Arabic RTL tables",
        status: "ALIGNED",
      },
      {
        step: "Batch PDF Export",
        detail: "Outputs print-calibrated A4 dossiers with signature & stamp blocks",
        status: "PRINT READY",
      },
    ],
    verifiedStat: "Zero manual desktop publishing per learner across 19 active cohorts",
  },
];

export function CaseStudies() {
  const [activeLayerId, setActiveLayerId] = useState<string>(ARCHITECTURE_LAYERS[0].id);
  const shouldReduceMotion = useReducedMotion();

  const activeLayer =
    ARCHITECTURE_LAYERS.find((layer) => layer.id === activeLayerId) ?? ARCHITECTURE_LAYERS[0];
  const ActiveIcon = activeLayer.icon;

  return (
    <div className="min-h-screen bg-white text-[#121317]">
      {/* Page Hero */}
      <section className="relative overflow-hidden pt-20 sm:pt-24 md:pt-28 lg:pt-36 pb-8 md:pb-14 lg:pb-20 bg-white">
        <HeroAtmosphere variant="brand" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2.5 mb-3.5 md:mb-5">
              <span className="w-5 h-px bg-[#B54D25]" aria-hidden="true" />
              <span className="font-['JetBrains_Mono'] text-[11px] font-medium uppercase tracking-[0.16em] text-[#45474D]">
                ENGINEERING SHOWCASE
              </span>
            </div>

            <h1 className="arch-display-xl text-[clamp(1.85rem,6.8vw,3.625rem)] sm:text-5xl md:text-[58px] leading-[1.08] text-[#121317] mb-3.5 md:mb-5">
              Verified systems in production, and what we’re building next.
            </h1>

            <p className="text-[14.5px] sm:text-base md:text-[18px] text-[#45474D] leading-[1.55] md:leading-[1.65] max-w-2xl mb-6 md:mb-8">
              We don’t pad our portfolio with fictional case studies or inflated numbers. Inspect the real modules of our live Ugandan school platform alongside our internal Labs tools in active development.
            </p>

            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3.5">
              <Link
                to="/products/smart-report-engine"
                className="min-h-[46px] px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-[#B54D25] hover:bg-[#121317] active:scale-[0.97] text-white text-[13.5px] sm:text-sm font-medium inline-flex items-center justify-center gap-2 whitespace-nowrap transition-all"
              >
                <Play size={13} className="fill-current shrink-0" />
                <span className="sm:hidden">Report Engine</span>
                <span className="hidden sm:inline">Explore Smart Report Engine</span>
                <ArrowUpRight size={14} className="shrink-0" />
              </Link>
              <Link
                to="/demos/academic-control-room"
                className="arch-cta-secondary min-h-[46px] px-5 sm:px-6 py-2.5 sm:py-3 rounded-full text-[13.5px] sm:text-sm font-medium inline-flex items-center justify-center gap-2 whitespace-nowrap active:scale-[0.97] transition-all"
              >
                <span>Launch Sandbox</span>
                <ArrowRight size={14} className="shrink-0" />
              </Link>
              <div className="w-full sm:w-auto inline-flex items-center gap-2 text-xs text-[#45474D] pt-1 sm:pt-0">
                <CheckCircle2 size={15} className="text-[#B54D25] shrink-0" />
                <span>2–4 weeks standard · 1–2 weeks Aura AI (Beta)</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <WorkShowcase showIntro={false} />

      {/* System Architecture & Offline-Sync Explorer */}
      <section className="py-10 md:py-16 lg:py-28 bg-[#FAF6F3] border-t border-[rgba(205,94,51,0.18)] overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
          <ScrollReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 md:gap-6 mb-6 md:mb-10 lg:mb-12">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2.5 mb-3 md:mb-4">
                <span className="w-5 h-px bg-[#B54D25]" aria-hidden="true" />
                <span className="font-['JetBrains_Mono'] text-[11px] font-medium uppercase tracking-[0.16em] text-[#45474D]">
                  SYSTEM ARCHITECTURE &amp; OFFLINE-SYNC EXPLORER
                </span>
              </div>
              <h2 className="arch-display-lg text-[clamp(1.6rem,5.8vw,2.625rem)] sm:text-4xl md:text-[42px] text-[#121317] mb-2.5 md:mb-3">
                How records survive drops, reconcile cleanly, and print in two scripts.
              </h2>
              <p className="text-[14.5px] sm:text-base md:text-[17px] text-[#45474D] leading-[1.55]">
                Inspect the three core layers powering our Smart Report Engine &amp; Academic Control Room in live Ugandan production—engineered for real campus connectivity without sacrificing data integrity.
              </p>
            </div>

            <Link
              to="/demos/academic-control-room"
              className="w-fit px-5 py-3 min-h-[44px] rounded-full bg-[#121317] hover:bg-[#B54D25] active:scale-[0.98] text-white text-sm font-medium inline-flex items-center gap-2 transition-all shrink-0"
            >
              <span>Test Offline Sync in Live Sandbox</span>
              <ArrowUpRight size={15} className="shrink-0" />
            </Link>
          </ScrollReveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 items-stretch">
            {/* Layer Selector (Mobile Horizontal Snap Rail -> Tablet 3-Col -> Desktop Vertical) */}
            <div
              tabIndex={0}
              className="lg:col-span-5 flex md:grid md:grid-cols-3 lg:flex lg:flex-col gap-2.5 lg:gap-3.5 overflow-x-auto md:overflow-visible snap-x snap-mandatory hide-scrollbar -mx-4 px-4 md:mx-0 md:px-0 pb-1 md:pb-0 scroll-pl-4"
              role="tablist"
              aria-label="System Architecture Layers"
            >
              {ARCHITECTURE_LAYERS.map((layer) => {
                const LayerIcon = layer.icon;
                const isSelected = layer.id === activeLayer.id;
                return (
                  <button
                    key={layer.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveLayerId(layer.id)}
                    className={`w-[74vw] max-w-[268px] shrink-0 snap-start md:w-auto md:max-w-none text-left rounded-2xl lg:rounded-3xl p-4 lg:p-6 border active:scale-[0.97] transition-all cursor-pointer ${
                      isSelected
                        ? "bg-[#121317] text-white border-[#121317] shadow-[0_14px_34px_rgba(18,19,23,0.12)]"
                        : "bg-white text-[#121317] border-[rgba(18,19,23,0.08)] hover:border-[#CD5E33]/50"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3 mb-2 lg:mb-3">
                      <span
                        className={`font-['JetBrains_Mono'] text-[10.5px] lg:text-[11px] font-medium uppercase tracking-[0.14em] ${
                          isSelected ? "text-[#E87A4F]" : "text-[#45474D]"
                        }`}
                      >
                        LAYER {layer.code}
                      </span>
                      <LayerIcon size={18} strokeWidth={1.65} className={isSelected ? "text-[#E87A4F]" : "text-[#B54D25]"} />
                    </div>

                    <div className="text-[15.5px] lg:text-xl font-[450] tracking-[-0.015em] mb-1 lg:mb-1.5">
                      {layer.title}
                    </div>
                    <p
                      className={`text-[12.5px] lg:text-sm leading-relaxed line-clamp-2 lg:line-clamp-none ${
                        isSelected ? "text-[#C8CDD8]" : "text-[#45474D]"
                      }`}
                    >
                      {layer.headline}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Active Layer Blueprint Panel */}
            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeLayer.id}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  role="tabpanel"
                  className="h-full rounded-3xl bg-white border border-[rgba(18,19,23,0.08)] p-7 md:p-9 flex flex-col justify-between shadow-[0_12px_36px_rgba(18,19,23,0.04)]"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                      <div className="inline-flex items-center gap-3">
                        <ActiveIcon size={24} strokeWidth={1.65} className="text-[#B54D25] shrink-0" />
                        <div>
                          <div className="font-['JetBrains_Mono'] text-[10.5px] font-medium uppercase tracking-[0.14em] text-[#B54D25]">
                            {activeLayer.badge}
                          </div>
                          <h3 className="text-xl sm:text-2xl font-[450] tracking-[-0.02em] text-[#121317]">
                            {activeLayer.title}
                          </h3>
                        </div>
                      </div>

                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F8F9FC] border border-[rgba(18,19,23,0.08)] font-['JetBrains_Mono'] text-[11px] text-[#45474D]">
                        <Layers size={12} className="text-[#B54D25]" />
                        <span>{activeLayer.shortLabel}</span>
                      </span>
                    </div>

                    <p className="text-[15px] md:text-base text-[#45474D] leading-[1.65] mb-6">
                      {activeLayer.summary}
                    </p>

                    <ul className="space-y-2.5 mb-7">
                      {activeLayer.guarantees.map((guarantee) => (
                        <li
                          key={guarantee}
                          className="flex items-start gap-2.5 text-sm text-[#121317]"
                        >
                          <CheckCircle2 size={16} className="text-[#B54D25] shrink-0 mt-0.5" />
                          <span>{guarantee}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Technical Pipeline Trace Card */}
                    <div className="rounded-2xl bg-[#121317] text-white p-5 border border-white/10">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-3 border-b border-white/10">
                        <span className="font-['JetBrains_Mono'] text-[10.5px] font-medium uppercase tracking-[0.14em] text-[#CD5E33] inline-flex items-center gap-2">
                          {activeLayer.id === "indexeddb-offline" ? (
                            <RefreshCw size={12} />
                          ) : activeLayer.id === "postgres-rls" ? (
                            <KeyRound size={12} />
                          ) : (
                            <FileText size={12} />
                          )}
                          <span>{activeLayer.traceTitle}</span>
                        </span>
                        <span className="font-['JetBrains_Mono'] text-[10.5px] text-emerald-400">
                          PRODUCTION PATTERN
                        </span>
                      </div>

                      <div className="space-y-2.5">
                        {activeLayer.traceSteps.map((item) => (
                          <div
                            key={item.step}
                            className="rounded-xl bg-white/[0.04] border border-white/[0.07] px-3.5 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                          >
                            <div>
                              <div className="font-['JetBrains_Mono'] text-xs text-white font-medium">
                                {item.step}
                              </div>
                              <div className="font-['JetBrains_Mono'] text-[11px] text-[#A1A6B3] mt-0.5">
                                {item.detail}
                              </div>
                            </div>
                            <span className="w-fit font-['JetBrains_Mono'] text-[10px] font-medium uppercase tracking-[0.12em] px-2.5 py-1 rounded-full bg-[#CD5E33]/15 text-[#F69D7B] border border-[#CD5E33]/30 shrink-0">
                              {item.status}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 pt-5 border-t border-[rgba(18,19,23,0.08)] flex flex-wrap items-center justify-between gap-4">
                    <div className="inline-flex items-center gap-2 text-xs text-[#45474D]">
                      <ShieldCheck size={15} className="text-[#B54D25] shrink-0" />
                      <span>{activeLayer.verifiedStat}</span>
                    </div>

                    <Link
                      to="/demos/academic-control-room"
                      className="inline-flex items-center gap-2 text-sm font-medium text-[#121317] hover:text-[#B54D25] transition-colors"
                    >
                      <span>Try in Academic Control Room</span>
                      <ArrowUpRight size={15} className="text-[#B54D25]" />
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      <LazySection minHeight="240px">
        <DeliveryPipelineSection surface="whisper" />
      </LazySection>
      <LazySection minHeight="220px">
        <WhatHappensNextSection surface="white" />
      </LazySection>
      <LazySection minHeight="220px">
        <CTASection
          themeKey="education"
          eyebrow="SIMILAR ARCHITECTURE"
          title="Want production-grade operations built for your organization?"
          subtitle="Bring us your operational workflow—we engineer offline-resilient, role-scoped software in 2–4 weeks with Mobile Money or Card milestones and 100% Source Code ownership."
          primaryLabel="Scope a Similar System"
          primaryHref="/contact"
          secondaryLabel="Launch Academic Sandbox"
          secondaryHref="/demos/academic-control-room"
        />
      </LazySection>
    </div>
  );
}

