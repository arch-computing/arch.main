import { useRef, useState } from "react";
import { Link } from "react-router";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  CheckCircle2,
  GraduationCap,
  ShoppingCart,
  Bot,
  Wifi,
  WifiOff,
  RefreshCw,
  ShieldCheck,
  UserCheck,
  AlertTriangle,
} from "lucide-react";
import { useAutoShowcase } from "../../hooks/useAutoShowcase";
import {
  AirtelMoneyIcon,
  CardRailIcon,
  MtnMomoIcon,
  WhatsAppIcon,
} from "./ChannelBrandIcons";
import { ScrollReveal } from "./ScrollMotion";

type DemoTab = "academic" | "commerce" | "aura";

const TABS: { id: DemoTab; label: string; tag: string; Icon: typeof GraduationCap }[] = [
  { id: "academic", label: "Academic Control Room", tag: "Live School Proof", Icon: GraduationCap },
  { id: "commerce", label: "Retail POS & MoMo", tag: "Commerce Flow", Icon: ShoppingCart },
  { id: "aura", label: "Arch Agent Control Tower", tag: "Governance & Guardrails", Icon: Bot },
];

export function InteractiveDemosSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const reduceMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState<DemoTab>("academic");
  const activeTabRef = useRef<DemoTab>("academic");
  const [direction, setDirection] = useState<1 | -1>(1);
  const [demoPulseTarget, setDemoPulseTarget] = useState<string | null>(null);
  const beatRef = useRef(0);

  // Academic tab state
  const [academicRole, setAcademicRole] = useState<"Principal" | "Teacher">("Teacher");
  const [offlineMode, setOfflineMode] = useState(false);
  const [queuedRecords, setQueuedRecords] = useState(2);
  const [sampleScore, setSampleScore] = useState(84);

  // Commerce tab state
  const [qty, setQty] = useState(2);
  const [payRail, setPayRail] = useState<"MTN MoMo" | "Airtel Money" | "Card">("MTN MoMo");
  const [paymentSettled, setPaymentSettled] = useState(false);

  // Arch Agent tab state
  const [aiScenario, setAiScenario] = useState<"whatsapp" | "momo" | "sql">("whatsapp");
  const [humanStatus, setHumanStatus] = useState<"pending" | "approved" | "escalated">("pending");

  const computedGrade =
    sampleScore >= 85 ? "D1" : sampleScore >= 75 ? "D2" : sampleScore >= 65 ? "C3" : "C4";
  const orderTotalUgx = qty * 45000;

  const advanceTabInternal = (nextTab: DemoTab) => {
    const curIdx = TABS.findIndex((t) => t.id === activeTabRef.current);
    const nextIdx = TABS.findIndex((t) => t.id === nextTab);
    setDirection(nextIdx >= curIdx ? 1 : -1);
    activeTabRef.current = nextTab;
    setActiveTab(nextTab);
  };

  const {
    pause: pauseAutoShowcase,
    hoverHandlers,
  } = useAutoShowcase({
    containerRef: sectionRef,
    firstDelayMs: 1600,
    intervalMs: 3600,
    onTick: () => {
      const nextBeat = (beatRef.current + 1) % 11;
      beatRef.current = nextBeat;

      switch (nextBeat) {
        case 0:
          advanceTabInternal("academic");
          setAcademicRole("Teacher");
          setOfflineMode(false);
          setQueuedRecords(2);
          setSampleScore(84);
          setDemoPulseTarget("academic-offline");
          break;
        case 1:
          setOfflineMode(true);
          setQueuedRecords(3);
          setDemoPulseTarget("academic-offline");
          break;
        case 2:
          setSampleScore(89);
          setQueuedRecords(4);
          setDemoPulseTarget("academic-score");
          break;
        case 3:
          setAcademicRole("Principal");
          setOfflineMode(false);
          setQueuedRecords(0);
          setDemoPulseTarget("academic-sync");
          break;
        case 4:
          advanceTabInternal("commerce");
          setQty(2);
          setPayRail("MTN MoMo");
          setPaymentSettled(false);
          setDemoPulseTarget("commerce-qty");
          break;
        case 5:
          setQty(3);
          setPaymentSettled(false);
          setDemoPulseTarget("commerce-qty");
          break;
        case 6:
          setPayRail("Airtel Money");
          setPaymentSettled(false);
          setDemoPulseTarget("commerce-rail-Airtel Money");
          break;
        case 7:
          setPaymentSettled(true);
          setDemoPulseTarget("commerce-settle");
          break;
        case 8:
          advanceTabInternal("aura");
          setAiScenario("whatsapp");
          setHumanStatus("pending");
          setDemoPulseTarget("aura-whatsapp");
          break;
        case 9:
          setAiScenario("momo");
          setHumanStatus("pending");
          setDemoPulseTarget("aura-momo");
          break;
        case 10:
          setHumanStatus("approved");
          setDemoPulseTarget("aura-approve");
          break;
      }
    },
  });

  const stopAutoDemo = () => {
    pauseAutoShowcase();
    setDemoPulseTarget(null);
  };

  const switchTab = (nextTab: DemoTab, manual: boolean) => {
    if (manual) stopAutoDemo();
    advanceTabInternal(nextTab);
  };

  const pulseClass = (id: string) =>
    demoPulseTarget === id
      ? "ring-2 ring-[#CD5E33]/65 shadow-[0_0_0_4px_rgba(205,94,51,0.12)]"
      : "";

  return (
    <section
      ref={sectionRef}
      id="interactive-demos"
      className="py-10 md:py-16 bg-white border-t border-[rgba(18,19,23,0.08)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
        {/* Section Header */}
        <ScrollReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 lg:gap-6 mb-5 md:mb-7">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2.5 mb-2.5 md:mb-3">
              <span className="w-5 h-px bg-[#B54D25]" aria-hidden="true" />
              <span className="font-['JetBrains_Mono'] text-[11px] font-medium uppercase tracking-[0.16em] text-[#45474D]">
                INTERACTIVE PROTOTYPE PREVIEWS
              </span>
            </div>
            <h2 className="text-[clamp(1.75rem,5.2vw,2.75rem)] font-[450] tracking-[-0.025em] leading-[1.1] text-[#121317]">
              Click through real engineering workflows before we write a line of scope.
            </h2>
          </div>

          <Link
            to="/demos"
            className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 sm:py-3 rounded-full bg-[#121317] hover:bg-[#B54D25] active:scale-[0.97] text-white text-sm font-medium w-fit transition-all"
          >
            <span>Launch full-screen sandboxes</span>
            <ArrowRight size={15} className="shrink-0" />
          </Link>
        </ScrollReveal>

        {/* Role & Prototype Selector Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4 sm:mb-6">
          <div tabIndex={0}
            className="flex items-center gap-2 sm:gap-2.5 overflow-x-auto hide-scrollbar pb-1 -mx-4 px-4 sm:mx-0 sm:px-0 w-[calc(100%+2rem)] sm:w-auto"
            role="tablist"
            aria-label="Interactive software previews"
          >
            {TABS.map(({ id, label, tag, Icon }) => {
              const active = activeTab === id;
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => switchTab(id, true)}
                  className={`relative overflow-hidden min-h-[44px] px-3.5 sm:px-4 py-2.5 rounded-full text-[13px] sm:text-sm font-medium inline-flex items-center gap-2 transition-colors active:scale-[0.97] whitespace-nowrap shrink-0 cursor-pointer border ${
                    active
                      ? "text-white border-[#121317] shadow-xs"
                      : "bg-[#F8F9FC] hover:bg-[#EFF2F7] text-[#121317] border-[rgba(18,19,23,0.08)]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="interactiveDemoTabPill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#121317]"
                      aria-hidden="true"
                    />
                  )}
                  <Icon size={15} className={`relative z-10 shrink-0 ${active ? "text-[#CD5E33]" : "text-[#45474D]"}`} />
                  <span className="relative z-10">{label}</span>
                  <span
                    className={`relative z-10 hidden sm:inline-block px-2 py-0.5 rounded-full font-['JetBrains_Mono'] text-[10px] ${
                      active ? "bg-white/10 text-[#F4A282]" : "bg-white text-[#6B7280]"
                    }`}
                  >
                    {tag}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Workspace Card */}
        <ScrollReveal y={20}>
          <div
            {...hoverHandlers}
            className="rounded-2xl sm:rounded-3xl bg-[#F8F9FC] border border-[rgba(18,19,23,0.08)] p-4 sm:p-6 md:p-8 overflow-hidden min-h-[1015px] min-[375px]:min-h-[930px] sm:min-h-[740px] lg:min-h-[520px] flex flex-col justify-start"
          >
            <AnimatePresence mode="wait">
              {activeTab === "academic" && (
                <motion.div
                  key="academic"
                  initial={reduceMotion ? false : { opacity: 0, x: direction * 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, x: -direction * 16 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-start"
                >
                  {/* Controls Column */}
                  <div className="lg:col-span-5 space-y-4 sm:space-y-5">
                    <div>
                      <div className="font-['JetBrains_Mono'] text-[11px] sm:text-xs uppercase tracking-[0.14em] text-[#B54D25] font-medium mb-1.5">
                        VERIFIED PRODUCTION SYSTEM · 207 LEARNERS
                      </div>
                      <h3 className="text-lg sm:text-xl font-medium text-[#121317] mb-1.5 sm:mb-2">
                        Role permissions &amp; offline marks queue
                      </h3>
                      <p className="text-[13.5px] sm:text-sm text-[#374151] leading-relaxed">
                        Switch staff roles and simulate campus connectivity drops. Marks edits queue cleanly locally and synchronize without spreadsheet conflicts.
                      </p>
                    </div>

                    {/* Role toggle */}
                    <div className="rounded-2xl bg-white border border-[rgba(18,19,23,0.08)] p-3.5 sm:p-4 space-y-3">
                      <div className="font-['JetBrains_Mono'] text-[11px] sm:text-xs uppercase tracking-[0.12em] text-[#4B5563]">
                        ACTIVE ROLE VIEW
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        {(["Teacher", "Principal"] as const).map((r) => (
                          <button
                            key={r}
                            type="button"
                            onClick={() => {
                              stopAutoDemo();
                              setAcademicRole(r);
                            }}
                            className={`min-h-[44px] py-2.5 px-3 rounded-xl text-xs font-medium border transition-all active:scale-[0.97] cursor-pointer ${
                              academicRole === r
                                ? "bg-[#121317] text-white border-[#121317]"
                                : "bg-[#F8F9FC] hover:bg-white text-[#374151] hover:text-[#121317] border-[rgba(18,19,23,0.1)] hover:border-[rgba(18,19,23,0.28)]"
                            }`}
                          >
                            {r} View
                          </button>
                        ))}
                      </div>

                      <div className="pt-2 border-t border-[rgba(18,19,23,0.07)] flex flex-wrap items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            stopAutoDemo();
                            setOfflineMode((v) => !v);
                            if (!offlineMode) setQueuedRecords((q) => q + 1);
                          }}
                          className={`min-h-[44px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-medium border transition-all active:scale-[0.97] cursor-pointer ${pulseClass("academic-offline")} ${
                            offlineMode
                              ? "bg-[#FAF6F3] hover:bg-[#F5EBE3] border-[rgba(205,94,51,0.35)] text-[#B54D25]"
                              : "bg-emerald-50 hover:bg-emerald-100 border-emerald-200 text-emerald-700"
                          }`}
                        >
                          {offlineMode ? <WifiOff size={13} /> : <Wifi size={13} />}
                          <span>{offlineMode ? "Offline Mode (IndexedDB)" : "Campus Online"}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            stopAutoDemo();
                            setOfflineMode(false);
                            setQueuedRecords(0);
                          }}
                          className={`min-h-[44px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#EFF2F7] hover:bg-[#E6EAF0] text-xs font-medium text-[#121317] transition-all active:scale-[0.97] cursor-pointer ${pulseClass("academic-sync")}`}
                        >
                          <RefreshCw size={12} />
                          <span>Sync ({queuedRecords})</span>
                        </button>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                      <Link
                        to="/demos/academic-control-room"
                        className="min-h-[44px] inline-flex items-center gap-1.5 text-sm font-medium text-[#B54D25] hover:text-[#121317] active:scale-[0.97]"
                      >
                        <span>Open full-screen Academic sandbox</span>
                        <ArrowRight size={14} />
                      </Link>
                      <Link
                        to="/services/software-development"
                        className="min-h-[44px] inline-flex items-center text-xs font-medium text-[#45474D] hover:text-[#121317] active:scale-[0.97]"
                      >
                        Software scope →
                      </Link>
                    </div>
                  </div>

                  {/* Interactive Console Preview */}
                  <div className="lg:col-span-7 rounded-2xl bg-white border border-[rgba(18,19,23,0.09)] shadow-sm overflow-hidden">
                    <div className="px-4 sm:px-5 py-3 sm:py-3.5 bg-[#121317] text-white flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-xs font-medium">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
                        <span>Academic Control Room · {academicRole} Permissions</span>
                      </div>
                      <span className="font-['JetBrains_Mono'] text-[10.5px] text-[#F4A282]">
                        {queuedRecords > 0 ? `${queuedRecords} QUEUED LOCALLY` : "ALL COHORTS SYNCED"}
                      </span>
                    </div>

                    <div className="p-4 sm:p-5 space-y-3.5 sm:space-y-4">
                      <div className="grid grid-cols-3 gap-2 sm:gap-3">
                        <div className="rounded-xl bg-[#F8F9FC] p-2.5 sm:p-3 border border-[rgba(18,19,23,0.06)]">
                          <div className="text-[10.5px] sm:text-[11px] text-[#6B7280] leading-tight">Enrolled Learners</div>
                          <div className="text-base sm:text-lg font-semibold text-[#121317] mt-0.5">207</div>
                        </div>
                        <div className="rounded-xl bg-[#F8F9FC] p-2.5 sm:p-3 border border-[rgba(18,19,23,0.06)]">
                          <div className="text-[10.5px] sm:text-[11px] text-[#6B7280] leading-tight">Active Cohorts</div>
                          <div className="text-base sm:text-lg font-semibold text-[#121317] mt-0.5">19</div>
                        </div>
                        <div className="rounded-xl bg-[#FAF6F3] p-2.5 sm:p-3 border border-[rgba(205,94,51,0.18)]">
                          <div className="text-[10.5px] sm:text-[11px] text-[#B54D25] leading-tight">Marks Logged</div>
                          <div className="text-base sm:text-lg font-semibold text-[#121317] mt-0.5">1,600+</div>
                        </div>
                      </div>

                      <div className="rounded-xl border border-[rgba(18,19,23,0.08)] overflow-hidden">
                        <div className="px-3.5 sm:px-4 py-2.5 bg-[#F8F9FC] border-b border-[rgba(18,19,23,0.07)] flex items-center justify-between gap-2 text-xs font-medium text-[#45474D]">
                          <span className="truncate">Cohort S.3A · Live Assessment Entry</span>
                          <span className="font-['JetBrains_Mono'] text-[10px] shrink-0">
                            {academicRole === "Teacher" ? "EDIT ENABLED" : "SIGN-OFF MODE"}
                          </span>
                        </div>
                        <div className="p-3.5 sm:p-4 flex flex-wrap items-center justify-between gap-3 sm:gap-4">
                          <div>
                            <div className="text-sm font-medium text-[#121317]">Sample Student Record #104</div>
                            <div className="text-xs text-[#6B7280]">Bilingual LTR + RTL report card auto-updates</div>
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => {
                                stopAutoDemo();
                                setSampleScore((s) => Math.max(55, s - 5));
                                if (offlineMode) setQueuedRecords((q) => q + 1);
                              }}
                              className="w-11 h-11 min-w-[44px] min-h-[44px] rounded-full border border-[rgba(18,19,23,0.14)] text-sm font-medium flex items-center justify-center hover:bg-[#F8F9FC] active:scale-[0.95] cursor-pointer"
                              aria-label="Decrease sample score"
                            >
                              -
                            </button>
                            <span
                              className={`px-3 py-1.5 rounded-full bg-[#121317] text-white font-['JetBrains_Mono'] text-xs transition-all ${pulseClass("academic-score")}`}
                            >
                              {sampleScore}/100 · {computedGrade}
                            </span>
                            <button
                              type="button"
                              onClick={() => {
                                stopAutoDemo();
                                setSampleScore((s) => Math.min(99, s + 5));
                                if (offlineMode) setQueuedRecords((q) => q + 1);
                              }}
                              className="w-11 h-11 min-w-[44px] min-h-[44px] rounded-full border border-[rgba(18,19,23,0.14)] text-sm font-medium flex items-center justify-center hover:bg-[#F8F9FC] active:scale-[0.95] cursor-pointer"
                              aria-label="Increase sample score"
                            >
                              +
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === "commerce" && (
                <motion.div
                  key="commerce"
                  initial={reduceMotion ? false : { opacity: 0, x: direction * 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, x: -direction * 16 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-start"
                >
                  <div className="lg:col-span-5 space-y-4 sm:space-y-5">
                    <div>
                      <div className="font-['JetBrains_Mono'] text-[10.5px] uppercase tracking-[0.14em] text-[#B54D25] mb-1.5">
                        WEB, POS &amp; MOBILE MONEY ARCHITECTURE
                      </div>
                      <h3 className="text-lg sm:text-xl font-medium text-[#121317] mb-1.5 sm:mb-2">
                        Instant order checkout &amp; MoMo reconciliation
                      </h3>
                      <p className="text-[13.5px] sm:text-sm text-[#45474D] leading-relaxed">
                        Eliminate manual screenshot checking. Customers pay via MTN MoMo, Airtel Money, or Card while your inventory and ledger settle automatically.
                      </p>
                    </div>

                    <div className="rounded-2xl bg-white border border-[rgba(18,19,23,0.08)] p-3.5 sm:p-4 space-y-3">
                      <div className="font-['JetBrains_Mono'] text-[10px] uppercase tracking-[0.12em] text-[#6B7280]">
                        SELECT PAYMENT RAIL
                      </div>
                      <div className="grid grid-cols-3 gap-2">
                        {(["MTN MoMo", "Airtel Money", "Card"] as const).map((rail) => {
                          const RailIcon =
                            rail === "MTN MoMo"
                              ? MtnMomoIcon
                              : rail === "Airtel Money"
                              ? AirtelMoneyIcon
                              : CardRailIcon;
                          return (
                            <button
                              key={rail}
                              type="button"
                              onClick={() => {
                                stopAutoDemo();
                                setPayRail(rail);
                                setPaymentSettled(false);
                              }}
                              className={`min-h-[48px] py-2 px-2 rounded-xl text-[11.5px] sm:text-xs font-medium border transition-all active:scale-[0.97] cursor-pointer inline-flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-1.5 ${pulseClass(`commerce-rail-${rail}`)} ${
                                payRail === rail
                                  ? "bg-[#121317] text-white border-[#121317]"
                                  : "bg-[#F8F9FC] hover:bg-white text-[#374151] hover:text-[#121317] border-[rgba(18,19,23,0.1)] hover:border-[rgba(18,19,23,0.28)]"
                              }`}
                            >
                              <RailIcon size={16} />
                              <span className="truncate max-w-full">{rail}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                      <Link
                        to="/demos/commerce-pos-momo"
                        className="min-h-[44px] inline-flex items-center gap-1.5 text-sm font-medium text-[#CD5E33] hover:text-[#121317] active:scale-[0.97]"
                      >
                        <span>Open full-screen POS &amp; MoMo sandbox</span>
                        <ArrowRight size={14} />
                      </Link>
                      <Link
                        to="/services/web"
                        className="min-h-[44px] inline-flex items-center text-xs font-medium text-[#45474D] hover:text-[#121317] active:scale-[0.97]"
                      >
                        Web &amp; Commerce →
                      </Link>
                    </div>
                  </div>

                  <div className="lg:col-span-7 rounded-2xl bg-white border border-[rgba(18,19,23,0.09)] shadow-sm overflow-hidden">
                    <div className="px-4 sm:px-5 py-3 sm:py-3.5 bg-[#121317] text-white flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-medium">Checkout &amp; Webhook Reconciliation</span>
                      <span className="font-['JetBrains_Mono'] text-[10.5px] text-emerald-400">
                        {paymentSettled ? "WEBHOOK VERIFIED · LEDGER SYNCED" : `${payRail.toUpperCase()} READY`}
                      </span>
                    </div>
                    <div className="p-4 sm:p-5 space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#F8F9FC] p-3.5 sm:p-4 border border-[rgba(18,19,23,0.06)]">
                        <div>
                          <div className="text-sm font-medium text-[#121317]">Retail Order Item · SKU-204</div>
                          <div className="text-xs text-[#6B7280]">UGX 45,000 per unit · Real-time stock lock</div>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            aria-label="Decrease quantity"
                            onClick={() => {
                              stopAutoDemo();
                              setQty((c) => Math.max(1, c - 1));
                              setPaymentSettled(false);
                            }}
                            className="w-11 h-11 min-w-[44px] min-h-[44px] rounded-full border border-[rgba(18,19,23,0.14)] hover:bg-[#121317] hover:text-white hover:border-[#121317] active:scale-[0.95] text-sm font-medium flex items-center justify-center transition-colors cursor-pointer"
                          >
                            -
                          </button>
                          <span
                            className={`text-xs font-['JetBrains_Mono'] px-2.5 py-1 rounded-full transition-all ${pulseClass("commerce-qty")}`}
                          >
                            Qty {qty}
                          </span>
                          <button
                            type="button"
                            aria-label="Increase quantity"
                            onClick={() => {
                              stopAutoDemo();
                              setQty((c) => c + 1);
                              setPaymentSettled(false);
                            }}
                            className="w-11 h-11 min-w-[44px] min-h-[44px] rounded-full border border-[rgba(18,19,23,0.14)] hover:bg-[#121317] hover:text-white hover:border-[#121317] active:scale-[0.95] text-sm font-medium flex items-center justify-center transition-colors cursor-pointer"
                          >
                            +
                          </button>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                        <div>
                          <div className="text-xs text-[#6B7280]">Total via {payRail}</div>
                          <div className="text-xl font-semibold text-[#121317]">
                            UGX {orderTotalUgx.toLocaleString()}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            stopAutoDemo();
                            setPaymentSettled(true);
                          }}
                          className={`min-h-[44px] px-5 py-2.5 rounded-full text-xs font-medium inline-flex items-center gap-2 transition-all active:scale-[0.97] cursor-pointer ${pulseClass("commerce-settle")} ${
                            paymentSettled
                              ? "bg-emerald-600 text-white"
                              : "bg-[#B54D25] hover:bg-[#B54D25] text-white"
                          }`}
                        >
                          {payRail === "MTN MoMo" ? (
                            <MtnMomoIcon size={15} />
                          ) : payRail === "Airtel Money" ? (
                            <AirtelMoneyIcon size={15} />
                          ) : (
                            <CardRailIcon size={15} />
                          )}
                          <CheckCircle2 size={14} />
                          <span>{paymentSettled ? "Payment Verified & Logged" : `Simulate ${payRail} Push`}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === "aura" && (
                <motion.div
                  key="aura"
                  initial={reduceMotion ? false : { opacity: 0, x: direction * 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, x: -direction * 16 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-start"
                >
                  <div className="lg:col-span-5 space-y-4 sm:space-y-5">
                    <div>
                      <div className="font-['JetBrains_Mono'] text-[10.5px] uppercase tracking-[0.14em] text-[#B54D25] mb-1.5">
                        ARCH AGENT · 1–2 WEEK SPRINTS
                      </div>
                      <h3 className="text-lg sm:text-xl font-medium text-[#121317] mb-1.5 sm:mb-2">
                        Controlled agent workflows with human guardrails
                      </h3>
                      <p className="text-[13.5px] sm:text-sm text-[#45474D] leading-relaxed">
                        Toggle operational workflows to inspect how Arch Agent reads scoped data, enforces policy rules, and requests staff approval before sensitive actions.
                      </p>
                    </div>

                    <div className="rounded-2xl bg-white border border-[rgba(18,19,23,0.08)] p-3.5 sm:p-4 space-y-2">
                      <div className="font-['JetBrains_Mono'] text-[10px] uppercase tracking-[0.12em] text-[#6B7280]">
                        SELECT WORKFLOW TRACE
                      </div>
                      {(
                        [
                          { id: "whatsapp", label: "WhatsApp Lead Qualification" },
                          { id: "momo", label: "MoMo Receipt Reconciliation" },
                          { id: "sql", label: "Read-Only DB Query Assistant" },
                        ] as const
                      ).map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => {
                            stopAutoDemo();
                            setAiScenario(item.id);
                            setHumanStatus("pending");
                          }}
                          className={`w-full min-h-[44px] text-left px-3.5 py-2.5 rounded-xl text-xs font-medium border transition-all active:scale-[0.97] cursor-pointer inline-flex items-center gap-2 ${pulseClass(`aura-${item.id}`)} ${
                            aiScenario === item.id
                              ? "bg-[#121317] text-white border-[#121317]"
                              : "bg-[#F8F9FC] hover:bg-white text-[#374151] hover:text-[#121317] border-[rgba(18,19,23,0.1)] hover:border-[rgba(18,19,23,0.28)]"
                          }`}
                        >
                          {item.id === "whatsapp" ? (
                            <WhatsAppIcon size={15} />
                          ) : item.id === "momo" ? (
                            <MtnMomoIcon size={15} />
                          ) : (
                            <ShieldCheck
                              size={15}
                              className={aiScenario === "sql" ? "text-[#F4A282]" : "text-[#CD5E33]"}
                            />
                          )}
                          <span>{item.label}</span>
                        </button>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                      <Link
                        to="/demos/aura-ai-control-tower"
                        className="min-h-[44px] inline-flex items-center gap-1.5 text-sm font-medium text-[#B54D25] hover:text-[#121317] active:scale-[0.97]"
                      >
                        <span>Open full-screen Control Tower sandbox</span>
                        <ArrowRight size={14} />
                      </Link>
                      <Link
                        to="/services/aura-ai"
                        className="min-h-[44px] inline-flex items-center text-xs font-medium text-[#45474D] hover:text-[#121317] active:scale-[0.97]"
                      >
                        Arch Agent specs →
                      </Link>
                    </div>
                  </div>

                  <div className="lg:col-span-7 rounded-2xl bg-[#121317] border border-white/10 text-white overflow-hidden">
                    <div className="px-4 sm:px-5 py-3 sm:py-3.5 border-b border-white/10 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-xs font-medium">
                        <ShieldCheck size={14} className="text-emerald-400 shrink-0" />
                        <span>Arch Agent Control Tower · Audit Trace</span>
                      </div>
                      <span className="font-['JetBrains_Mono'] text-[10px] px-2 py-0.5 rounded-full bg-[rgba(205,94,51,0.22)] text-[#F4A282]">
                        GUARDRAILS ACTIVE
                      </span>
                    </div>

                    <div className="p-4 sm:p-5 space-y-3">
                      <div className="rounded-xl bg-[#1B1C22] border border-white/10 p-3.5 text-xs space-y-1.5">
                        <div className="font-['JetBrains_Mono'] text-[10px] text-[#A1A6B3]">
                          SCOPED ACTION PREVIEW ({aiScenario.toUpperCase()})
                        </div>
                        <p className="text-[#F8F9FC]">
                          {aiScenario === "whatsapp" &&
                            "Extracted buyer scope (Web & E-Commerce, MoMo Checkout). Ready to log CRM draft & alert sales founder."}
                          {aiScenario === "momo" &&
                            "Matched Airtel Money Ref #AM-90421 against Invoice #INV-312 (UGX 180,000). Awaiting bursar confirm."}
                          {aiScenario === "sql" &&
                            "Executed read-only SELECT COUNT(*) on cohorts_view. Zero write permissions granted."}
                        </p>
                      </div>

                      <div className="rounded-xl bg-[#1B1C22] border border-white/10 p-3.5 flex flex-wrap items-center justify-between gap-3">
                        <div className="text-xs">
                          <span className="text-[#A1A6B3]">Human Gate Status: </span>
                          <span
                            className={`font-medium ${
                              humanStatus === "approved"
                                ? "text-emerald-400"
                                : humanStatus === "escalated"
                                ? "text-[#F4A282]"
                                : "text-white"
                            }`}
                          >
                            {humanStatus === "approved"
                              ? "Approved & Executed"
                              : humanStatus === "escalated"
                              ? "Escalated to Staff"
                              : "Awaiting Operator Review"}
                          </span>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              stopAutoDemo();
                              setHumanStatus("approved");
                            }}
                            className={`min-h-[44px] px-4 py-2 rounded-full bg-emerald-600 hover:bg-emerald-500 active:scale-[0.97] text-white text-xs font-medium inline-flex items-center gap-1.5 transition-all cursor-pointer ${pulseClass("aura-approve")}`}
                          >
                            <UserCheck size={13} />
                            <span>Approve</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              stopAutoDemo();
                              setHumanStatus("escalated");
                            }}
                            className="min-h-[44px] px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 active:scale-[0.97] text-white text-xs font-medium inline-flex items-center gap-1.5 transition-all cursor-pointer"
                          >
                            <AlertTriangle size={13} className="text-[#F4A282]" />
                            <span>Escalate</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
