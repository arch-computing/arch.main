import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { motion, AnimatePresence, useInView, useReducedMotion } from "motion/react";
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
  Pause,
  Play,
} from "lucide-react";
import {
  AirtelMoneyIcon,
  CardRailIcon,
  MtnMomoIcon,
  WhatsAppIcon,
} from "./ChannelBrandIcons";

type DemoTab = "academic" | "commerce" | "aura";

const TABS: { id: DemoTab; label: string; tag: string; Icon: typeof GraduationCap }[] = [
  { id: "academic", label: "Academic Control Room", tag: "Live School Proof", Icon: GraduationCap },
  { id: "commerce", label: "Retail POS & MoMo", tag: "Commerce Flow", Icon: ShoppingCart },
  { id: "aura", label: "Aura AI Control Tower", tag: "Beta Governance", Icon: Bot },
];

export function InteractiveDemosSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const isInView = useInView(sectionRef, { amount: 0.15 });
  const reduceMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState<DemoTab>("academic");
  const activeTabRef = useRef<DemoTab>("academic");
  const [autoDemo, setAutoDemo] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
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

  // Aura AI tab state
  const [aiScenario, setAiScenario] = useState<"whatsapp" | "momo" | "sql">("whatsapp");
  const [humanStatus, setHumanStatus] = useState<"pending" | "approved" | "escalated">("pending");

  const computedGrade =
    sampleScore >= 85 ? "D1" : sampleScore >= 75 ? "D2" : sampleScore >= 65 ? "C3" : "C4";
  const orderTotalUgx = qty * 45000;

  const stopAutoDemo = () => {
    setAutoDemo(false);
    setDemoPulseTarget(null);
  };

  const switchTab = (nextTab: DemoTab, manual: boolean) => {
    if (manual) stopAutoDemo();
    const curIdx = TABS.findIndex((t) => t.id === activeTabRef.current);
    const nextIdx = TABS.findIndex((t) => t.id === nextTab);
    setDirection(nextIdx >= curIdx ? 1 : -1);
    activeTabRef.current = nextTab;
    setActiveTab(nextTab);
  };

  useEffect(() => {
    if (!isInView || !autoDemo || isHovered || reduceMotion) return;

    const timer = window.setInterval(() => {
      const nextBeat = (beatRef.current + 1) % 11;
      beatRef.current = nextBeat;

      switch (nextBeat) {
        case 0:
          switchTab("academic", false);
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
          switchTab("commerce", false);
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
          switchTab("aura", false);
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
    }, 1450);

    return () => window.clearInterval(timer);
  }, [isInView, autoDemo, isHovered, reduceMotion]);

  const pulseClass = (id: string) =>
    demoPulseTarget === id
      ? "ring-2 ring-[#CD5E33]/65 shadow-[0_0_0_4px_rgba(205,94,51,0.12)]"
      : "";

  return (
    <section
      ref={sectionRef}
      id="interactive-demos"
      className="py-20 md:py-28 bg-white border-t border-[rgba(18,19,23,0.08)]"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2.5 mb-3">
              <span className="w-5 h-px bg-[#CD5E33]" aria-hidden="true" />
              <span className="font-['JetBrains_Mono'] text-[11px] font-medium uppercase tracking-[0.16em] text-[#45474D]">
                INTERACTIVE PROTOTYPE PREVIEWS
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-[44px] font-[450] tracking-[-0.025em] leading-[1.1] text-[#121317]">
              Click through real engineering workflows before we write a line of scope.
            </h2>
          </div>

          <Link
            to="/demos"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#121317] hover:bg-[#CD5E33] text-white text-sm font-medium w-fit transition-colors"
          >
            <span>Launch full-screen sandboxes</span>
            <ArrowRight size={15} />
          </Link>
        </div>

        {/* Role & Prototype Selector Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div
            className="flex items-center gap-2 sm:gap-2.5 overflow-x-auto hide-scrollbar pb-1"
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
                  className={`relative overflow-hidden px-4 py-2.5 rounded-full text-sm font-medium inline-flex items-center gap-2 transition-colors active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer border ${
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
                  <Icon size={15} className={`relative z-10 ${active ? "text-[#CD5E33]" : "text-[#45474D]"}`} />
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

          <button
            type="button"
            onClick={() => {
              if (autoDemo) {
                stopAutoDemo();
              } else {
                setAutoDemo(true);
              }
            }}
            aria-label={autoDemo ? "Pause live demo playback" : "Resume live demo playback"}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F8F9FC] hover:bg-[#EFF2F7] border border-[rgba(18,19,23,0.1)] text-xs font-medium text-[#45474D] transition-colors cursor-pointer shrink-0"
          >
            {autoDemo ? <Pause size={12} className="text-[#CD5E33]" /> : <Play size={12} className="text-[#CD5E33]" />}
            <span className="font-['JetBrains_Mono'] text-[10.5px] uppercase tracking-[0.08em]">
              {autoDemo ? "Live Demo" : "Paused"}
            </span>
          </button>
        </div>

        {/* Interactive Workspace Card */}
        <div
          onPointerMove={(e) => {
            if (e.pointerType === "mouse") setIsHovered(true);
          }}
          onMouseLeave={() => setIsHovered(false)}
          className="rounded-3xl bg-[#F8F9FC] border border-[rgba(18,19,23,0.08)] p-5 md:p-8 overflow-hidden"
        >
          <AnimatePresence mode="wait">
            {activeTab === "academic" && (
              <motion.div
                key="academic"
                initial={reduceMotion ? false : { opacity: 0, x: direction * 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, x: -direction * 16 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
              >
                {/* Controls Column */}
                <div className="lg:col-span-5 space-y-5">
                  <div>
                    <div className="font-['JetBrains_Mono'] text-[10.5px] uppercase tracking-[0.14em] text-[#CD5E33] mb-1.5">
                      VERIFIED PRODUCTION SYSTEM · 207 LEARNERS
                    </div>
                    <h3 className="text-xl font-medium text-[#121317] mb-2">
                      Role permissions &amp; offline marks queue
                    </h3>
                    <p className="text-sm text-[#45474D] leading-relaxed">
                      Switch staff roles and simulate campus connectivity drops. Marks edits queue cleanly locally and synchronize without spreadsheet conflicts.
                    </p>
                  </div>

                  {/* Role toggle */}
                  <div className="rounded-2xl bg-white border border-[rgba(18,19,23,0.08)] p-4 space-y-3">
                    <div className="font-['JetBrains_Mono'] text-[10px] uppercase tracking-[0.12em] text-[#6B7280]">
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
                          className={`py-2 px-3 rounded-xl text-xs font-medium border transition-all ${
                            academicRole === r
                              ? "bg-[#121317] text-white border-[#121317]"
                              : "bg-[#F8F9FC] text-[#45474D] border-[rgba(18,19,23,0.08)]"
                          }`}
                        >
                          {r} View
                        </button>
                      ))}
                    </div>

                    <div className="pt-2 border-t border-[rgba(18,19,23,0.07)] flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          stopAutoDemo();
                          setOfflineMode((v) => !v);
                          if (!offlineMode) setQueuedRecords((q) => q + 1);
                        }}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${pulseClass("academic-offline")} ${
                          offlineMode
                            ? "bg-[#FAF6F3] border-[rgba(205,94,51,0.35)] text-[#B54D25]"
                            : "bg-emerald-50 border-emerald-200 text-emerald-700"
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
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#EFF2F7] hover:bg-[#E6EAF0] text-xs font-medium text-[#121317] transition-all ${pulseClass("academic-sync")}`}
                      >
                        <RefreshCw size={12} />
                        <span>Sync ({queuedRecords})</span>
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-4">
                    <Link
                      to="/demos/academic-control-room"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#CD5E33] hover:text-[#121317]"
                    >
                      <span>Open full-screen Academic sandbox</span>
                      <ArrowRight size={14} />
                    </Link>
                    <Link
                      to="/services/software-development"
                      className="text-xs font-medium text-[#45474D] hover:text-[#121317]"
                    >
                      Software scope →
                    </Link>
                  </div>
                </div>

                {/* Interactive Console Preview */}
                <div className="lg:col-span-7 rounded-2xl bg-white border border-[rgba(18,19,23,0.09)] shadow-sm overflow-hidden">
                  <div className="px-5 py-3.5 bg-[#121317] text-white flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-xs font-medium">
                      <span className="w-2 h-2 rounded-full bg-emerald-400" />
                      <span>Academic Control Room · {academicRole} Permissions</span>
                    </div>
                    <span className="font-['JetBrains_Mono'] text-[10.5px] text-[#F4A282]">
                      {queuedRecords > 0 ? `${queuedRecords} QUEUED LOCALLY` : "ALL COHORTS SYNCED"}
                    </span>
                  </div>

                  <div className="p-5 space-y-4">
                    <div className="grid grid-cols-3 gap-3">
                      <div className="rounded-xl bg-[#F8F9FC] p-3 border border-[rgba(18,19,23,0.06)]">
                        <div className="text-[11px] text-[#6B7280]">Enrolled Learners</div>
                        <div className="text-lg font-semibold text-[#121317]">207</div>
                      </div>
                      <div className="rounded-xl bg-[#F8F9FC] p-3 border border-[rgba(18,19,23,0.06)]">
                        <div className="text-[11px] text-[#6B7280]">Active Cohorts</div>
                        <div className="text-lg font-semibold text-[#121317]">19</div>
                      </div>
                      <div className="rounded-xl bg-[#FAF6F3] p-3 border border-[rgba(205,94,51,0.18)]">
                        <div className="text-[11px] text-[#B54D25]">Marks Logged</div>
                        <div className="text-lg font-semibold text-[#121317]">1,600+</div>
                      </div>
                    </div>

                    <div className="rounded-xl border border-[rgba(18,19,23,0.08)] overflow-hidden">
                      <div className="px-4 py-2.5 bg-[#F8F9FC] border-b border-[rgba(18,19,23,0.07)] flex items-center justify-between text-xs font-medium text-[#45474D]">
                        <span>Cohort S.3A · Live Assessment Entry</span>
                        <span className="font-['JetBrains_Mono'] text-[10px]">
                          {academicRole === "Teacher" ? "EDIT ENABLED" : "SIGN-OFF MODE"}
                        </span>
                      </div>
                      <div className="p-4 flex flex-wrap items-center justify-between gap-4">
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
                            className="w-7 h-7 rounded-full border border-[rgba(18,19,23,0.12)] text-xs font-medium hover:bg-[#F8F9FC]"
                            aria-label="Decrease sample score"
                          >
                            -
                          </button>
                          <span
                            className={`px-3 py-1 rounded-full bg-[#121317] text-white font-['JetBrains_Mono'] text-xs transition-all ${pulseClass("academic-score")}`}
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
                            className="w-7 h-7 rounded-full border border-[rgba(18,19,23,0.12)] text-xs font-medium hover:bg-[#F8F9FC]"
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
                className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
              >
                <div className="lg:col-span-5 space-y-5">
                  <div>
                    <div className="font-['JetBrains_Mono'] text-[10.5px] uppercase tracking-[0.14em] text-[#CD5E33] mb-1.5">
                      WEB, POS &amp; MOBILE MONEY ARCHITECTURE
                    </div>
                    <h3 className="text-xl font-medium text-[#121317] mb-2">
                      Instant order checkout &amp; MoMo reconciliation
                    </h3>
                    <p className="text-sm text-[#45474D] leading-relaxed">
                      Eliminate manual screenshot checking. Customers pay via MTN MoMo, Airtel Money, or Card while your inventory and ledger settle automatically.
                    </p>
                  </div>

                  <div className="rounded-2xl bg-white border border-[rgba(18,19,23,0.08)] p-4 space-y-3">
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
                            className={`py-2 px-2 rounded-xl text-xs font-medium border transition-all inline-flex flex-col sm:flex-row items-center justify-center gap-1.5 ${pulseClass(`commerce-rail-${rail}`)} ${
                              payRail === rail
                                ? "bg-[#121317] text-white border-[#121317]"
                                : "bg-[#F8F9FC] text-[#45474D] border-[rgba(18,19,23,0.08)]"
                            }`}
                          >
                            <RailIcon size={16} />
                            <span className="truncate">{rail}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-4">
                    <Link
                      to="/demos/commerce-pos-momo"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#CD5E33] hover:text-[#121317]"
                    >
                      <span>Open full-screen POS &amp; MoMo sandbox</span>
                      <ArrowRight size={14} />
                    </Link>
                    <Link
                      to="/services/web"
                      className="text-xs font-medium text-[#45474D] hover:text-[#121317]"
                    >
                      Web &amp; Commerce →
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-7 rounded-2xl bg-white border border-[rgba(18,19,23,0.09)] shadow-sm overflow-hidden">
                  <div className="px-5 py-3.5 bg-[#121317] text-white flex items-center justify-between">
                    <span className="text-xs font-medium">Checkout &amp; Webhook Reconciliation</span>
                    <span className="font-['JetBrains_Mono'] text-[10.5px] text-emerald-400">
                      {paymentSettled ? "WEBHOOK VERIFIED · LEDGER SYNCED" : `${payRail.toUpperCase()} READY`}
                    </span>
                  </div>
                  <div className="p-5 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#F8F9FC] p-4 border border-[rgba(18,19,23,0.06)]">
                      <div>
                        <div className="text-sm font-medium text-[#121317]">Retail Order Item · SKU-204</div>
                        <div className="text-xs text-[#6B7280]">UGX 45,000 per unit · Real-time stock lock</div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            stopAutoDemo();
                            setQty((c) => Math.max(1, c - 1));
                            setPaymentSettled(false);
                          }}
                          className="w-7 h-7 rounded-full border border-[rgba(18,19,23,0.12)] text-xs font-medium"
                        >
                          -
                        </button>
                        <span
                          className={`text-xs font-['JetBrains_Mono'] px-2.5 py-0.5 rounded-full transition-all ${pulseClass("commerce-qty")}`}
                        >
                          Qty {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            stopAutoDemo();
                            setQty((c) => c + 1);
                            setPaymentSettled(false);
                          }}
                          className="w-7 h-7 rounded-full border border-[rgba(18,19,23,0.12)] text-xs font-medium"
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
                        className={`px-5 py-2.5 rounded-full text-xs font-medium inline-flex items-center gap-2 transition-all ${pulseClass("commerce-settle")} ${
                          paymentSettled
                            ? "bg-emerald-600 text-white"
                            : "bg-[#CD5E33] hover:bg-[#B54D25] text-white"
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
                className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
              >
                <div className="lg:col-span-5 space-y-5">
                  <div>
                    <div className="font-['JetBrains_Mono'] text-[10.5px] uppercase tracking-[0.14em] text-[#CD5E33] mb-1.5">
                      AURA AI (BETA) · 1–2 WEEK SPRINTS
                    </div>
                    <h3 className="text-xl font-medium text-[#121317] mb-2">
                      Controlled agent workflows with human guardrails
                    </h3>
                    <p className="text-sm text-[#45474D] leading-relaxed">
                      Toggle operational workflows to inspect how Aura AI reads scoped data, enforces policy rules, and requests staff approval before sensitive actions.
                    </p>
                  </div>

                  <div className="rounded-2xl bg-white border border-[rgba(18,19,23,0.08)] p-4 space-y-2.5">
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
                        className={`w-full text-left px-3.5 py-2 rounded-xl text-xs font-medium border transition-all inline-flex items-center gap-2 ${pulseClass(`aura-${item.id}`)} ${
                          aiScenario === item.id
                            ? "bg-[#121317] text-white border-[#121317]"
                            : "bg-[#F8F9FC] text-[#45474D] border-[rgba(18,19,23,0.08)]"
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

                  <div className="flex flex-wrap items-center gap-4">
                    <Link
                      to="/demos/aura-ai-control-tower"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#CD5E33] hover:text-[#121317]"
                    >
                      <span>Open full-screen Control Tower sandbox</span>
                      <ArrowRight size={14} />
                    </Link>
                    <Link
                      to="/services/aura-ai"
                      className="text-xs font-medium text-[#45474D] hover:text-[#121317]"
                    >
                      Aura AI specs →
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-7 rounded-2xl bg-[#121317] border border-white/10 text-white overflow-hidden">
                  <div className="px-5 py-3.5 border-b border-white/10 flex items-center justify-between">
                    <div className="flex items-center gap-2 text-xs font-medium">
                      <ShieldCheck size={14} className="text-emerald-400" />
                      <span>Aura AI Control Tower · Audit Trace</span>
                    </div>
                    <span className="font-['JetBrains_Mono'] text-[10px] px-2 py-0.5 rounded-full bg-[rgba(205,94,51,0.22)] text-[#F4A282]">
                      BETA GUARDRAILS ON
                    </span>
                  </div>

                  <div className="p-5 space-y-3">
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
                          className={`px-3 py-1.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-medium inline-flex items-center gap-1 transition-all ${pulseClass("aura-approve")}`}
                        >
                          <UserCheck size={12} />
                          <span>Approve</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            stopAutoDemo();
                            setHumanStatus("escalated");
                          }}
                          className="px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-medium inline-flex items-center gap-1"
                        >
                          <AlertTriangle size={12} className="text-[#F4A282]" />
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
      </div>
    </section>
  );
}
