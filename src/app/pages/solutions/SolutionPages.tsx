import { useState } from "react";
import { Link } from "react-router";
import {
  ArrowRight,
  Briefcase,
  Building2,
  CheckCircle2,
  CloudOff,
  Globe2,
  GraduationCap,
  Languages,
  Lock,
  MessageSquare,
  Minus,
  Plus,
  RefreshCw,
  Smartphone,
  Stethoscope,
  Store,
  Wifi,
  WifiOff,
} from "lucide-react";
import {
  ServicePageConfig,
  ServicePageTemplate,
} from "../../components/shared/ServicePageTemplate";
import { DOMAIN_THEMES } from "../../data/domainThemes";

/* -------------------------------------------------------------------------- */
/* 1. Interactive Proof Widgets (Self-Contained Vertical Previews)            */
/* -------------------------------------------------------------------------- */

type EducationWorkflowKey =
  | "control-room"
  | "marks-sync"
  | "bilingual-reports"
  | "momo-fees";

function EducationSolutionWidget() {
  const theme = DOMAIN_THEMES.education;
  const [activeTab, setActiveTab] =
    useState<EducationWorkflowKey>("control-room");
  const [isOffline, setIsOffline] = useState(false);
  const [queuedRecords, setQueuedRecords] = useState(4);
  const [syncing, setSyncing] = useState(false);
  const [reportLang, setReportLang] = useState<"bilingual" | "english">(
    "bilingual"
  );
  const [feeFilter, setFeeFilter] = useState<"all" | "momo" | "pending">("all");

  const handleSimulateMarkEdit = () => {
    if (isOffline) {
      setQueuedRecords((c) => c + 1);
    } else {
      setSyncing(true);
      setTimeout(() => setSyncing(false), 350);
    }
  };

  const handleFlushQueue = () => {
    setIsOffline(false);
    setSyncing(true);
    setTimeout(() => {
      setQueuedRecords(0);
      setSyncing(false);
    }, 450);
  };

  const feeRows = [
    {
      ref: "MOMO-849201",
      learner: "Cohort S3-A · Learner #042",
      rail: "MTN MoMo",
      amount: "UGX 450,000",
      status: "Matched",
    },
    {
      ref: "AIRTEL-391044",
      learner: "Cohort P6-B · Learner #118",
      rail: "Airtel Money",
      amount: "UGX 320,000",
      status: "Matched",
    },
    {
      ref: "MOMO-849317",
      learner: "Cohort S1-A · Learner #189",
      rail: "MTN MoMo",
      amount: "UGX 180,000",
      status: "Pending Bursar",
    },
  ].filter((row) => {
    if (feeFilter === "momo") return row.rail !== "Card";
    if (feeFilter === "pending") return row.status === "Pending Bursar";
    return true;
  });

  const tabs: {
    id: EducationWorkflowKey;
    label: string;
    icon: typeof GraduationCap;
  }[] = [
    { id: "control-room", label: "Academic Control Room", icon: Building2 },
    { id: "marks-sync", label: "Marks Entry Offline Sync", icon: RefreshCw },
    { id: "bilingual-reports", label: "Bilingual Report Cards", icon: Languages },
    { id: "momo-fees", label: "MoMo Fee Tracking", icon: Smartphone },
  ];

  return (
    <div className="rounded-2xl sm:rounded-3xl bg-white border border-[rgba(18,19,23,0.08)] shadow-sm overflow-hidden">
      {/* Top Bar */}
      <div className="px-4 sm:px-6 py-4 bg-[#121317] text-[#F8F9FC] flex flex-wrap items-center justify-between gap-3 sm:gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shrink-0" />
          <div className="min-w-0">
            <div
              className="font-['JetBrains_Mono'] text-[10px] sm:text-[11px] uppercase tracking-[0.14em]"
              style={{ color: "#93C5FD" }}
            >
              LIVE PRODUCTION ARCHITECTURE · EDUCATION
            </div>
            <div className="text-sm font-medium text-white">
              Smart Report Engine &amp; Academic Control Room Preview
            </div>
          </div>
        </div>

        <Link
          to="/demos/academic-control-room"
          style={{ backgroundColor: theme.accentHex }}
          className="min-h-[44px] px-4 py-2.5 rounded-full hover:opacity-90 active:scale-[0.97] text-white text-xs font-medium inline-flex items-center gap-1.5 transition-all"
        >
          <span>Launch Interactive Academic Demo</span>
          <ArrowRight size={14} />
        </Link>
      </div>

      {/* Role Workflow Tabs */}
      <div tabIndex={0}
        className="px-4 sm:px-6 pt-4 sm:pt-5 pb-3 border-b border-[rgba(18,19,23,0.08)] flex sm:flex-wrap overflow-x-auto sm:overflow-visible gap-2 hide-scrollbar"
        style={{ backgroundColor: theme.softBgHex }}
      >
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`shrink-0 min-h-[44px] px-4 py-2.5 rounded-full text-xs font-medium inline-flex items-center gap-1.5 active:scale-[0.97] transition-all ${
                active
                  ? "bg-[#121317] text-white"
                  : "bg-white text-[#45474D] border border-[rgba(18,19,23,0.08)] hover:text-[#121317]"
              }`}
            >
              <Icon size={13} style={active ? { color: "#93C5FD" } : undefined} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Main Preview Body */}
      <div className="p-4 sm:p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-start">
        <div className="lg:col-span-8 min-w-0">
          {activeTab === "control-room" && (
            <div className="space-y-4 sm:space-y-5">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3">
                {[
                  { value: "1", label: "System in production" },
                  { value: "207", label: "Enrolled learners" },
                  { value: "19", label: "Active cohorts & staff" },
                  { value: "1,600+", label: "Marks records synced" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl sm:rounded-2xl bg-[#F8F9FC] border border-[rgba(18,19,23,0.08)] p-3.5 sm:p-4"
                  >
                    <div className="text-xl sm:text-2xl font-semibold text-[#121317] tracking-tight">
                      {stat.value}
                    </div>
                    <div className="text-[11.5px] sm:text-xs text-[#45474D] mt-1">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>

              <div className="rounded-2xl border border-[rgba(18,19,23,0.08)] p-4 sm:p-5 bg-white">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5 sm:mb-4">
                  <div className="font-['JetBrains_Mono'] text-[10.5px] sm:text-[11px] uppercase tracking-[0.14em] text-[#45474D]">
                    ROLE-SCOPED WORKFLOW MATRIX
                  </div>
                  <span className="text-xs font-medium" style={{ color: theme.accentDarkHex }}>
                    20+ teachers · Row-Level Security
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3">
                  {[
                    {
                      role: "Headteacher / Admin",
                      access: "Cohort approval, PDF batch print & audit history",
                    },
                    {
                      role: "Subject Teachers",
                      access: "Assigned cohort marks entry & offline draft queue",
                    },
                    {
                      role: "Bursar / Accounts",
                      access: "MTN MoMo & Airtel fee matching, balance clearances",
                    },
                  ].map((item) => (
                    <div
                      key={item.role}
                      className="rounded-xl bg-[#F8F9FC] p-3.5 border border-[rgba(18,19,23,0.06)]"
                    >
                      <div className="text-xs font-semibold text-[#121317] mb-1">
                        {item.role}
                      </div>
                      <p className="text-xs text-[#45474D] leading-relaxed">
                        {item.access}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === "marks-sync" && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#F8F9FC] border border-[rgba(18,19,23,0.08)] p-4">
                <div className="flex items-center gap-2.5">
                  {isOffline ? (
                    <WifiOff size={16} style={{ color: theme.accentHex }} className="shrink-0" />
                  ) : (
                    <Wifi size={16} className="text-emerald-600 shrink-0" />
                  )}
                  <span className="text-xs font-medium text-[#121317]">
                    {isOffline
                      ? "Campus Connection Lost — Writing to IndexedDB Queue"
                      : "Online — Direct PostgreSQL Idempotent Sync"}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setIsOffline((v) => !v)}
                    className="min-h-[44px] px-3.5 py-2 rounded-full text-xs font-medium bg-white border border-[rgba(18,19,23,0.12)] hover:border-[#121317] text-[#121317] active:scale-[0.97] transition-all"
                  >
                    {isOffline ? "Restore Connection" : "Simulate Offline Drop"}
                  </button>
                  <button
                    type="button"
                    onClick={handleSimulateMarkEdit}
                    className="min-h-[44px] px-3.5 py-2 rounded-full text-xs font-medium bg-[#121317] text-white hover:bg-[#2F3034] active:scale-[0.97] transition-all"
                  >
                    Log Subject Mark
                  </button>
                </div>
              </div>

              <div className="rounded-2xl border border-[rgba(18,19,23,0.08)] p-4 sm:p-5 bg-white flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="font-['JetBrains_Mono'] text-[11px] uppercase tracking-[0.14em] text-[#6B7280]">
                    INDEXEDDB LOCAL QUEUE
                  </div>
                  <div className="text-lg font-medium text-[#121317] mt-1">
                    {queuedRecords} pending mark{" "}
                    {queuedRecords === 1 ? "record" : "records"}{" "}
                    {syncing ? "· Syncing..." : ""}
                  </div>
                  <p className="text-xs text-[#45474D] mt-1">
                    Teachers keep entering scores across all 19 cohorts without
                    losing unsaved rows when mobile data fluctuates.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleFlushQueue}
                  disabled={queuedRecords === 0 && !isOffline}
                  style={{
                    backgroundColor: theme.softBgHex,
                    borderColor: theme.softBorderRgba,
                    color: theme.accentDarkHex,
                  }}
                  className="min-h-[44px] px-4 py-2.5 rounded-full border text-xs font-medium disabled:opacity-50 hover:opacity-90 active:scale-[0.97] transition-all"
                >
                  Flush Queue to PostgreSQL
                </button>
              </div>
            </div>
          )}

          {activeTab === "bilingual-reports" && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="text-xs font-medium text-[#45474D]">
                  Deterministic PDF engine supporting mixed LTR + RTL layouts
                </div>
                <div className="inline-flex flex-wrap rounded-2xl sm:rounded-full bg-[#F8F9FC] p-1 border border-[rgba(18,19,23,0.08)] gap-1">
                  <button
                    type="button"
                    onClick={() => setReportLang("bilingual")}
                    className={`min-h-[44px] px-3.5 py-2 rounded-full text-xs font-medium active:scale-[0.97] transition-all ${
                      reportLang === "bilingual"
                        ? "bg-[#121317] text-white"
                        : "text-[#45474D] hover:bg-white hover:text-[#121317]"
                    }`}
                  >
                    English + Arabic (LTR/RTL)
                  </button>
                  <button
                    type="button"
                    onClick={() => setReportLang("english")}
                    className={`min-h-[44px] px-3.5 py-2 rounded-full text-xs font-medium active:scale-[0.97] transition-all ${
                      reportLang === "english"
                        ? "bg-[#121317] text-white"
                        : "text-[#45474D] hover:bg-white hover:text-[#121317]"
                    }`}
                  >
                    English Standard
                  </button>
                </div>
              </div>

              <div
                className="rounded-2xl border p-4 sm:p-5 space-y-3"
                style={{
                  backgroundColor: theme.softBgHex,
                  borderColor: theme.softBorderRgba,
                }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[rgba(18,19,23,0.08)] pb-3">
                  <div>
                    <div className="text-xs font-semibold text-[#121317]">
                      End-of-Term Academic Report Card
                    </div>
                    <div className="text-[11px] text-[#6B7280]">
                      Batch export ready · 207 learner profiles
                    </div>
                  </div>
                  {reportLang === "bilingual" && (
                    <div dir="rtl" className="text-xs font-semibold" style={{ color: theme.accentDarkHex }}>
                      بطاقة التقرير الأكاديمي
                    </div>
                  )}
                </div>
                <div className="grid grid-cols-3 gap-1.5 sm:gap-2 text-xs">
                  <div className="rounded-lg bg-white p-2 sm:p-2.5 border border-[rgba(18,19,23,0.06)]">
                    <div className="text-[#6B7280] text-[10.5px] sm:text-[11px]">Attendance</div>
                    <div className="font-semibold text-[#121317] text-[11.5px] sm:text-xs">Verified</div>
                  </div>
                  <div className="rounded-lg bg-white p-2 sm:p-2.5 border border-[rgba(18,19,23,0.06)]">
                    <div className="text-[#6B7280] text-[10.5px] sm:text-[11px]">Grade Engine</div>
                    <div className="font-semibold text-[#121317] text-[11.5px] sm:text-xs">
                      1,600+ marks
                    </div>
                  </div>
                  <div className="rounded-lg bg-white p-2 sm:p-2.5 border border-[rgba(18,19,23,0.06)]">
                    <div className="text-[#6B7280] text-[10.5px] sm:text-[11px]">Sign-off</div>
                    <div className="font-semibold text-[#121317] text-[11.5px] sm:text-xs">
                      Headteacher QR
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "momo-fees" && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-medium text-[#45474D]">
                  Sample bursar reconciliation queue (MTN MoMo &amp; Airtel Money)
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {(
                    [
                      { id: "all", label: "All Rails" },
                      { id: "momo", label: "Mobile Money" },
                      { id: "pending", label: "Needs Review" },
                    ] as const
                  ).map((btn) => (
                    <button
                      key={btn.id}
                      type="button"
                      onClick={() => setFeeFilter(btn.id)}
                      className={`min-h-[44px] px-3.5 py-2 rounded-full text-xs font-medium active:scale-[0.97] transition-all ${
                        feeFilter === btn.id
                          ? "bg-[#121317] text-white"
                          : "bg-[#F8F9FC] hover:bg-[#EFF2F7] text-[#45474D] hover:text-[#121317]"
                      }`}
                    >
                      {btn.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                {feeRows.map((row) => (
                  <div
                    key={row.ref}
                    className="rounded-xl bg-[#F8F9FC] border border-[rgba(18,19,23,0.08)] px-3.5 sm:px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs"
                  >
                    <div>
                      <span className="font-['JetBrains_Mono'] font-semibold text-[#121317]">
                        {row.ref}
                      </span>
                      <span className="text-[#45474D] ml-2">· {row.learner}</span>
                    </div>
                    <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                      <span className="text-[#6B7280]">{row.rail}</span>
                      <span className="font-semibold text-[#121317]">
                        {row.amount}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[11px] font-medium ${
                          row.status === "Matched"
                            ? "bg-emerald-50 text-emerald-700"
                            : ""
                        }`}
                        style={
                          row.status === "Matched"
                            ? undefined
                            : { backgroundColor: theme.softBgHex, color: theme.accentDarkHex }
                        }
                      >
                        {row.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Summary & Launch CTA */}
        <div className="lg:col-span-4 rounded-2xl bg-[#F8F9FC] border border-[rgba(18,19,23,0.08)] p-4 sm:p-5 space-y-4">
          <div
            className="font-['JetBrains_Mono'] text-[11px] uppercase tracking-[0.14em]"
            style={{ color: theme.accentDarkHex }}
          >
            VERIFIED EDUCATION STACK
          </div>
          <h3 className="text-base font-medium text-[#121317]">
            Built for Ugandan term cycles and intermittent campus Wi-Fi.
          </h3>
          <ul className="space-y-2 text-xs text-[#45474D]">
            <li className="flex items-start gap-2">
              <CheckCircle2 size={14} style={{ color: theme.accentHex }} className="shrink-0 mt-0.5" />
              <span>1 system live in production with 207 enrolled learners</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 size={14} style={{ color: theme.accentHex }} className="shrink-0 mt-0.5" />
              <span>19 active staff, 20+ teachers, 19 active cohorts</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 size={14} style={{ color: theme.accentHex }} className="shrink-0 mt-0.5" />
              <span>1,600+ marks records &amp; automated report cards</span>
            </li>
          </ul>
          <div className="space-y-2.5">
            <Link
              to="/demos/academic-control-room"
              className="w-full min-h-[44px] px-4 py-3 rounded-full bg-[#121317] hover:bg-[#2F3034] active:scale-[0.97] text-white text-xs font-medium inline-flex items-center justify-center gap-2 transition-all"
            >
              <span>Open Academic Control Room Demo</span>
              <ArrowRight size={14} />
            </Link>
            <Link
              to="/products/smart-report-engine"
              className="w-full min-h-[44px] px-4 py-2.5 rounded-full bg-white border border-[rgba(18,19,23,0.12)] hover:border-[#121317] active:scale-[0.97] text-[#121317] text-xs font-medium inline-flex items-center justify-center gap-2 transition-all"
            >
              <span>Explore Smart Report Engine Overview</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. Retail, Distribution & SMEs Interactive Widget                          */
/* -------------------------------------------------------------------------- */

type BranchKey = "kampala" | "mukono" | "entebbe";
type PaymentRail = "MTN MoMo" | "Airtel Money" | "Card / Cash";

const INITIAL_STOCK: Record<
  BranchKey,
  {
    label: string;
    items: { sku: string; name: string; unitPrice: number; stock: number; min: number }[];
  }
> = {
  kampala: {
    label: "Kampala Main Store",
    items: [
      { sku: "INV-101", name: "20L Cooking Oil Jerrycan", unitPrice: 118000, stock: 28, min: 10 },
      { sku: "INV-204", name: "50kg Maize Flour Sack", unitPrice: 94000, stock: 9, min: 10 },
      { sku: "INV-309", name: "Carton Bottled Water (24pk)", unitPrice: 18500, stock: 42, min: 15 },
    ],
  },
  mukono: {
    label: "Mukono Distribution Depot",
    items: [
      { sku: "INV-101", name: "20L Cooking Oil Jerrycan", unitPrice: 116000, stock: 54, min: 15 },
      { sku: "INV-204", name: "50kg Maize Flour Sack", unitPrice: 92000, stock: 31, min: 12 },
      { sku: "INV-309", name: "Carton Bottled Water (24pk)", unitPrice: 18000, stock: 12, min: 20 },
    ],
  },
  entebbe: {
    label: "Entebbe Road Retail",
    items: [
      { sku: "INV-101", name: "20L Cooking Oil Jerrycan", unitPrice: 120000, stock: 16, min: 8 },
      { sku: "INV-204", name: "50kg Maize Flour Sack", unitPrice: 95000, stock: 19, min: 10 },
      { sku: "INV-309", name: "Carton Bottled Water (24pk)", unitPrice: 19000, stock: 26, min: 12 },
    ],
  },
};

function RetailSmesSolutionWidget() {
  const theme = DOMAIN_THEMES.retail;
  const [branch, setBranch] = useState<BranchKey>("kampala");
  const [cartQty, setCartQty] = useState<Record<string, number>>({
    "INV-101": 1,
    "INV-204": 1,
    "INV-309": 2,
  });
  const [rail, setRail] = useState<PaymentRail>("MTN MoMo");
  const [receiptIssued, setReceiptIssued] = useState(false);

  const currentBranch = INITIAL_STOCK[branch];
  const subtotal = currentBranch.items.reduce(
    (sum, item) => sum + item.unitPrice * (cartQty[item.sku] ?? 0),
    0
  );

  const adjustQty = (sku: string, delta: number, maxStock: number) => {
    setReceiptIssued(false);
    setCartQty((prev) => {
      const next = Math.max(0, Math.min(maxStock, (prev[sku] ?? 0) + delta));
      return { ...prev, [sku]: next };
    });
  };

  return (
    <div className="rounded-2xl sm:rounded-3xl bg-white border border-[rgba(18,19,23,0.08)] shadow-sm overflow-hidden">
      <div className="px-4 sm:px-6 py-4 bg-[#121317] text-[#F8F9FC] flex flex-wrap items-center justify-between gap-3 sm:gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <Store size={18} style={{ color: "#6EE7B7" }} className="shrink-0" />
          <div className="min-w-0">
            <div
              className="font-['JetBrains_Mono'] text-[10px] sm:text-[11px] uppercase tracking-[0.14em]"
              style={{ color: "#6EE7B7" }}
            >
              MULTI-BRANCH STOCK &amp; CHECKOUT SIMULATOR
            </div>
            <div className="text-sm font-medium text-white">
              Live Stock Visibility + Mobile Money Till Summary
            </div>
          </div>
        </div>

        <Link
          to="/demos/commerce-pos-momo"
          style={{ backgroundColor: theme.accentHex }}
          className="min-h-[44px] px-4 py-2.5 rounded-full hover:opacity-90 active:scale-[0.97] text-white text-xs font-medium inline-flex items-center gap-1.5 transition-all"
        >
          <span>Launch Full POS &amp; MoMo Demo</span>
          <ArrowRight size={14} />
        </Link>
      </div>

      <div className="p-4 sm:p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6">
        {/* Left Branch Stock Panel */}
        <div className="lg:col-span-7 space-y-4 min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-['JetBrains_Mono'] text-[11px] uppercase tracking-[0.14em] text-[#45474D]">
              SELECT BRANCH LEDGER
            </span>
            <div tabIndex={0} className="flex sm:flex-wrap overflow-x-auto sm:overflow-visible gap-1.5 hide-scrollbar max-w-full">
              {(Object.keys(INITIAL_STOCK) as BranchKey[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    setBranch(key);
                    setReceiptIssued(false);
                  }}
                  className={`shrink-0 min-h-[44px] px-3.5 py-2 rounded-full text-xs font-medium active:scale-[0.97] transition-all ${
                    branch === key
                      ? "bg-[#121317] text-white"
                      : "bg-[#F8F9FC] hover:bg-white text-[#45474D] hover:text-[#121317] border border-[rgba(18,19,23,0.08)] hover:border-[rgba(18,19,23,0.24)]"
                  }`}
                >
                  {INITIAL_STOCK[key].label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2.5">
            {currentBranch.items.map((item) => {
              const qty = cartQty[item.sku] ?? 0;
              const remaining = item.stock - qty;
              const isLow = remaining <= item.min;
              return (
                <div
                  key={item.sku}
                  className="rounded-2xl bg-[#F8F9FC] border border-[rgba(18,19,23,0.08)] p-3.5 sm:p-4 flex flex-wrap items-center justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-['JetBrains_Mono'] text-[11px] text-[#6B7280]">
                        {item.sku}
                      </span>
                      {isLow && (
                        <span
                          className="px-2 py-0.5 rounded-full border text-[10px] font-medium"
                          style={{
                            backgroundColor: theme.softBgHex,
                            borderColor: theme.softBorderRgba,
                            color: theme.accentDarkHex,
                          }}
                        >
                          Reorder Alert
                        </span>
                      )}
                    </div>
                    <div className="text-sm font-medium text-[#121317] mt-0.5">
                      {item.name}
                    </div>
                    <div className="text-xs text-[#45474D] mt-0.5">
                      UGX {item.unitPrice.toLocaleString()} · {remaining} units remaining
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      aria-label={`Decrease ${item.name}`}
                      onClick={() => adjustQty(item.sku, -1, item.stock)}
                      className="w-11 h-11 min-w-[44px] min-h-[44px] rounded-full bg-white border border-[rgba(18,19,23,0.12)] flex items-center justify-center text-[#121317] hover:border-[#121317] active:scale-[0.95] transition-all"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="w-7 text-center text-sm font-semibold text-[#121317] tabular-nums">
                      {qty}
                    </span>
                    <button
                      type="button"
                      aria-label={`Increase ${item.name}`}
                      onClick={() => adjustQty(item.sku, 1, item.stock)}
                      className="w-11 h-11 min-w-[44px] min-h-[44px] rounded-full bg-white border border-[rgba(18,19,23,0.12)] flex items-center justify-center text-[#121317] hover:border-[#121317] active:scale-[0.95] transition-all"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right MoMo Till Checkout */}
        <div
          className="lg:col-span-5 rounded-2xl border p-4 sm:p-5 flex flex-col justify-between space-y-5"
          style={{
            backgroundColor: theme.softBgHex,
            borderColor: theme.softBorderRgba,
          }}
        >
          <div className="space-y-4">
            <div
              className="font-['JetBrains_Mono'] text-[11px] uppercase tracking-[0.14em]"
              style={{ color: theme.accentDarkHex }}
            >
              COUNTER CHECKOUT &amp; TILL SUMMARY
            </div>

            <div className="flex flex-wrap gap-1.5">
              {(["MTN MoMo", "Airtel Money", "Card / Cash"] as PaymentRail[]).map(
                (method) => (
                  <button
                    key={method}
                    type="button"
                    onClick={() => {
                      setRail(method);
                      setReceiptIssued(false);
                    }}
                    className={`min-h-[44px] px-3.5 py-2 rounded-full text-xs font-medium active:scale-[0.97] transition-all ${
                      rail === method
                        ? "bg-[#121317] text-white"
                        : "bg-white hover:bg-[#F8F9FC] text-[#45474D] hover:text-[#121317] border border-[rgba(18,19,23,0.08)] hover:border-[rgba(18,19,23,0.24)]"
                    }`}
                  >
                    {method}
                  </button>
                )
              )}
            </div>

            <div className="rounded-xl bg-white border border-[rgba(18,19,23,0.08)] p-4 space-y-2 text-xs">
              <div className="flex justify-between text-[#45474D]">
                <span>Branch</span>
                <span className="font-medium text-[#121317]">
                  {currentBranch.label}
                </span>
              </div>
              <div className="flex justify-between text-[#45474D]">
                <span>Payment Rail</span>
                <span className="font-medium text-[#121317]">{rail}</span>
              </div>
              <div className="pt-2 border-t border-[rgba(18,19,23,0.07)] flex justify-between items-baseline">
                <span className="font-medium text-[#121317]">Till Total</span>
                <span className="text-lg font-semibold text-[#121317]">
                  UGX {subtotal.toLocaleString()}
                </span>
              </div>
            </div>

            {receiptIssued && (
              <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3 text-xs text-emerald-800 flex items-start gap-2">
                <CheckCircle2 size={15} className="shrink-0 mt-0.5" />
                <span>
                  Sale logged to {currentBranch.label} via {rail}. Stock levels
                  and end-of-day cashbook updated atomically.
                </span>
              </div>
            )}
          </div>

          <div className="space-y-2.5">
            <button
              type="button"
              disabled={subtotal === 0}
              onClick={() => setReceiptIssued(true)}
              className="w-full min-h-[44px] px-4 py-3 rounded-full bg-[#121317] hover:bg-[#2F3034] disabled:opacity-40 active:scale-[0.97] text-white text-xs font-medium transition-all"
            >
              Simulate {rail} Checkout &amp; Deduct Stock
            </button>
            <Link
              to="/demos/commerce-pos-momo"
              className="w-full min-h-[44px] px-4 py-2.5 rounded-full bg-white border border-[rgba(18,19,23,0.12)] hover:border-[#121317] active:scale-[0.97] text-[#121317] text-xs font-medium inline-flex items-center justify-center gap-1.5 transition-all"
            >
              <span>Open Full POS &amp; MoMo Demo</span>
              <ArrowRight size={13} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. Clinics & Healthcare Interactive Widget                                 */
/* -------------------------------------------------------------------------- */

type ClinicStage = "Checked In" | "Triage" | "Consultation" | "Pharmacy";
type ClinicRole = "Reception" | "Clinician" | "Pharmacy";

interface PatientQueueRow {
  id: string;
  patientCode: string;
  visitType: string;
  stage: ClinicStage;
  reminderStatus: "Sent via WhatsApp" | "Queued";
  clinicalNote: string;
  rxStatus: string;
}

const INITIAL_PATIENT_QUEUE: PatientQueueRow[] = [
  {
    id: "PT-201",
    patientCode: "OPD-2041",
    visitType: "Antenatal Follow-up",
    stage: "Triage",
    reminderStatus: "Sent via WhatsApp",
    clinicalNote: "BP & vitals logged · Assigned to Dr. Room 2",
    rxStatus: "Routine supplements pending clinician sign-off",
  },
  {
    id: "PT-202",
    patientCode: "OPD-2042",
    visitType: "Lab Review & Consult",
    stage: "Consultation",
    reminderStatus: "Sent via WhatsApp",
    clinicalNote: "CBC result attached · Review in progress",
    rxStatus: "1 prescription ready for dispensary check",
  },
  {
    id: "PT-203",
    patientCode: "OPD-2043",
    visitType: "Paediatric Checkup",
    stage: "Checked In",
    reminderStatus: "Queued",
    clinicalNote: "Awaiting nurse vitals intake",
    rxStatus: "No dispense order yet",
  },
];

const STAGE_ORDER: ClinicStage[] = [
  "Checked In",
  "Triage",
  "Consultation",
  "Pharmacy",
];

function HealthcareSolutionWidget() {
  const theme = DOMAIN_THEMES.healthcare;
  const [role, setRole] = useState<ClinicRole>("Reception");
  const [queue, setQueue] = useState<PatientQueueRow[]>(INITIAL_PATIENT_QUEUE);
  const [reminderLog, setReminderLog] = useState<string | null>(null);

  const advanceStage = (id: string) => {
    setQueue((prev) =>
      prev.map((row) => {
        if (row.id !== id) return row;
        const idx = STAGE_ORDER.indexOf(row.stage);
        const nextStage = STAGE_ORDER[(idx + 1) % STAGE_ORDER.length];
        return { ...row, stage: nextStage };
      })
    );
  };

  const sendReminder = (id: string, code: string) => {
    setQueue((prev) =>
      prev.map((row) =>
        row.id === id ? { ...row, reminderStatus: "Sent via WhatsApp" } : row
      )
    );
    setReminderLog(
      `Consent-gated WhatsApp appointment reminder dispatched for ${code} (no clinical details exposed in message).`
    );
  };

  return (
    <div className="rounded-2xl sm:rounded-3xl bg-white border border-[rgba(18,19,23,0.08)] shadow-sm overflow-hidden">
      <div className="px-4 sm:px-6 py-4 bg-[#121317] text-[#F8F9FC] flex flex-wrap items-center justify-between gap-3 sm:gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <Stethoscope size={18} style={{ color: theme.accentHex }} className="shrink-0" />
          <div className="min-w-0">
            <div
              className="font-['JetBrains_Mono'] text-[10px] sm:text-[11px] uppercase tracking-[0.14em]"
              style={{ color: theme.accentHex }}
            >
              CLINIC TRIAGE &amp; WHATSAPP REMINDER WORKFLOW
            </div>
            <div className="text-sm font-medium text-white">
              Role-Scoped Patient Queue + Consent-Gated Appointment Alerts
            </div>
          </div>
        </div>

        <Link
          to="/demos/clinic-patient-ops"
          style={{ backgroundColor: theme.accentHex }}
          className="min-h-[44px] px-4 py-2.5 rounded-full hover:opacity-90 active:scale-[0.97] text-white text-xs font-medium inline-flex items-center gap-1.5 transition-all"
        >
          <span>Launch Clinic Ops Demo</span>
          <ArrowRight size={14} />
        </Link>
      </div>

      <div className="p-4 sm:p-6 md:p-8 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[rgba(18,19,23,0.08)]">
          <div>
            <div className="font-['JetBrains_Mono'] text-[11px] uppercase tracking-[0.14em] text-[#45474D]">
              INSPECT ROLE PERMISSIONS
            </div>
            <p className="text-xs text-[#6B7280] mt-0.5">
              Switch clinic roles to see how clinical notes stay hidden from front-desk queues.
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {(["Reception", "Clinician", "Pharmacy"] as ClinicRole[]).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRole(r)}
                className={`min-h-[44px] px-4 py-2 rounded-full text-xs font-medium active:scale-[0.97] transition-all ${
                  role === r
                    ? "bg-[#121317] text-white"
                    : "bg-[#F8F9FC] hover:bg-white text-[#45474D] hover:text-[#121317] border border-[rgba(18,19,23,0.08)] hover:border-[rgba(18,19,23,0.24)]"
                }`}
              >
                {r} View
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          {queue.map((row) => (
            <div
              key={row.id}
              className="rounded-2xl bg-[#F8F9FC] border border-[rgba(18,19,23,0.08)] p-4 flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-['JetBrains_Mono'] text-xs font-semibold text-[#121317]">
                    {row.patientCode}
                  </span>
                  <span className="text-xs font-medium text-[#45474D]">
                    · {row.visitType}
                  </span>
                  <span
                    className="px-2.5 py-0.5 rounded-full bg-white border border-[rgba(18,19,23,0.08)] text-[11px] font-medium"
                    style={{ color: theme.accentDarkHex }}
                  >
                    {row.stage}
                  </span>
                </div>

                <div className="text-xs text-[#45474D]">
                  {role === "Reception" && (
                    <span className="inline-flex items-center gap-1.5 text-[#6B7280]">
                      <Lock size={12} style={{ color: theme.accentHex }} />
                      Clinical notes restricted · Queue &amp; WhatsApp reminders only
                    </span>
                  )}
                  {role === "Clinician" && <span>{row.clinicalNote}</span>}
                  {role === "Pharmacy" && <span>{row.rxStatus}</span>}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => sendReminder(row.id, row.patientCode)}
                  className="min-h-[44px] px-3.5 py-2 rounded-full bg-white border border-[rgba(18,19,23,0.1)] hover:border-[#121317] active:scale-[0.97] text-xs font-medium text-[#121317] inline-flex items-center gap-1.5 transition-all"
                >
                  <MessageSquare size={12} style={{ color: theme.accentHex }} />
                  <span>
                    {row.reminderStatus === "Sent via WhatsApp"
                      ? "Reminder Sent"
                      : "Send WhatsApp Alert"}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => advanceStage(row.id)}
                  className="min-h-[44px] px-3.5 py-2 rounded-full bg-[#121317] hover:bg-[#2F3034] active:scale-[0.97] text-white text-xs font-medium transition-all"
                >
                  Advance Stage
                </button>
              </div>
            </div>
          ))}
        </div>

        {reminderLog && (
          <div
            className="rounded-xl border px-4 py-3 text-xs text-[#121317] flex flex-wrap items-center justify-between gap-3"
            style={{
              backgroundColor: theme.softBgHex,
              borderColor: theme.softBorderRgba,
            }}
          >
            <span>{reminderLog}</span>
            <Link
              to="/demos/clinic-patient-ops"
              className="min-h-[44px] inline-flex items-center font-medium hover:underline shrink-0"
              style={{ color: theme.accentDarkHex }}
            >
              Inspect full demo →
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. NGOs & Field Operations Interactive Widget                              */
/* -------------------------------------------------------------------------- */

interface FieldLogEntry {
  id: string;
  district: string;
  programme: string;
  grantCode: string;
  syncState: "Queued Offline (IndexedDB)" | "Synced & Verified";
}

const INITIAL_FIELD_LOGS: FieldLogEntry[] = [
  {
    id: "FLD-901",
    district: "Mukono Rural Sub-County",
    programme: "Clean Water Borehole Inspection",
    grantCode: "GR-WASH-04",
    syncState: "Synced & Verified",
  },
  {
    id: "FLD-902",
    district: "Wakiso Field Unit",
    programme: "Community Health Kit Distribution",
    grantCode: "GR-HLTH-11",
    syncState: "Queued Offline (IndexedDB)",
  },
];

function NgosFieldOpsSolutionWidget() {
  const theme = DOMAIN_THEMES.ngo;
  const [offlineMode, setOfflineMode] = useState(true);
  const [logs, setLogs] = useState<FieldLogEntry[]>(INITIAL_FIELD_LOGS);
  const [district, setDistrict] = useState("Buikwe Outreach Zone");

  const handleCaptureLog = () => {
    const nextId = `FLD-${903 + logs.length - 2}`;
    setLogs((prev) => [
      {
        id: nextId,
        district,
        programme: "Household Follow-up & Voucher Log",
        grantCode: "GR-FIELD-08",
        syncState: offlineMode
          ? "Queued Offline (IndexedDB)"
          : "Synced & Verified",
      },
      ...prev,
    ]);
  };

  const handleSyncAll = () => {
    setOfflineMode(false);
    setLogs((prev) =>
      prev.map((item) => ({ ...item, syncState: "Synced & Verified" }))
    );
  };

  const pendingCount = logs.filter(
    (l) => l.syncState === "Queued Offline (IndexedDB)"
  ).length;

  return (
    <div className="rounded-2xl sm:rounded-3xl bg-white border border-[rgba(18,19,23,0.08)] shadow-sm overflow-hidden">
      <div className="px-4 sm:px-6 py-4 bg-[#121317] text-[#F8F9FC] flex flex-wrap items-center justify-between gap-3 sm:gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <Globe2 size={18} style={{ color: "#86EFAC" }} className="shrink-0" />
          <div className="min-w-0">
            <div
              className="font-['JetBrains_Mono'] text-[10px] sm:text-[11px] uppercase tracking-[0.14em]"
              style={{ color: "#86EFAC" }}
            >
              OFFLINE FIELD CAPTURE &amp; DONOR ACCOUNTABILITY SIMULATOR
            </div>
            <div className="text-sm font-medium text-white">
              Zero-Signal Field Logs + Grant-Tagged Audit Exports
            </div>
          </div>
        </div>

        <Link
          to="/contact"
          style={{ backgroundColor: theme.accentHex }}
          className="min-h-[44px] px-4 py-2.5 rounded-full hover:opacity-90 active:scale-[0.97] text-white text-xs font-medium inline-flex items-center gap-1.5 transition-all"
        >
          <span>Scope Your Field System</span>
          <ArrowRight size={14} />
        </Link>
      </div>

      <div className="p-4 sm:p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6">
        <div className="lg:col-span-5 rounded-2xl bg-[#F8F9FC] border border-[rgba(18,19,23,0.08)] p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-['JetBrains_Mono'] text-[11px] uppercase tracking-[0.14em] text-[#45474D]">
              FIELD DEVICE CONNECTIVITY
            </span>
            <button
              type="button"
              onClick={() => setOfflineMode((v) => !v)}
              className={`min-h-[44px] px-3.5 py-2 rounded-full text-xs font-medium inline-flex items-center gap-1.5 border active:scale-[0.97] transition-all ${
                offlineMode
                  ? "hover:opacity-90"
                  : "bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border-emerald-200"
              }`}
              style={
                offlineMode
                  ? {
                      backgroundColor: theme.softBgHex,
                      color: theme.accentDarkHex,
                      borderColor: theme.softBorderRgba,
                    }
                  : undefined
              }
            >
              {offlineMode ? <CloudOff size={12} /> : <Wifi size={12} />}
              <span>{offlineMode ? "Offline Mode" : "Online Sync"}</span>
            </button>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#121317] mb-1.5">
              Field Site / District Tag
            </label>
            <select
              value={district}
              onChange={(e) => setDistrict(e.target.value)}
              className="w-full min-h-[44px] rounded-xl bg-white border border-[rgba(18,19,23,0.12)] px-3 py-2 text-sm sm:text-xs text-[#121317]"
            >
              <option value="Buikwe Outreach Zone">Buikwe Outreach Zone</option>
              <option value="Mukono Rural Sub-County">
                Mukono Rural Sub-County
              </option>
              <option value="Kayunga Field Station">
                Kayunga Field Station
              </option>
            </select>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleCaptureLog}
              className="flex-1 min-h-[44px] px-4 py-2.5 rounded-full bg-[#121317] hover:bg-[#2F3034] active:scale-[0.97] text-white text-xs font-medium transition-all"
            >
              Capture Field Log
            </button>
            <button
              type="button"
              onClick={handleSyncAll}
              disabled={pendingCount === 0}
              className="min-h-[44px] px-4 py-2.5 rounded-full bg-white border border-[rgba(18,19,23,0.12)] hover:border-[#121317] disabled:opacity-40 active:scale-[0.97] text-xs font-medium text-[#121317] transition-all"
            >
              Sync ({pendingCount})
            </button>
          </div>

          <p className="text-xs text-[#6B7280] leading-relaxed">
            Every record receives a client UUID and grant line code offline so
            reconnecting in town never creates duplicate beneficiary counts.
          </p>
        </div>

        <div className="lg:col-span-7 space-y-3">
          <div className="flex items-center justify-between">
            <span className="font-['JetBrains_Mono'] text-[11px] uppercase tracking-[0.14em] text-[#45474D]">
              DONOR ACCOUNTABILITY LEDGER
            </span>
            <span className="text-xs text-[#45474D]">
              {pendingCount} queued offline · {logs.length - pendingCount} synced
            </span>
          </div>

          <div className="space-y-2.5">
            {logs.map((entry) => (
              <div
                key={entry.id}
                className="rounded-2xl bg-[#F8F9FC] border border-[rgba(18,19,23,0.08)] p-4 flex flex-wrap items-center justify-between gap-3 text-xs"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-['JetBrains_Mono'] font-semibold text-[#121317]">
                      {entry.id}
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-white border border-[rgba(18,19,23,0.08)] font-['JetBrains_Mono'] text-[10px] text-[#45474D]">
                      {entry.grantCode}
                    </span>
                  </div>
                  <div className="font-medium text-[#121317] mt-1">
                    {entry.programme}
                  </div>
                  <div className="text-[#6B7280]">{entry.district}</div>
                </div>

                <span
                  className={`px-3 py-1 rounded-full text-[11px] font-medium ${
                    entry.syncState === "Synced & Verified"
                      ? "bg-emerald-50 text-emerald-700"
                      : ""
                  }`}
                  style={
                    entry.syncState === "Synced & Verified"
                      ? undefined
                      : { backgroundColor: theme.softBgHex, color: theme.accentDarkHex }
                  }
                >
                  {entry.syncState}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 5. Professional Services & Consultancies Interactive Widget                */
/* -------------------------------------------------------------------------- */

function ProfessionalServicesSolutionWidget() {
  const theme = DOMAIN_THEMES.professional;
  const [selectedStage, setSelectedStage] = useState<
    "intake" | "aura-triage" | "billing"
  >("intake");
  const [approvedByPartner, setApprovedByPartner] = useState(false);

  return (
    <div className="rounded-2xl sm:rounded-3xl bg-white border border-[rgba(18,19,23,0.08)] shadow-sm overflow-hidden">
      <div className="px-4 sm:px-6 py-4 bg-[#121317] text-[#F8F9FC] flex flex-wrap items-center justify-between gap-3 sm:gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <Briefcase size={18} style={{ color: "#94A3B8" }} className="shrink-0" />
          <div className="min-w-0">
            <div
              className="font-['JetBrains_Mono'] text-[10px] sm:text-[11px] uppercase tracking-[0.14em]"
              style={{ color: "#94A3B8" }}
            >
              CLIENT INTAKE, BILLING &amp; AURA AI QUALIFICATION
            </div>
            <div className="text-sm font-medium text-white">
              Structured Matter Onboarding + Human-Gated AI Triage
            </div>
          </div>
        </div>

        <Link
          to="/demos/aura-ai-control-tower"
          style={{ backgroundColor: theme.accentHex }}
          className="min-h-[44px] px-4 py-2.5 rounded-full hover:opacity-90 active:scale-[0.97] text-white text-xs font-medium inline-flex items-center gap-1.5 transition-all"
        >
          <span>Launch Aura AI Control Tower</span>
          <ArrowRight size={14} />
        </Link>
      </div>

      <div className="p-4 sm:p-6 md:p-8 space-y-5">
        <div tabIndex={0} className="flex sm:flex-wrap overflow-x-auto sm:overflow-visible gap-2 hide-scrollbar">
          {[
            { id: "intake", label: "01. Client Matter Intake" },
            { id: "aura-triage", label: "02. Aura AI (Beta) Qualification" },
            { id: "billing", label: "03. Milestone Billing (MoMo & Card)" },
          ].map((step) => (
            <button
              key={step.id}
              type="button"
              onClick={() =>
                setSelectedStage(step.id as "intake" | "aura-triage" | "billing")
              }
              className={`shrink-0 min-h-[44px] px-4 py-2.5 rounded-full text-xs font-medium active:scale-[0.97] transition-all ${
                selectedStage === step.id
                  ? "bg-[#121317] text-white"
                  : "bg-[#F8F9FC] hover:bg-white text-[#45474D] hover:text-[#121317] border border-[rgba(18,19,23,0.08)] hover:border-[rgba(18,19,23,0.24)]"
              }`}
            >
              {step.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-start">
          <div className="lg:col-span-8 rounded-2xl bg-[#F8F9FC] border border-[rgba(18,19,23,0.08)] p-4 sm:p-5">
            {selectedStage === "intake" && (
              <div className="space-y-3">
                <div
                  className="font-['JetBrains_Mono'] text-[11px] uppercase tracking-[0.14em]"
                  style={{ color: theme.accentDarkHex }}
                >
                  INBOUND WHATSAPP &amp; PORTAL CAPTURE
                </div>
                <div className="rounded-xl bg-white border border-[rgba(18,19,23,0.08)] p-4 text-xs space-y-2">
                  <div className="font-medium text-[#121317]">
                    Enquiry: Corporate Registration &amp; Tax Advisory Retainer
                  </div>
                  <p className="text-[#45474D]">
                    Extracted fields: Entity type, target timeline, required statutory
                    documents, and preferred Kampala or remote consultation slot.
                  </p>
                </div>
                <div className="text-xs text-[#45474D]">
                  Replaces ad-hoc WhatsApp threads with a structured intake checklist
                  and private document upload room.
                </div>
              </div>
            )}

            {selectedStage === "aura-triage" && (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className="font-['JetBrains_Mono'] text-[11px] uppercase tracking-[0.14em]"
                    style={{ color: theme.accentDarkHex }}
                  >
                    AURA AI (BETA) · HUMAN-IN-THE-LOOP GATE
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-white border border-[rgba(18,19,23,0.08)] text-[11px] font-medium text-[#121317]">
                    {approvedByPartner
                      ? "Approved by Senior Partner"
                      : "Awaiting Partner Sign-off"}
                  </span>
                </div>
                <div className="rounded-xl bg-white border border-[rgba(18,19,23,0.08)] p-4 text-xs space-y-2">
                  <div className="font-medium text-[#121317]">
                    Drafted Scope Summary &amp; Conflict Check
                  </div>
                  <p className="text-[#45474D]">
                    Aura AI classifies enquiry urgency, checks internal service catalog
                    policies via read-only retrieval, and prepares a draft engagement
                    summary — never sending client quotes without partner approval.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setApprovedByPartner((v) => !v)}
                  className="min-h-[44px] px-4 py-2.5 rounded-full bg-[#121317] hover:bg-[#B54D25] active:scale-[0.97] text-white text-xs font-medium transition-all"
                >
                  {approvedByPartner
                    ? "Reset Partner Approval Gate"
                    : "Approve Draft & Dispatch Portal Link"}
                </button>
              </div>
            )}

            {selectedStage === "billing" && (
              <div className="space-y-3">
                <div
                  className="font-['JetBrains_Mono'] text-[11px] uppercase tracking-[0.14em]"
                  style={{ color: theme.accentDarkHex }}
                >
                  STRUCTURED MILESTONE INVOICING
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  {[
                    {
                      milestone: "Milestone 1 · Engagement Kickoff",
                      rail: "MTN MoMo / Card",
                      state: "Settled",
                    },
                    {
                      milestone: "Milestone 2 · Draft Filing Review",
                      rail: "Airtel Money / Card",
                      state: "Active Invoice",
                    },
                    {
                      milestone: "Milestone 3 · Final Handover",
                      rail: "MoMo / Card",
                      state: "Scheduled",
                    },
                  ].map((m) => (
                    <div
                      key={m.milestone}
                      className="rounded-xl bg-white border border-[rgba(18,19,23,0.08)] p-3.5 space-y-1"
                    >
                      <div className="font-medium text-[#121317]">{m.milestone}</div>
                      <div className="text-[#6B7280]">{m.rail}</div>
                      <div className="font-medium" style={{ color: theme.accentHex }}>
                        {m.state}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div
            className="lg:col-span-4 rounded-2xl border p-4 sm:p-5 space-y-3"
            style={{
              backgroundColor: theme.softBgHex,
              borderColor: theme.softBorderRgba,
            }}
          >
            <div className="text-xs font-semibold text-[#121317]">
              Inspect Aura AI Governance Live
            </div>
            <p className="text-xs text-[#45474D] leading-relaxed">
              See how our Aura AI (Beta) Control Tower logs every qualification step,
              scrubs sensitive PII, and holds high-stakes actions for staff approval.
            </p>
            <Link
              to="/demos/aura-ai-control-tower"
              className="w-full min-h-[44px] px-4 py-2.5 rounded-full bg-[#121317] hover:bg-[#2F3034] active:scale-[0.97] text-white text-xs font-medium inline-flex items-center justify-center gap-1.5 transition-all"
            >
              <span>Open Aura AI Control Tower</span>
              <ArrowRight size={13} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 1. EducationSolutionPage (/solutions/education)                            */
/* -------------------------------------------------------------------------- */

const EDUCATION_CONFIG: ServicePageConfig = {
  themeKey: "education",
  showSectionNav: true,
  deliveryPreset: "education",
  closingModule: "sandbox",
  sandboxSpotlight: {
    badge: "LIVE EDUCATION SANDBOX · ACADEMIC CONTROL ROOM",
    title: "Test offline marks entry, bilingual PDFs & role permissions live.",
    subtitle:
      "Launch our full-screen Academic Control Room sandbox modeled on our live Ugandan school system (207 learners, 20+ teachers, 1,600+ marks).",
    href: "/demos/academic-control-room",
    highlights: [
      "Editable marks grid with live grade & class average recalculation",
      "Campus Online / Offline (IndexedDB) sync queue simulation",
      "Bilingual English LTR + Arabic RTL report card preview",
    ],
  },
  midPageCta: {
    headline: "Replacing end-of-term Excel chaos or bilingual manual formatting?",
    subtext:
      "Bring us your grading scale and cohort structure — we map Teacher, Bursar, and Headteacher roles into a clean 2–4 week build.",
    buttonLabel: "Scope your school system",
    href: "/contact?service=Software%20%26%20Data%20Systems",
    secondaryLabel: "Try Academic Sandbox",
    secondaryHref: "/demos/academic-control-room",
  },
  ctaConfig: {
    eyebrow: "SCHOOLS & EDUCATION SYSTEMS",
    title: "Ready to run next term without spreadsheet bottlenecks?",
    subtitle:
      "Scope your learner portal, offline marks entry, bilingual PDF engine, and MTN MoMo fee tracking with 100% source ownership.",
    primaryLabel: "Scope your school system",
    primaryHref: "/contact?service=Software%20%26%20Data%20Systems",
    secondaryLabel: "Launch Academic Sandbox",
    secondaryHref: "/demos/academic-control-room",
  },
  breadcrumbs: [
    { label: "Home", href: "/" },
    { label: "Solutions", href: "/use-cases" },
    { label: "Schools & Education" },
  ],
  eyebrow: "VERTICAL SOLUTION · EDUCATION",
  badge: "PRODUCTION VERIFIED",
  title: "Academic control rooms and report engines built for Ugandan schools.",
  subtitle:
    "Unify learner enrollment, offline-resilient marks entry, bilingual English/Arabic report cards, and Mobile Money fee tracking in one role-scoped system.",
  primaryCtaLabel: "Scope your school system",
  deliveryWindow: "2–4 weeks",
  quickAnswer:
    "Backed by 3 years of engineering experience in Kampala and Mukono, Arch Computing builds custom school management portals and academic report engines in 2–4 weeks. Our Smart Report Engine & Academic Control Room runs in live production managing 207 enrolled learners, 19 active staff, 20+ teachers, 19 active cohorts, and 1,600+ marks records. You pay by milestone via MTN MoMo, Airtel Money, or Card and own 100% of the Source Code and Design Files.",
  interactiveProof: {
    eyebrow: "INTERACTIVE EDUCATION WORKFLOW PREVIEW",
    title: "Explore Academic Control Room, offline marks sync, bilingual PDFs & MoMo fees.",
    subtitle:
      "Switch between the four core school workflows below or launch the full interactive Academic Control Room demo.",
    widget: <EducationSolutionWidget />,
  },
  whoItIsFor: [
    "Primary, secondary, and bilingual schools tired of end-of-term spreadsheet crashes and lost marks.",
    "Headteachers and academic directors who need instant visibility across every cohort and subject teacher.",
    "School bursars manually reconciling MTN MoMo, Airtel Money, and bank slips against term balances.",
    "Training institutes needing admissions portals, attendance logs, and automated certificate or report PDFs.",
  ],
  problemsSolved: [
    {
      before:
        "Teachers emailing conflicting Excel mark sheets at the end of term while formatting breaks across devices.",
      after:
        "One keyboard-friendly marks entry grid with IndexedDB offline queuing so scores sync cleanly when connectivity returns.",
    },
    {
      before:
        "Days spent manually laying out bilingual English (LTR) and Arabic (RTL) report cards in Word or Publisher.",
      after:
        "Deterministic batch PDF report card generation that renders clean bilingual layouts for entire cohorts in minutes.",
    },
    {
      before:
        "Bursars chasing parents over mismatched Mobile Money screenshots and unlabelled fee deposits.",
      after:
        "Structured MTN MoMo, Airtel Money, and Card fee ledgers linked directly to each learner account.",
    },
    {
      before:
        "Annual school software subscriptions that lock your learner data inside rigid templates you do not own.",
      after:
        "100% Source Code and Design Files handed over upon full payment — tailored around your exact grading rules.",
    },
  ],
  deliverables: [
    {
      title: "Academic Control Room Dashboard",
      desc: "Real-time overview of enrolled learners, active cohorts, subject completion, and pending approvals.",
    },
    {
      title: "Offline-Capable Marks Entry Grid",
      desc: "Fast teacher scoring interface backed by IndexedDB local queueing so intermittent campus Wi-Fi never loses marks.",
    },
    {
      title: "Bilingual Report Card PDF Engine",
      desc: "Automated batch report cards supporting English LTR, Arabic RTL, custom grading scales, and verification stamps.",
    },
    {
      title: "Cohort & Attendance Rosters",
      desc: "Daily roll calls, class stream assignments, and term-over-term learner progression records.",
    },
    {
      title: "MTN MoMo & Airtel Fee Ledgers",
      desc: "Term invoicing, partial payment tracking, bursar verification queues, and printable fee receipts.",
    },
    {
      title: "Staff Training & 100% Code Handover",
      desc: "Role-by-role teacher and bursar walkthroughs plus full Source Code and Design Files on final payment.",
    },
  ],
  techStack: [
    {
      category: "Frontend & Offline",
      items: ["React", "TypeScript", "Tailwind CSS", "IndexedDB Sync"],
    },
    {
      category: "Database & Roles",
      items: ["PostgreSQL", "Supabase RLS", "Teacher / Bursar RBAC", "Audit Trails"],
    },
    {
      category: "Documents & Fees",
      items: ["Bilingual PDF Engine", "LTR + RTL Layout", "MTN MoMo", "Airtel Money"],
    },
    {
      category: "Delivery & IP",
      items: ["2–4 Week Sprints", "Staff Onboarding", "Milestone Billing", "100% Source Code"],
    },
  ],
  proofHighlight: {
    eyebrow: "VERIFIED LIVE PRODUCTION PROOF",
    title: "Smart Report Engine & Academic Control Room",
    desc: "Designed, engineered, and deployed into live daily production for a Ugandan school — unifying learner records, offline-resilient teacher marks entry, cohort oversight, and bilingual PDF report cards.",
    metrics: [
      { value: "1", label: "System in live production" },
      { value: "207", label: "Enrolled learners managed" },
      { value: "19", label: "Active staff & 19 active cohorts" },
      { value: "1,600+", label: "Marks records across 20+ teachers" },
    ],
    image: "/images/showcase/control-room.jpg",
    note: "Verified production figures from our active Ugandan school deployment (school name kept confidential).",
  },
  pricingNote: {
    headline: "Scoped to your school modules, paid per milestone.",
    detail:
      "Core school portals and report engines ship in 2–4 weeks, with optional 1–2 week Aura AI (Beta) sprints for WhatsApp parent fee reminders or admissions triage. Pay via MTN MoMo, Airtel Money, or Card.",
    factors: [
      "Number of user roles (Headteacher, Teachers, Bursar, Parents)",
      "Custom grading rules and bilingual LTR/RTL report card templates",
      "Historical learner and marks spreadsheet migration",
      "100% Source Code & Design Files included on full payment",
    ],
  },
  faqs: [
    {
      q: "Will teachers lose marks if campus internet drops mid-entry?",
      a: "No. We build marks entry with local browser queueing (IndexedDB) so teachers keep entering scores offline and records sync idempotently to PostgreSQL once connectivity returns.",
    },
    {
      q: "Can our report cards follow our school's exact grading scale and bilingual layout?",
      a: "Yes. Unlike rigid SaaS tools, we encode your exact subject weights, division or competency rules, and English/Arabic LTR+RTL formatting directly into the PDF generator.",
    },
    {
      q: "How do bursars track MTN MoMo and Airtel Money school fees?",
      a: "Fee payments can be captured through integrated Mobile Money workflows or verified in a bursar reconciliation queue that ties transaction IDs straight to each learner ledger.",
    },
    {
      q: "How long does it take to launch before a new term starts?",
      a: "Most school systems ship in 2–4 weeks, with weekly milestone reviews so your admin team and teachers can test real cohorts well before end-of-term reporting.",
    },
    {
      q: "Do we own the school software outright after launch?",
      a: "Yes. Upon completing final milestone payment, 100% of the Source Code and Design Files belong to your institution with zero recurring per-student license lock-in.",
    },
  ],
};

export function EducationSolutionPage() {
  return <ServicePageTemplate config={EDUCATION_CONFIG} />;
}

/* -------------------------------------------------------------------------- */
/* 2. RetailSmesSolutionPage (/solutions/retail-smes)                         */
/* -------------------------------------------------------------------------- */

const RETAIL_SMES_CONFIG: ServicePageConfig = {
  themeKey: "retail",
  showSectionNav: true,
  deliveryPreset: "retail",
  closingModule: "sandbox",
  sandboxSpotlight: {
    badge: "COMMERCE SANDBOX · POS & MOBILE MONEY",
    title: "Test fast counter checkout, branch stock & MoMo settlement live.",
    subtitle:
      "Launch our full-screen POS & Mobile Money sandbox to ring up UGX SKUs, switch cashier vs manager views, and simulate MTN MoMo / Airtel Money settlement.",
    href: "/demos/commerce-pos-momo",
    highlights: [
      "Clickable UGX SKU catalog with dynamic stock deduction",
      "MTN MoMo, Airtel Money & Card payment push simulation",
      "Live auto-matched settlement ledger with transaction refs",
    ],
  },
  midPageCta: {
    headline: "Losing margin to untracked branch stock or manual till reconciliation?",
    subtext:
      "Share your SKU list and branch setup — we structure counter POS, reorder alerts, and MTN MoMo / Airtel tracking in 2–4 weeks.",
    buttonLabel: "Scope your retail & POS system",
    href: "/contact?service=Software%20%26%20Data%20Systems",
    secondaryLabel: "Try POS & MoMo Sandbox",
    secondaryHref: "/demos/commerce-pos-momo",
  },
  ctaConfig: {
    eyebrow: "RETAIL, DISTRIBUTION & SMES",
    title: "Ready for real-time stock control across every branch?",
    subtitle:
      "Ship a fast counter POS, multi-branch inventory ledger, and clean Mobile Money cashbook with zero per-branch SaaS lock-in.",
    primaryLabel: "Scope your retail & POS system",
    primaryHref: "/contact?service=Software%20%26%20Data%20Systems",
    secondaryLabel: "Launch POS & MoMo Sandbox",
    secondaryHref: "/demos/commerce-pos-momo",
  },
  breadcrumbs: [
    { label: "Home", href: "/" },
    { label: "Solutions", href: "/use-cases" },
    { label: "Retail, Distribution & SMEs" },
  ],
  eyebrow: "VERTICAL SOLUTION · RETAIL & SMES",
  title: "POS, multi-branch inventory, and Mobile Money reconciliation built for speed.",
  subtitle:
    "Give shop owners, wholesalers, and distributors real-time stock control, fast counter checkout, supplier ledgers, and clean MTN MoMo & Airtel Money till summaries.",
  primaryCtaLabel: "Scope your retail & POS system",
  deliveryWindow: "2–4 weeks",
  quickAnswer:
    "With 3 years of engineering experience in Kampala and Mukono, Arch Computing builds custom POS, multi-branch stock control, and e-commerce storefronts in 2–4 weeks. Designed around Ugandan retail realities, your team gets instant counter checkout, reorder alerts, and MTN MoMo, Airtel Money, and Card reconciliation — paid by milestone with 100% Source Code and Design ownership on completion.",
  interactiveProof: {
    eyebrow: "INTERACTIVE RETAIL & MOMO PREVIEW",
    title: "Test multi-branch stock visibility and counter Mobile Money checkout.",
    subtitle:
      "Switch branches, adjust cart quantities, simulate an MTN MoMo or Airtel Money sale, or launch our full Commerce POS & MoMo demo.",
    widget: <RetailSmesSolutionWidget />,
  },
  whoItIsFor: [
    "Retailers, supermarkets, and hardware shops replacing paper receipt books with fast digital POS.",
    "Wholesalers and distributors tracking stock transfers and credit sales across Kampala, Mukono, and upcountry depots.",
    "Pharmacies and FMCG stores needing low-stock alerts, batch tracking, and staff shift accountability.",
    "Growing merchants adding online ordering with MTN MoMo, Airtel Money, and Card checkout.",
  ],
  problemsSolved: [
    {
      before:
        "Stock shrinkage and unexpected out-of-stocks discovered days too late in manual notebooks or siloed Excel sheets.",
      after:
        "Real-time stock deduction per sale, branch-level inventory visibility, and automated reorder threshold alerts.",
    },
    {
      before:
        "Cashiers and managers spending an hour every night reconciling cash drawers against MTN MoMo and Airtel SMS alerts.",
      after:
        "Every transaction tagged by payment rail and cashier shift for clean one-click end-of-day till closure.",
    },
    {
      before:
        "Heavy desktop POS software that stalls on modest shop laptops or breaks when shop internet blinks.",
      after:
        "Lightweight browser POS engineered for fast barcode or keyboard entry with resilient sync when connectivity recovers.",
    },
    {
      before:
        "Paying perpetual per-branch SaaS fees for features that still do not match your wholesale pricing tiers.",
      after:
        "Custom pricing rules, credit ledgers, and 100% Source Code & Design Files owned outright after final payment.",
    },
  ],
  deliverables: [
    {
      title: "Fast Counter POS Interface",
      desc: "Low-latency cart, quantity adjustments, receipt printing, and split payment capture for busy counters.",
    },
    {
      title: "Multi-Branch Inventory & Transfers",
      desc: "Live stock counts per location, inter-branch dispatch logs, supplier restocks, and shrinkage audit trails.",
    },
    {
      title: "MTN MoMo, Airtel & Card Reconciliation",
      desc: "Structured digital payment collection and reference tracking tied directly to shift cashbooks.",
    },
    {
      title: "Wholesale Credit & Supplier Ledgers",
      desc: "Track trade customer balances, partial repayments, supplier invoices, and gross margin per SKU.",
    },
    {
      title: "Role-Scoped Owner & Cashier Views",
      desc: "Cashiers ring up sales cleanly while profit margins, stock adjustments, and void logs stay admin-restricted.",
    },
    {
      title: "Training & Full Source Ownership",
      desc: "On-site or remote cashier training plus 100% Source Code and Design Files transferred on final payment.",
    },
  ],
  techStack: [
    {
      category: "POS & Storefront",
      items: ["React", "TypeScript", "Tailwind CSS", "Offline Queueing"],
    },
    {
      category: "Inventory & DB",
      items: ["PostgreSQL", "Atomic Stock Tx", "Supabase RLS", "Branch Audit Logs"],
    },
    {
      category: "Payments",
      items: ["MTN MoMo API", "Airtel Money", "Card Gateways", "Shift Cashbooks"],
    },
    {
      category: "Handover",
      items: ["2–4 Week Build", "CSV / Excel Import", "Milestone Payments", "100% Source Repo"],
    },
  ],
  pricingNote: {
    headline: "Scoped by branch count and payment flows, paid per milestone.",
    detail:
      "Standard POS, inventory, and storefront builds ship in 2–4 weeks. Milestones are payable via MTN MoMo, Airtel Money, or Card, with optional 1–2 week Aura AI (Beta) sprints for WhatsApp order intake.",
    factors: [
      "Number of store branches, warehouses, and cashier roles",
      "Wholesale credit ledgers, batch expiry, or e-commerce storefront needs",
      "Existing product catalog cleanup and opening stock import",
      "100% Source Code & Design Files included on full payment",
    ],
  },
  faqs: [
    {
      q: "Can we manage multiple branches from one owner dashboard?",
      a: "Yes. Every branch gets its own live stock ledger and shift totals while the owner dashboard rolls up sales, low-stock alerts, and transfers across locations.",
    },
    {
      q: "Does the POS support MTN MoMo, Airtel Money, cash, and Card?",
      a: "Yes. Sales can be recorded or collected across MTN MoMo, Airtel Money, Card, and cash — including split payments — so daily till reconciliation matches reality.",
    },
    {
      q: "What happens if the shop Wi-Fi or mobile hotspot disconnects?",
      a: "We can build local offline queueing into the cashier terminal so sales continue uninterrupted and sync cleanly once the connection returns.",
    },
    {
      q: "Can we import our existing Excel product and price list?",
      a: "Yes. We clean, normalize, and import your existing SKUs, unit prices, and opening quantities as part of the build milestones.",
    },
    {
      q: "Are there ongoing per-branch license fees after launch?",
      a: "No vendor lock-in. Upon full payment you receive 100% of the Source Code and Design Files, and you only pay standard hosting or optional support if requested.",
    },
  ],
};

export function RetailSmesSolutionPage() {
  return <ServicePageTemplate config={RETAIL_SMES_CONFIG} />;
}

/* -------------------------------------------------------------------------- */
/* 3. HealthcareSolutionPage (/solutions/healthcare)                          */
/* -------------------------------------------------------------------------- */

const HEALTHCARE_CONFIG: ServicePageConfig = {
  themeKey: "healthcare",
  showSectionNav: true,
  deliveryPreset: "healthcare",
  closingModule: "sandbox",
  sandboxSpotlight: {
    badge: "HEALTHCARE OPS SANDBOX · CLINIC TRIAGE & PHARMACY",
    title: "Inspect role-isolated patient queues and pharmacy billing live.",
    subtitle:
      "Launch our full-screen Clinic Patient Ops sandbox to switch between Reception, Clinician, and Pharmacy permissions and test Mobile Money visit checkout.",
    href: "/demos/clinic-patient-ops",
    highlights: [
      "Live reception triage queue with priority tags",
      "Role-locked clinical notes vs front-desk billing visibility",
      "Pharmacy dispensing tied to stock & MoMo / Card receipts",
    ],
  },
  midPageCta: {
    headline: "Need strict separation between reception billing and clinical notes?",
    subtext:
      "Start with a focused 1–2 week WhatsApp reminder sprint or scope a full 2–4 week outpatient, triage, and dispensary portal.",
    buttonLabel: "Scope your clinic platform",
    href: "/contact?service=Software%20%26%20Data%20Systems",
    secondaryLabel: "Try Clinic Ops Sandbox",
    secondaryHref: "/demos/clinic-patient-ops",
  },
  ctaConfig: {
    eyebrow: "CLINICS & HEALTHCARE SYSTEMS",
    title: "Ready to replace paper patient folders with calm, role-safe workflows?",
    subtitle:
      "Build outpatient triage, database-enforced clinician privacy, pharmacy stock, and consent-gated WhatsApp reminders with 100% source ownership.",
    primaryLabel: "Scope your clinic platform",
    primaryHref: "/contact?service=Software%20%26%20Data%20Systems",
    secondaryLabel: "Launch Clinic Ops Sandbox",
    secondaryHref: "/demos/clinic-patient-ops",
  },
  breadcrumbs: [
    { label: "Home", href: "/" },
    { label: "Solutions", href: "/use-cases" },
    { label: "Clinics & Healthcare" },
  ],
  eyebrow: "VERTICAL SOLUTION · HEALTHCARE",
  title: "Patient intake queues, role-scoped records, and WhatsApp reminders for clinics.",
  subtitle:
    "Move beyond paper outpatient books with structured triage queues, strict clinician-vs-reception access boundaries, pharmacy billing, and consent-gated appointment alerts.",
  primaryCtaLabel: "Scope your clinic platform",
  deliveryWindow: "2–4 weeks",
  quickAnswer:
    "Arch Computing brings 3 years of engineering experience in Kampala and Mukono to build custom clinic operations portals in 2–4 weeks — and consent-gated WhatsApp appointment automations in 1–2 weeks via Aura AI (Beta). Every system enforces database-level role isolation between reception, clinicians, and pharmacy, supports MTN MoMo, Airtel Money, and Card billing, and transfers 100% Source Code ownership on final payment.",
  interactiveProof: {
    eyebrow: "INTERACTIVE CLINIC OPS PREVIEW",
    title: "Test role-scoped triage queues and consent-gated WhatsApp reminders.",
    subtitle:
      "Toggle between Reception, Clinician, and Pharmacy permissions, advance a patient visit stage, or launch the full Clinic Patient Ops demo.",
    widget: <HealthcareSolutionWidget />,
  },
  whoItIsFor: [
    "Outpatient clinics, dental practices, and specialist centres replacing paper patient folders.",
    "Medical directors needing strict separation between front-desk intake, clinical notes, and dispensary stock.",
    "Clinics losing follow-up visits due to missed appointments or manual phone-call reminders.",
    "Diagnostic labs and pharmacies tracking test turnaround, batch expiry, and Mobile Money receipts.",
  ],
  problemsSolved: [
    {
      before:
        "Physical patient files mislaid between reception, triage, consultation rooms, and the lab.",
      after:
        "Live stage-based patient queue moving smoothly from check-in to triage, consultation, and pharmacy.",
    },
    {
      before:
        "Shared spreadsheets or logins where front-desk staff accidentally see confidential consultation notes.",
      after:
        "PostgreSQL Row-Level Security isolating clinical records to authorized clinicians while keeping billing and scheduling accessible.",
    },
    {
      before:
        "Staff manually calling patients one by one to confirm antenatal, dental, or lab follow-up slots.",
      after:
        "Consent-gated WhatsApp appointment reminders that confirm visits without exposing sensitive diagnoses.",
    },
    {
      before:
        "Disjointed cash, Mobile Money, and insurance billing tracked separately from pharmacy dispensing.",
      after:
        "Unified visit billing with MTN MoMo, Airtel Money, and Card support tied directly to dispensed items.",
    },
  ],
  deliverables: [
    {
      title: "Patient Check-In & Triage Queue",
      desc: "Structured registration, vitals capture, priority flags, and real-time room routing.",
    },
    {
      title: "Role-Isolated Clinical & Lab Views",
      desc: "Database-enforced RBAC separating Reception, Nursing, Clinician, Lab, and Pharmacy permissions.",
    },
    {
      title: "WhatsApp Appointment Reminders",
      desc: "Automated, privacy-safe scheduling confirmations and follow-up nudges with staff escalation.",
    },
    {
      title: "Dispensary & Consumables Ledger",
      desc: "Batch-aware stock deduction on prescription fulfillment with low-stock and expiry alerts.",
    },
    {
      title: "MoMo, Airtel & Card Billing Desk",
      desc: "Consultation, lab, and pharmacy invoices settled cleanly across Mobile Money, Card, or cash.",
    },
    {
      title: "Audit Logs & 100% Source Handover",
      desc: "Immutable access trails for sensitive records plus complete Source Code and Design Files on completion.",
    },
  ],
  techStack: [
    {
      category: "Clinical UI",
      items: ["React", "TypeScript", "Tailwind CSS", "Fast Triage Forms"],
    },
    {
      category: "Security & Isolation",
      items: ["PostgreSQL", "Supabase RLS", "Role Audit Trails", "PII Minimization"],
    },
    {
      category: "Comms & Billing",
      items: ["WhatsApp Business", "Aura AI (Beta)", "MTN MoMo", "Airtel Money"],
    },
    {
      category: "Delivery & IP",
      items: ["2–4 Week Core", "1–2 Week Reminders", "Staff Training", "100% Source Code"],
    },
  ],
  pricingNote: {
    headline: "Scoped around clinic departments, paid by milestone.",
    detail:
      "Core clinic intake, queue, and billing systems ship in 2–4 weeks; standalone WhatsApp appointment reminder flows ship in 1–2 weeks. Milestones are payable via MTN MoMo, Airtel Money, or Card.",
    factors: [
      "Departments included (Reception, Triage, Consultation, Lab, Pharmacy)",
      "Consent-gated WhatsApp reminder and follow-up rules",
      "Dispensary batch tracking and billing reconciliation scope",
      "100% Source Code & Design Files included on full payment",
    ],
  },
  faqs: [
    {
      q: "How do you protect patient privacy across clinic staff roles?",
      a: "We enforce Row-Level Security (RLS) directly in PostgreSQL so receptionists only see queue and billing status, while consultation and lab notes stay restricted to authorized clinical roles.",
    },
    {
      q: "Do WhatsApp appointment reminders reveal medical details?",
      a: "No. Automated reminders are designed strictly around date, time, clinic location, and confirmation options — keeping clinical context off messaging channels.",
    },
    {
      q: "Can we start with appointment scheduling and add full patient records later?",
      a: "Yes. Many clinics launch a 1–2 week intake and WhatsApp reminder sprint first, then expand into full triage, lab, and pharmacy modules in 2–4 week phases.",
    },
    {
      q: "Can patients pay consultation or pharmacy bills with Mobile Money?",
      a: "Yes. We integrate MTN MoMo, Airtel Money, and Card billing alongside cash tracking so every visit closes cleanly at the billing desk.",
    },
    {
      q: "Who owns the clinic software and patient database?",
      a: "Your clinic retains full ownership of the patient database plus 100% of the Source Code and Design Files upon completing final payment.",
    },
  ],
};

export function HealthcareSolutionPage() {
  return <ServicePageTemplate config={HEALTHCARE_CONFIG} />;
}

/* -------------------------------------------------------------------------- */
/* 4. NgosFieldOpsSolutionPage (/solutions/ngos-field-ops)                    */
/* -------------------------------------------------------------------------- */

const NGOS_FIELD_OPS_CONFIG: ServicePageConfig = {
  themeKey: "ngo",
  showSectionNav: true,
  deliveryPreset: "ngo",
  closingModule: "stories",
  relevantStories: [
    {
      eyebrow: "RURAL COVERAGE RESILIENCE",
      title: "Collecting clean field surveys offline and syncing idempotently back at town base.",
      body: "Enumerators log household and outreach data into encrypted browser storage during district field visits—automatically deduplicating records by client UUID once connectivity returns.",
      role: "Field Engineering",
      discipline: "Offline IndexedDB Sync",
      metricTag: "0 lost district submissions",
      href: "/services/database/legacy-data-migration",
      linkLabel: "Inspect sync & cleanup pipeline",
    },
    {
      eyebrow: "DONOR-READY AUDIT TRAILS",
      title: "Tying every MTN MoMo disbursement row straight back to signed programme milestones.",
      body: "District coordinators approve stipend and facilitation lists within scoped views while finance teams export timestamped reconciliation bundles in one click.",
      role: "Grant Accountability",
      discipline: "Audit Trails & RLS",
      metricTag: "2–4 weeks build",
      href: "/demos/academic-control-room",
      linkLabel: "Inspect offline sync demo",
    },
    {
      eyebrow: "100% INSTITUTIONAL OWNERSHIP",
      title: "Hosting donor and programme records inside accounts owned solely by your NGO.",
      body: "Full PostgreSQL schemas, migration scripts, and React source repositories transfer cleanly at project completion with zero per-enumerator SaaS fees.",
      role: "Open-Architecture Handover",
      discipline: "Source Code & DB Ownership",
      metricTag: "100% source handover",
      href: "/about",
      linkLabel: "Verify IP handover checklist",
    },
  ],
  showWhatHappensNext: false,
  midPageCta: {
    headline: "Field officers losing survey rows in zero-signal rural districts?",
    subtext:
      "Equip your M&E and programme teams with IndexedDB offline capture, idempotent sync, and grant-tagged donor audit exports.",
    buttonLabel: "Scope your field system",
    href: "/contact?service=Software%20%26%20Data%20Systems",
    secondaryLabel: "Inspect Database Architecture",
    secondaryHref: "/services/database",
  },
  ctaConfig: {
    eyebrow: "NGOS & FIELD OPERATIONS",
    title: "Ready for zero-loss field capture and donor-ready grant reporting?",
    subtitle:
      "Deploy offline-first outreach forms, district-scoped RLS permissions, and Mobile Money disbursement tracking with full source ownership.",
    primaryLabel: "Scope your field operations system",
    primaryHref: "/contact?service=Software%20%26%20Data%20Systems",
    secondaryLabel: "Explore Capabilities",
    secondaryHref: "/capabilities",
  },
  breadcrumbs: [
    { label: "Home", href: "/" },
    { label: "Solutions", href: "/use-cases" },
    { label: "NGOs & Field Operations" },
  ],
  eyebrow: "VERTICAL SOLUTION · NGOS & FIELD OPS",
  title: "Offline-first field capture and donor-ready accountability logs.",
  subtitle:
    "Equip field officers to log beneficiary visits, disbursements, and programme milestones in zero-signal areas — syncing cleanly into grant-tagged headquarters dashboards.",
  primaryCtaLabel: "Scope your field operations system",
  deliveryWindow: "2–4 weeks",
  quickAnswer:
    "Backed by 3 years of engineering experience in Kampala and Mukono, Arch Computing builds offline-first field reporting platforms and donor accountability portals in 2–4 weeks. Field teams capture structured logs in low-connectivity districts via IndexedDB, sync idempotently to PostgreSQL, and export clean grant-line reports — with milestone payments via Mobile Money or Card and 100% Source Code ownership.",
  interactiveProof: {
    eyebrow: "INTERACTIVE FIELD OPS & SYNC SIMULATOR",
    title: "Capture field records offline and watch grant-tagged sync reconciliation.",
    subtitle:
      "Toggle device connectivity, log an outreach visit, and sync queued IndexedDB records into the headquarters donor ledger.",
    widget: <NgosFieldOpsSolutionWidget />,
  },
  whoItIsFor: [
    "NGOs and CBOs running field programmes across rural districts with patchy 3G/4G coverage.",
    "Monitoring & Evaluation (M&E) teams cleaning duplicate paper forms before quarterly donor submissions.",
    "Finance and grant managers tying field activities, stipends, or Mobile Money disbursements to specific grant codes.",
    "Implementing partners needing clean multi-district dashboards without expensive enterprise M&E licenses.",
  ],
  problemsSolved: [
    {
      before:
        "Field officers writing beneficiary details on paper sheets that get damaged or delayed before data entry.",
      after:
        "Mobile-ready web capture forms backed by IndexedDB offline storage so records save reliably anywhere.",
    },
    {
      before:
        "Duplicate beneficiary entries when field staff hit Submit twice on unstable rural mobile networks.",
      after:
        "Deterministic client UUIDs and idempotent API sync ensuring every outreach log is recorded once.",
    },
    {
      before:
        "Weeks of manual spreadsheet consolidation at the end of every grant reporting quarter.",
      after:
        "Structured grant-code tagging and one-click CSV/PDF audit exports ready for donor review.",
    },
    {
      before:
        "Locked-in third-party survey subscriptions charging per seat as your volunteer or officer headcount grows.",
      after:
        "100% Source Code and Design Files owned by your organization upon full payment — scale seats freely.",
    },
  ],
  deliverables: [
    {
      title: "Offline-First Field Capture App",
      desc: "Lightweight forms working on modest Android phones and laptops with local IndexedDB persistence.",
    },
    {
      title: "Idempotent Sync & Conflict Protection",
      desc: "Automatic background reconciliation with duplicate-prevention keys and clear queue status indicators.",
    },
    {
      title: "Grant-Line & M&E Tagging",
      desc: "Every field activity, distribution, or milestone linked directly to project codes, districts, and indicators.",
    },
    {
      title: "Mobile Money Disbursement Tracking",
      desc: "Structured audit logs for field stipends or beneficiary Mobile Money transfers alongside approval workflows.",
    },
    {
      title: "Donor-Ready Reporting & Exports",
      desc: "Filterable HQ dashboards with instant printable PDF summaries and clean CSV exports for M&E teams.",
    },
    {
      title: "Team Handover & 100% Source Code",
      desc: "Field officer guides, admin training, and complete Source Code and Design Files transferred on completion.",
    },
  ],
  techStack: [
    {
      category: "Field Capture",
      items: ["React", "TypeScript", "IndexedDB Queue", "Mobile-First UI"],
    },
    {
      category: "HQ Data & Audit",
      items: ["PostgreSQL", "Supabase RLS", "Idempotency Keys", "Immutable Logs"],
    },
    {
      category: "Reporting & Payouts",
      items: ["PDF / CSV Exports", "Grant Code Filters", "MTN MoMo", "Airtel Money"],
    },
    {
      category: "Delivery & IP",
      items: ["2–4 Week Sprints", "M&E Schema Design", "Milestone Billing", "100% Source Code"],
    },
  ],
  pricingNote: {
    headline: "Scoped by programme modules and offline sync depth.",
    detail:
      "Custom field capture and HQ accountability systems ship in 2–4 weeks, with optional 1–2 week Aura AI (Beta) sprints for WhatsApp field check-in summaries or document extraction. Payable via Mobile Money or Card.",
    factors: [
      "Number of field forms, districts, and M&E approval stages",
      "Offline media/document attachments and sync rules",
      "Donor export templates and Mobile Money disbursement tracking",
      "100% Source Code & Design Files included on full payment",
    ],
  },
  faqs: [
    {
      q: "Can field officers submit forms with zero internet connection?",
      a: "Yes. Submissions are written locally to IndexedDB on the officer's phone or tablet and queued safely until network coverage returns.",
    },
    {
      q: "How do you prevent duplicate records when mobile data drops mid-sync?",
      a: "Every captured record gets a unique idempotency key on the client device, so retried uploads update or confirm the same database record without duplicating counts.",
    },
    {
      q: "Can we restrict regional staff to only their assigned district or programme?",
      a: "Yes. PostgreSQL Row-Level Security scopes field officers to their assigned region or project while giving HQ M&E leads aggregate visibility.",
    },
    {
      q: "Can we export reports formatted for donor audits?",
      a: "Yes. We build clean grant-tagged CSV and printable PDF exports matching the indicator structure your donors require.",
    },
    {
      q: "Do we own the platform after the grant build is complete?",
      a: "Yes. Upon full payment, 100% of the Source Code and Design Files are transferred to your organization with zero per-user licensing fees.",
    },
  ],
};

export function NgosFieldOpsSolutionPage() {
  return <ServicePageTemplate config={NGOS_FIELD_OPS_CONFIG} />;
}

/* -------------------------------------------------------------------------- */
/* 5. ProfessionalServicesSolutionPage (/solutions/professional-services)     */
/* -------------------------------------------------------------------------- */

const PROFESSIONAL_SERVICES_CONFIG: ServicePageConfig = {
  themeKey: "professional",
  showSectionNav: true,
  deliveryPreset: "professional",
  closingModule: "stories",
  relevantStories: [
    {
      eyebrow: "STRUCTURED CLIENT VAULTS",
      title: "Replacing fragmented WhatsApp file threads with role-gated client portals.",
      body: "Partners share engagement letters, tax filings, and deliverable sign-offs inside one branded portal organized strictly by client permission.",
      role: "Advisory & Legal Portals",
      discipline: "Client Experience",
      metricTag: "2–4 weeks build",
      href: "/services/web/client-portals",
      linkLabel: "Inspect client portal specs",
    },
    {
      eyebrow: "PARTNER-APPROVED AI TRIAGE",
      title: "Drafting consultancy intake summaries while partners control every outbound reply.",
      body: "Aura AI (Beta) categorizes incoming consultation briefs and extracts scope urgency so senior staff approve tailored responses instead of writing from scratch.",
      role: "Governed Intake Workflow",
      discipline: "Aura AI (Beta)",
      metricTag: "1–2 weeks sprint",
      href: "/demos/aura-ai-control-tower",
      linkLabel: "Open Control Tower sandbox",
    },
    {
      eyebrow: "RETENTION & MILESTONE BILLING",
      title: "Issuing Card, MTN MoMo, and Airtel Money invoices directly tied to portal milestones.",
      body: "Clients review phase deliverables, clear retainers electronically, and access verified receipts immediately inside their workspace.",
      role: "Practice Billing",
      discipline: "MoMo & Card Settlement",
      metricTag: "100% code ownership",
      href: "/services/software-development/api-payment-integrations",
      linkLabel: "See payment webhooks",
    },
  ],
  midPageCta: {
    headline: "Want partners approving Aura AI enquiry drafts before they reach clients?",
    subtext:
      "Combine structured matter intake, private document vaults, and human-gated WhatsApp qualification in a focused 2–4 week build.",
    buttonLabel: "Scope your client portal",
    href: "/contact?service=Web%20%26%20E-Commerce",
    secondaryLabel: "Try Aura AI Control Tower",
    secondaryHref: "/demos/aura-ai-control-tower",
  },
  ctaConfig: {
    eyebrow: "PROFESSIONAL SERVICES & CONSULTANCIES",
    title: "Ready to give clients a structured portal and milestone billing experience?",
    subtitle:
      "Unify matter onboarding, private document rooms, MTN MoMo / Airtel / Card retainer billing, and Aura AI (Beta) triage with full code ownership.",
    primaryLabel: "Scope your client portal",
    primaryHref: "/contact?service=Web%20%26%20E-Commerce",
    secondaryLabel: "Launch Aura AI Control Tower",
    secondaryHref: "/demos/aura-ai-control-tower",
  },
  breadcrumbs: [
    { label: "Home", href: "/" },
    { label: "Solutions", href: "/use-cases" },
    { label: "Professional Services & Consultancies" },
  ],
  eyebrow: "VERTICAL SOLUTION · PROFESSIONAL SERVICES",
  title: "Client portals, milestone billing, and human-gated AI qualification.",
  subtitle:
    "Give law firms, tax advisors, engineering consultancies, and agencies one polished home for structured client intake, secure document exchange, Mobile Money & Card billing, and Aura AI (Beta) triage.",
  primaryCtaLabel: "Scope your client portal",
  deliveryWindow: "2–4 weeks",
  quickAnswer:
    "Backed by 3 years of engineering experience in Kampala and Mukono, Arch Computing builds custom client portals and milestone billing systems in 2–4 weeks — and Aura AI (Beta) enquiry qualification workflows in 1–2 weeks. Clients submit briefs, pay retainer or milestone invoices via MTN MoMo, Airtel Money, or Card, and track deliverables cleanly while you keep 100% Source Code and Design ownership.",
  interactiveProof: {
    eyebrow: "INTERACTIVE CLIENT PORTAL & AURA AI WORKFLOW",
    title: "Walk through client intake, partner-gated AI qualification, and milestone billing.",
    subtitle:
      "Step through the three stages below or open the live Aura AI Control Tower demo to inspect governance guardrails.",
    widget: <ProfessionalServicesSolutionWidget />,
  },
  whoItIsFor: [
    "Law, audit, tax, and advisory firms replacing scattered email attachments with branded client portals.",
    "Architecture, engineering, and creative consultancies billing clients across structured delivery milestones.",
    "Service practices losing high-value leads when WhatsApp and web enquiries wait hours for initial triage.",
    "B2B teams wanting clients to pay UGX or USD retainers smoothly via MTN MoMo, Airtel Money, or Card.",
  ],
  problemsSolved: [
    {
      before:
        "Client documents, feedback, and signed briefs buried across personal WhatsApp chats and email threads.",
      after:
        "A branded client portal organizing every matter's files, status milestones, and approval history in one place.",
    },
    {
      before:
        "Partners spending valuable billable hours answering repetitive scope questions from unqualified leads.",
      after:
        "Aura AI (Beta) intake workflows that capture structured project requirements and hold draft replies for partner sign-off.",
    },
    {
      before:
        "Delayed retainer settlements because invoices rely solely on manual bank transfers with no payment tracking.",
      after:
        "Automated milestone invoices supporting MTN MoMo, Airtel Money, and Card checkout with instant receipt logs.",
    },
    {
      before:
        "Generic client portal SaaS tools that look templated and lock sensitive firm workflows behind external vendors.",
      after:
        "Bespoke UI aligned to your brand identity plus 100% Source Code and Design Files owned outright on completion.",
    },
  ],
  deliverables: [
    {
      title: "Structured Client Intake & Matter Setup",
      desc: "Guided onboarding forms collecting entity details, briefs, and required documents before kickoff.",
    },
    {
      title: "Aura AI (Beta) Lead Qualification",
      desc: "Policy-grounded enquiry triage and draft summary preparation with strict human-in-the-loop approval.",
    },
    {
      title: "Private Document & Deliverable Vault",
      desc: "Tenant-isolated file sharing with version clarity, review status tags, and role-based partner access.",
    },
    {
      title: "Milestone Billing (MoMo & Card)",
      desc: "Phased retainer and deliverable invoicing payable via MTN MoMo, Airtel Money, and Card rails.",
    },
    {
      title: "Partner & Associate Workload View",
      desc: "Clear visibility into active client engagements, pending reviews, and upcoming billing milestones.",
    },
    {
      title: "Design System & 100% Source Handover",
      desc: "Editable Figma Design Files, clean TypeScript codebase, and onboarding walkthrough on final payment.",
    },
  ],
  techStack: [
    {
      category: "Portal & Brand UI",
      items: ["React", "TypeScript", "Tailwind CSS", "Figma Design System"],
    },
    {
      category: "Security & Tenancy",
      items: ["PostgreSQL", "Supabase RLS", "Signed File URLs", "Partner RBAC"],
    },
    {
      category: "AI & Billing",
      items: ["Aura AI (Beta)", "Human Approval Gates", "MTN MoMo / Airtel", "Card Gateways"],
    },
    {
      category: "Delivery & IP",
      items: ["2–4 Week Portal", "1–2 Week AI Sprint", "Milestone Payments", "100% Source Code"],
    },
  ],
  pricingNote: {
    headline: "Scoped by portal depth and automation workflows.",
    detail:
      "Custom client portals ship in 2–4 weeks; focused Aura AI (Beta) qualification and WhatsApp triage workflows ship in 1–2 weeks. Milestones are payable via Mobile Money (MTN MoMo & Airtel Money) or Card.",
    factors: [
      "Client portal modules (intake, document vault, approvals, billing)",
      "Aura AI (Beta) qualification rules and human-approval checkpoints",
      "MTN MoMo, Airtel Money, Card, or accounting export integrations",
      "100% Source Code & Design Files included on full payment",
    ],
  },
  faqs: [
    {
      q: "How do you keep one client's confidential files invisible to other clients?",
      a: "Each client organization is isolated via PostgreSQL Row-Level Security (RLS) and scoped storage policies, ensuring clients only ever access their own engagements.",
    },
    {
      q: "Will Aura AI (Beta) send quotes or legal/advisory replies automatically?",
      a: "Never without your say-so. We configure Aura AI (Beta) with human-in-the-loop approval gates so partners review and approve any outgoing scope or client response.",
    },
    {
      q: "Can clients pay retainers via both Mobile Money and Card?",
      a: "Yes. Your portal can present MTN MoMo, Airtel Money, and Card payment options per milestone invoice, recording verified transaction references automatically.",
    },
    {
      q: "Can we start with an Aura AI intake sprint before building the full portal?",
      a: "Yes. Many consultancies launch a 1–2 week WhatsApp and web qualification pilot first, then add the full client portal and billing workspace in 2–4 weeks.",
    },
    {
      q: "Do we keep full ownership of the portal design and code?",
      a: "Yes. Upon full payment, 100% of the Source Code and editable Design Files belong to your firm.",
    },
  ],
};

export function ProfessionalServicesSolutionPage() {
  return <ServicePageTemplate config={PROFESSIONAL_SERVICES_CONFIG} />;
}
