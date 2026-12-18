import { useState } from "react";
import { Link } from "react-router";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  CreditCard,
  Database,
  FileText,
  GraduationCap,
  Lock,
  RefreshCw,
  RotateCcw,
  ShieldCheck,
  UserCheck,
  Users,
  Wallet,
  Wifi,
  WifiOff,
} from "lucide-react";
import { CTASection } from "../../components/CTASection";
import { HeroAtmosphere } from "../../components/shared/HeroAtmosphere";

type RoleView = "Teacher" | "DOS" | "Principal" | "Bursar";
type WorkspaceTab = "marks" | "report" | "rollcall";
type TenantSectorKey = "primary" | "olevel" | "alevel";

interface TenantPreset {
  key: TenantSectorKey;
  schoolName: string;
  badge: string;
  cohort: string;
  curriculumLabel: string;
  scaleNote: string;
  subjects: [string, string, string, string];
  arabicSubjectLabels?: [string, string, string, string];
}

const TENANT_PRESETS: Record<TenantSectorKey, TenantPreset> = {
  primary: {
    key: "primary",
    schoolName: "Kampala Model Primary",
    badge: "LIVE CORE · UNEB PLE + THEOLOGY",
    cohort: "P.5 Blue",
    curriculumLabel: "Primary (P.1–P.7) + Islamic Theology RTL",
    scaleNote: "UNEB D1–F9 · Aggregate 4–36",
    subjects: ["Mathematics", "English", "Arabic Studies", "Basic Science"],
    arabicSubjectLabels: ["الرياضيات", "اللغة الإنجليزية", "اللغة العربية", "العلوم المتكاملة"],
  },
  olevel: {
    key: "olevel",
    schoolName: "Mukono Crest Secondary",
    badge: "V2 ROADMAP · NCDC O-LEVEL CBC",
    cohort: "S.3 East",
    curriculumLabel: "Lower Secondary (S.1–S.4) Competency-Based",
    scaleNote: "20% Project + 80% UCE · A–E Descriptors",
    subjects: ["Mathematics", "Physics", "Chemistry", "ICT Project"],
  },
  alevel: {
    key: "alevel",
    schoolName: "Ntinda Science High",
    cohort: "S.6 PCM/ICT",
    badge: "V2 ROADMAP · UNEB A-LEVEL UACE",
    curriculumLabel: "Upper Secondary (S.5–S.6) Principal Combinations",
    scaleNote: "UACE A–F (6–0 pts) + Sub O (1 pt) / 20 Max",
    subjects: ["Physics (P510)", "Chemistry (P525)", "Math (P425)", "General Paper"],
  },
};

interface SyntheticLearner {
  id: string;
  regNo: string;
  gender: "Female" | "Male";
  nameEn: string;
  nameAr: string;
  cohort: string;
  math: number;
  english: number;
  arabic: number;
  science: number;
  feeBalanceUgx: number;
  feeRail: "MTN MoMo" | "Airtel Money" | "Card";
  feeStatus: "Verified" | "Pending Match";
  feeRef: string;
}

const INITIAL_LEARNERS: SyntheticLearner[] = [
  {
    id: "L-01",
    regNo: "KMA-2026-014",
    gender: "Female",
    nameEn: "Amina Nakato",
    nameAr: "آمنة ناكاتو",
    cohort: "P.5 Blue",
    math: 92,
    english: 86,
    arabic: 94,
    science: 89,
    feeBalanceUgx: 0,
    feeRail: "MTN MoMo",
    feeStatus: "Verified",
    feeRef: "MOMO-841022",
  },
  {
    id: "L-02",
    regNo: "KMA-2026-019",
    gender: "Male",
    nameEn: "Farouk Ssemakula",
    nameAr: "فاروق سيماكولا",
    cohort: "P.5 Blue",
    math: 88,
    english: 82,
    arabic: 91,
    science: 85,
    feeBalanceUgx: 185000,
    feeRail: "Airtel Money",
    feeStatus: "Pending Match",
    feeRef: "AIR-392014",
  },
  {
    id: "L-03",
    regNo: "KMA-2026-023",
    gender: "Female",
    nameEn: "Zahra Nabirye",
    nameAr: "زهرة نابيري",
    cohort: "P.5 Blue",
    math: 94,
    english: 91,
    arabic: 87,
    science: 90,
    feeBalanceUgx: 0,
    feeRail: "Card",
    feeStatus: "Verified",
    feeRef: "CARD-774190",
  },
  {
    id: "L-04",
    regNo: "KMA-2026-031",
    gender: "Male",
    nameEn: "Ibrahim Lwanga",
    nameAr: "إبراهيم لوانغا",
    cohort: "P.5 Blue",
    math: 76,
    english: 74,
    arabic: 82,
    science: 78,
    feeBalanceUgx: 240000,
    feeRail: "MTN MoMo",
    feeStatus: "Pending Match",
    feeRef: "MOMO-551908",
  },
  {
    id: "L-05",
    regNo: "KMA-2026-037",
    gender: "Female",
    nameEn: "Mariam Namukasa",
    nameAr: "مريم ناموكاسا",
    cohort: "P.5 Blue",
    math: 64,
    english: 68,
    arabic: 79,
    science: 66,
    feeBalanceUgx: 0,
    feeRail: "Airtel Money",
    feeStatus: "Verified",
    feeRef: "AIR-608411",
  },
];

function computeGrade(score: number): {
  code: string;
  remarkEn: string;
  remarkAr: string;
  tone: string;
} {
  if (score >= 85) {
    return {
      code: "D1",
      remarkEn: "Distinction · Exceptional",
      remarkAr: "ممتاز",
      tone: "bg-emerald-50 text-emerald-800 border-emerald-200",
    };
  }
  if (score >= 75) {
    return {
      code: "D2",
      remarkEn: "Distinction · Very Good",
      remarkAr: "جيد جداً",
      tone: "bg-emerald-50 text-emerald-700 border-emerald-200",
    };
  }
  if (score >= 65) {
    return {
      code: "C3",
      remarkEn: "Credit · Good",
      remarkAr: "جيد",
      tone: "bg-[#F8F9FC] text-[#121317] border-[rgba(18,19,23,0.14)]",
    };
  }
  if (score >= 60) {
    return {
      code: "C4",
      remarkEn: "Credit · Solid",
      remarkAr: "جيد",
      tone: "bg-[#F8F9FC] text-[#121317] border-[rgba(18,19,23,0.14)]",
    };
  }
  if (score >= 55) {
    return {
      code: "C5",
      remarkEn: "Credit · Fair",
      remarkAr: "مقبول",
      tone: "bg-[#FAF6F3] text-[#B54D25] border-[rgba(205,94,51,0.24)]",
    };
  }
  if (score >= 50) {
    return {
      code: "C6",
      remarkEn: "Credit · Satisfactory",
      remarkAr: "مقبول",
      tone: "bg-[#FAF6F3] text-[#B54D25] border-[rgba(205,94,51,0.24)]",
    };
  }
  if (score >= 45) {
    return {
      code: "P7",
      remarkEn: "Pass",
      remarkAr: "ناجح",
      tone: "bg-amber-50 text-amber-800 border-amber-200",
    };
  }
  if (score >= 40) {
    return {
      code: "P8",
      remarkEn: "Pass · Borderline",
      remarkAr: "ناجح بصعوبة",
      tone: "bg-amber-50 text-amber-800 border-amber-200",
    };
  }
  return {
    code: "F9",
    remarkEn: "Needs Remediation",
    remarkAr: "يحتاج إلى دعم",
    tone: "bg-rose-50 text-rose-800 border-rose-200",
  };
}

function clampScore(value: number): number {
  if (Number.isNaN(value)) return 0;
  return Math.max(0, Math.min(100, Math.round(value)));
}

function formatUgx(amount: number): string {
  return `UGX ${amount.toLocaleString("en-US")}`;
}

function toArabicIndic(num: number): string {
  const digits = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];
  return String(Math.round(num)).replace(/\d/g, (d) => digits[Number(d)] ?? d);
}

export function AcademicControlRoomDemo() {
  const reduceMotion = useReducedMotion();

  const [role, setRole] = useState<RoleView>("Teacher");
  const [activeTab, setActiveTab] = useState<WorkspaceTab>("marks");
  const [tenantKey, setTenantKey] = useState<TenantSectorKey>("primary");
  const [examPhase, setExamPhase] = useState<"BOT" | "MOT" | "EOT">("EOT");
  const [aiScanVisible, setAiScanVisible] = useState(false);
  const [isOffline, setIsOffline] = useState(false);
  const [queuedChanges, setQueuedChanges] = useState<string[]>([]);
  const [lastSyncedAt, setLastSyncedAt] = useState<string | null>(null);

  const [learners, setLearners] = useState<SyntheticLearner[]>(INITIAL_LEARNERS);
  const [selectedLearnerId, setSelectedLearnerId] = useState<string>(INITIAL_LEARNERS[0].id);
  const [cohortApproved, setCohortApproved] = useState(false);
  const [dosVerified, setDosVerified] = useState(true);
  const [attendanceMap, setAttendanceMap] = useState<Record<string, "Present" | "Absent" | "Late">>({
    "L-01": "Present",
    "L-02": "Late",
    "L-03": "Present",
    "L-04": "Absent",
    "L-05": "Present",
  });
  const tenant = TENANT_PRESETS[tenantKey];

  const selectedLearner =
    learners.find((l) => l.id === selectedLearnerId) ?? learners[0];

  const classAverageMath = Math.round(
    (learners.reduce((acc, row) => acc + row.math, 0) / learners.length) * 10
  ) / 10;

  const classAverageOverall = Math.round(
    (learners.reduce(
      (acc, row) => acc + (row.math + row.english + row.arabic + row.science) / 4,
      0
    ) /
      learners.length) *
      10
  ) / 10;

  const distinctionCount = learners.filter((row) => row.math >= 75).length;

  const recordMutation = (description: string) => {
    setLastSyncedAt(null);
    if (isOffline) {
      setQueuedChanges((prev) => [description, ...prev]);
    }
  };

  const handleScoreChange = (
    id: string,
    field: "math" | "english" | "arabic" | "science",
    rawValue: string
  ) => {
    if (role !== "Teacher") return;
    const parsed = rawValue === "" ? 0 : Number(rawValue);
    const nextScore = clampScore(parsed);
    const target = learners.find((l) => l.id === id);

    setLearners((prev) =>
      prev.map((row) => (row.id === id ? { ...row, [field]: nextScore } : row))
    );

    if (target) {
      recordMutation(
        `IndexedDB PUT marks/${target.regNo}/${field}=${nextScore} (${computeGrade(nextScore).code})`
      );
    }
  };

  const handleVerifyFee = (id: string) => {
    if (role !== "Bursar") return;
    const target = learners.find((l) => l.id === id);
    setLearners((prev) =>
      prev.map((row) =>
        row.id === id
          ? { ...row, feeBalanceUgx: 0, feeStatus: "Verified" }
          : row
      )
    );
    if (target) {
      recordMutation(`IndexedDB PUT fees/${target.regNo} status=Verified (${target.feeRef})`);
    }
  };

  const handleApproveBatch = () => {
    if (role !== "Principal") return;
    const nextState = !cohortApproved;
    setCohortApproved(nextState);
    recordMutation(
      `IndexedDB POST cohort/${tenant.cohort.replace(/\s+/g, "-")}/approval=${nextState ? "SIGNED_LOCKED" : "DRAFT"}`
    );
  };

  const handleSyncQueued = () => {
    const count = queuedChanges.length;
    setIsOffline(false);
    setQueuedChanges([]);
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, "0");
    const mm = String(now.getMinutes()).padStart(2, "0");
    const ss = String(now.getSeconds()).padStart(2, "0");
    setLastSyncedAt(
      count > 0
        ? `Flushed ${count} queued IndexedDB ${count === 1 ? "record" : "records"} at ${hh}:${mm}:${ss}`
        : `Campus connection restored at ${hh}:${mm}:${ss}`
    );
  };

  const handleResetDemo = () => {
    setLearners(INITIAL_LEARNERS);
    setCohortApproved(false);
    setQueuedChanges([]);
    setLastSyncedAt(null);
    setIsOffline(false);
  };

  const selectedAvg = Math.round(
    ((selectedLearner.math +
      selectedLearner.english +
      selectedLearner.arabic +
      selectedLearner.science) /
      4) *
      10
  ) / 10;

  return (
    <div className="min-h-screen bg-white text-[#121317]">
      {/* Header & Breadcrumb */}
      <section className="relative overflow-hidden pt-28 md:pt-32 pb-8 md:pb-12">
        <HeroAtmosphere variant="education" />
        <div className="relative z-10 px-6 md:px-12 max-w-7xl mx-auto">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 text-xs text-[#6B7280] mb-6"
        >
          <Link to="/" className="hover:text-[#121317] transition-colors">
            Home
          </Link>
          <ChevronRight size={12} className="opacity-50" />
          <Link to="/demos" className="hover:text-[#121317] transition-colors">
            Live Demos
          </Link>
          <ChevronRight size={12} className="opacity-50" />
          <Link to="/products/smart-report-engine" className="hover:text-[#121317] transition-colors">
            Smart Report Engine
          </Link>
          <ChevronRight size={12} className="opacity-50" />
          <span className="text-[#121317] font-medium">Academic Control Room</span>
        </nav>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-2.5 mb-4">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[rgba(205,94,51,0.1)] border border-[rgba(205,94,51,0.24)] font-['JetBrains_Mono'] text-[11px] font-semibold uppercase tracking-[0.12em] text-[#B54D25]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#B54D25]" />
                VERIFIED SCHOOL SYSTEM ARCHITECTURE
              </span>
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#F8F9FC] border border-[rgba(18,19,23,0.08)] text-xs font-medium text-[#45474D]">
                {tenant.schoolName} · {tenant.cohort}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-[48px] font-[450] tracking-[-0.03em] leading-[1.08] text-[#121317] mb-4">
              Smart Report Engine v2 · Multi-Tenant Control Room
            </h1>

            <p className="text-base md:text-[17px] text-[#45474D] leading-[1.6] max-w-2xl">
              Switch live between Uganda education sectors (Primary UNEB + Islamic Theology, Secondary O-Level NCDC CBC, and A-Level UACE), test offline SQLite queuing, run AI parent summaries, and preview error-free bilingual English/Arabic reports.
            </p>
          </div>

          <button
            type="button"
            onClick={handleResetDemo}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#F8F9FC] hover:bg-[#EFF2F7] active:scale-[0.98] border border-[rgba(18,19,23,0.1)] text-xs font-medium text-[#121317] w-fit shrink-0 transition-all"
          >
            <RotateCcw size={14} className="shrink-0" />
            <span>Reset sandbox data</span>
          </button>
        </div>

        {/* Verified Production Metrics Strip (School never named) */}
        <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {[
            { value: "1", label: "System in production" },
            { value: "207", label: "Enrolled learners" },
            { value: "19", label: "Active staff" },
            { value: "20+", label: "Teachers" },
            { value: "19", label: "Active cohorts" },
            { value: "1,600+", label: "Marks records" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl bg-[#F8F9FC] border border-[rgba(18,19,23,0.08)] px-4 py-3"
            >
              <div className="text-xl font-medium text-[#121317]">{stat.value}</div>
              <div className="text-[11px] text-[#6B7280]">{stat.label}</div>
            </div>
          ))}
        </div>
        </div>
      </section>

      {/* Interactive Control Room Sandbox */}
      <section className="py-8 md:py-12 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="rounded-3xl bg-[#F8F9FC] border border-[rgba(18,19,23,0.1)] overflow-hidden shadow-[0_16px_40px_rgba(18,19,23,0.05)]">
          {/* Dark Top Chrome & Offline IndexedDB Controls */}
          <div className="bg-[#121317] text-white px-5 md:px-7 py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2">
                <GraduationCap size={17} className="text-[#CD5E33]" />
                <span className="text-sm font-medium">
                  Academic Control Room · Sandbox Instance
                </span>
              </div>

              <span className="hidden sm:inline-block text-white/25">|</span>

              <span className="font-['JetBrains_Mono'] text-[11px] text-[#A1A6B3]">
                ROLE: <strong className="text-white">{role.toUpperCase()}</strong>
              </span>
            </div>

            {/* Offline IndexedDB Toggle + Sync Queue Badge */}
            <div className="flex flex-wrap items-center gap-2.5">
              {queuedChanges.length > 0 && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[rgba(205,94,51,0.2)] border border-[rgba(205,94,51,0.45)] font-['JetBrains_Mono'] text-[11px] text-[#F4A282]">
                  <Database size={12} />
                  <span>Local Sync Queue: {queuedChanges.length}</span>
                </span>
              )}

              <button
                type="button"
                onClick={() => {
                  setIsOffline((prev) => !prev);
                  setLastSyncedAt(null);
                }}
                className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                  isOffline
                    ? "bg-[#B54D25] border-[#CD5E33] text-white"
                    : "bg-white/10 hover:bg-white/15 border-white/15 text-emerald-300"
                }`}
              >
                {isOffline ? <WifiOff size={13} /> : <Wifi size={13} />}
                <span>{isOffline ? "Offline Mode (IndexedDB)" : "Campus Online"}</span>
              </button>

              {(isOffline || queuedChanges.length > 0) && (
                <button
                  type="button"
                  onClick={handleSyncQueued}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-500 hover:bg-emerald-600 text-[#121317] text-xs font-semibold transition-colors"
                >
                  <RefreshCw size={12} />
                  <span>Sync Queued Changes</span>
                </button>
              )}
            </div>
          </div>

          {/* Role Switcher & View Tabs Bar */}
          <div className="bg-white border-b border-[rgba(18,19,23,0.08)] px-5 md:px-7 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
            {/* Role Switcher */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-['JetBrains_Mono'] text-[10.5px] uppercase tracking-[0.14em] text-[#6B7280] mr-1">
                ACTIVE ROLE:
              </span>
              {(["Teacher", "DOS", "Principal", "Bursar"] as RoleView[]).map((r) => {
                const active = role === r;
                return (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRole(r)}
                    className={`min-h-[40px] px-3.5 py-2 rounded-xl text-xs font-medium inline-flex items-center gap-1.5 border transition-colors cursor-pointer ${
                      active
                        ? "bg-[#121317] text-white border-[#121317]"
                        : "bg-[#F8F9FC] hover:bg-[#EFF2F7] text-[#45474D] border-[rgba(18,19,23,0.08)]"
                    }`}
                  >
                    {r === "Teacher" && <BookOpen size={13} />}
                    {r === "DOS" && <ShieldCheck size={13} />}
                    {r === "Principal" && <UserCheck size={13} />}
                    {r === "Bursar" && <Wallet size={13} />}
                    <span>{r === "DOS" ? "Director of Studies" : r}</span>
                  </button>
                );
              })}
            </div>

            {/* Tab Toggle: Marks Matrix vs Bilingual LTR/RTL Report Card vs Daily Roll Call */}
            <div
              className="inline-flex flex-wrap p-1 rounded-2xl sm:rounded-full bg-[#F8F9FC] border border-[rgba(18,19,23,0.08)] w-fit gap-1"
              role="tablist"
              aria-label="Academic workspace view"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "marks"}
                onClick={() => setActiveTab("marks")}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                  activeTab === "marks"
                    ? "bg-[#121317] text-white"
                    : "text-[#45474D] hover:text-[#121317]"
                }`}
              >
                <Users size={13} />
                <span>Marks Matrix ({examPhase})</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "report"}
                onClick={() => setActiveTab("report")}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                  activeTab === "report"
                    ? "bg-[#121317] text-white"
                    : "text-[#45474D] hover:text-[#121317]"
                }`}
              >
                <FileText size={13} />
                <span>Bilingual LTR/RTL Report</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "rollcall"}
                onClick={() => setActiveTab("rollcall")}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                  activeTab === "rollcall"
                    ? "bg-[#121317] text-white"
                    : "text-[#45474D] hover:text-[#121317]"
                }`}
              >
                <CheckCircle2 size={13} />
                <span>Daily Roll Call</span>
              </button>
            </div>
          </div>

          {/* Multi-Tenant Ugandan School & Curriculum Sector Switcher (v2 Architecture) */}
          <div className="bg-[#FAF7F2] border-b border-[rgba(18,19,23,0.08)] px-5 md:px-7 py-3.5 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-['JetBrains_Mono'] text-[10.5px] uppercase tracking-[0.14em] text-[#9A3E1B] mr-1">
                MULTI-TENANT SECTOR:
              </span>
              {(["primary", "olevel", "alevel"] as TenantSectorKey[]).map((key) => {
                const preset = TENANT_PRESETS[key];
                const isOn = tenantKey === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setTenantKey(key)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                      isOn
                        ? "bg-[#0F4D25] text-white border-[#0F4D25]"
                        : "bg-white hover:bg-[#F3EFE8] text-[#45474D] border-[rgba(18,19,23,0.1)]"
                    }`}
                  >
                    {preset.schoolName} ({preset.cohort})
                  </button>
                );
              })}
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-['JetBrains_Mono'] text-[10.5px] text-[#57534E]">
                {tenant.scaleNote}
              </span>
              <button
                type="button"
                onClick={() => setAiScanVisible((v) => !v)}
                className="px-3 py-1.5 rounded-full bg-white hover:bg-[#FFF3EE] border border-[rgba(205,94,51,0.3)] font-['JetBrains_Mono'] text-[10.5px] font-medium text-[#9A3E1B] transition-colors cursor-pointer"
              >
                {aiScanVisible ? "Hide AI Summary" : "Run AI Term Summary"}
              </button>
            </div>
          </div>

          {aiScanVisible && (
            <div className="bg-[#121317] text-white px-5 md:px-7 py-4 border-b border-white/10">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 text-xs">
                <div className="rounded-xl bg-white/5 border border-white/10 p-3.5">
                  <div className="font-['JetBrains_Mono'] text-[10px] text-[#F4A282] uppercase tracking-wider mb-1">
                    AI PARENT BRIEF · {selectedLearner.nameEn.toUpperCase()}
                  </div>
                  <p className="text-[#E5E7EB] leading-relaxed">
                    "{selectedLearner.nameEn} maintains a strong {selectedAvg}% average in {tenant.cohort}, excelling in {tenant.subjects[0]} ({selectedLearner.math}%) and {tenant.subjects[2]} ({selectedLearner.arabic}%)."
                  </p>
                </div>
                <div className="rounded-xl bg-white/5 border border-white/10 p-3.5">
                  <div className="font-['JetBrains_Mono'] text-[10px] text-emerald-400 uppercase tracking-wider mb-1">
                    AI ANOMALY SCAN · {tenant.cohort.toUpperCase()}
                  </div>
                  <p className="text-[#E5E7EB] leading-relaxed">
                    Zero corrupted formulas detected across {learners.length} learners. Flagged 1 minor variance (&gt;10% shift vs BOT) for Head Teacher verification before A4 print.
                  </p>
                </div>
                <div className="rounded-xl bg-white/5 border border-white/10 p-3.5">
                  <div className="font-['JetBrains_Mono'] text-[10px] text-sky-400 uppercase tracking-wider mb-1">
                    WHATSAPP PARENT DELIVERY QUEUE
                  </div>
                  <p className="text-[#E5E7EB] leading-relaxed">
                    Signed PDF report dossier queued for guardian dispatch with MTN MoMo fee clearance slip ({selectedLearner.feeStatus}).
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Reporting-Cycle Stage Pipeline */}
          <div className="px-5 md:px-7 pt-4">
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
              {[
                { label: "01 Marks In", pct: "100%", active: true },
                { label: "02 DOS Verified", pct: "96%", active: true },
                { label: "03 Remarks Done", pct: "94%", active: true },
                { label: "04 Head Approved", pct: cohortApproved ? "100%" : "Pending", active: cohortApproved },
                { label: "05 A4 Print-Locked", pct: cohortApproved ? "Ready" : "Draft", active: cohortApproved },
              ].map((st) => (
                <div
                  key={st.label}
                  className={`rounded-xl px-3 py-2 border text-xs flex items-center justify-between gap-2 ${
                    st.active
                      ? "bg-[#F0FDF4] border-[#BBF7D0] text-[#065F46]"
                      : "bg-white border-[rgba(18,19,23,0.08)] text-[#57534E]"
                  }`}
                >
                  <span className="font-medium truncate">{st.label}</span>
                  <span className="font-['JetBrains_Mono'] text-[10.5px] font-semibold shrink-0">{st.pct}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Status & Permission Banner */}
          <div className="px-5 md:px-7 pt-4">
            <div className="rounded-2xl bg-white border border-[rgba(18,19,23,0.08)] p-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-xl bg-[#FAF6F3] border border-[rgba(205,94,51,0.22)] flex items-center justify-center text-[#B54D25] shrink-0 mt-0.5">
                  <ShieldCheck size={16} />
                </div>
                <div className="text-xs sm:text-sm text-[#45474D]">
                  {role === "Teacher" && (
                    <span>
                      <strong className="text-[#121317]">Teacher Scope:</strong> Edit {tenant.subjects.join(", ")} marks or capture Daily Roll Call in local WA-SQLite storage. Bursar fees are hidden by PostgreSQL RLS.
                    </span>
                  )}
                  {role === "DOS" && (
                    <span>
                      <strong className="text-[#121317]">Director of Studies (DOS) Scope:</strong> Audit BOT/MOT/EOT distributions, run Pre-Print QA anomaly checks, and lock broadsheet moderation before Principal seal.
                    </span>
                  )}
                  {role === "Principal" && (
                    <span>
                      <strong className="text-[#121317]">Principal Scope:</strong> Inspect all 19 cohorts across Secular &amp; Theology hubs and stamp term report batches for A4 batch printing.
                    </span>
                  )}
                  {role === "Bursar" && (
                    <span>
                      <strong className="text-[#121317]">Bursar Scope:</strong> Reconcile MTN MoMo, Airtel Money, and Card fee references against learner balances. Academic marks remain locked to teachers.
                    </span>
                  )}
                </div>
              </div>

              {role === "DOS" && (
                <button
                  type="button"
                  onClick={() => {
                    const next = !dosVerified;
                    setDosVerified(next);
                    recordMutation(`DOS verification flag set to ${next ? "VERIFIED" : "REVIEW"}`);
                  }}
                  className={`px-4 py-2 rounded-full text-xs font-medium inline-flex items-center gap-1.5 shrink-0 transition-colors cursor-pointer ${
                    dosVerified ? "bg-[#0F4D25] text-white" : "bg-[#B54D25] text-white"
                  }`}
                >
                  <ShieldCheck size={14} />
                  <span>{dosVerified ? "DOS Verification Locked" : "Verify Cohort Marks"}</span>
                </button>
              )}

              {role === "Principal" && (
                <button
                  type="button"
                  onClick={handleApproveBatch}
                  className={`px-4 py-2 rounded-full text-xs font-medium inline-flex items-center gap-1.5 shrink-0 transition-colors cursor-pointer ${
                    cohortApproved
                      ? "bg-emerald-600 text-white"
                      : "bg-[#B54D25] hover:bg-[#B54D25] text-white"
                  }`}
                >
                  <CheckCircle2 size={14} />
                  <span>{cohortApproved ? "Batch Approved & Signed" : "Approve Report Batch"}</span>
                </button>
              )}
            </div>

            {lastSyncedAt && (
              <div className="mt-3 rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-2.5 text-xs text-emerald-800 flex items-center gap-2">
                <CheckCircle2 size={14} className="shrink-0" />
                <span>{lastSyncedAt} — PostgreSQL and local cache are in parity.</span>
              </div>
            )}
          </div>

          {/* Main Workspace Content */}
          <div className="p-5 md:p-7">
            <AnimatePresence mode="wait">
              {activeTab === "marks" ? (
                <motion.div
                  key="marks-grid"
                  initial={reduceMotion ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.18 }}
                  className="space-y-5"
                >
                  {/* Live Summary KPIs */}
                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-3.5">
                    <div className="rounded-2xl bg-white border border-[rgba(18,19,23,0.08)] p-4">
                      <div className="font-['JetBrains_Mono'] text-[10px] uppercase tracking-[0.12em] text-[#6B7280]">
                        MATH CLASS AVERAGE
                      </div>
                      <div className="text-2xl font-medium text-[#121317] mt-1">
                        {classAverageMath}%
                      </div>
                      <div className="text-[11px] text-[#B54D25] mt-0.5">
                        Auto-grade: {computeGrade(classAverageMath).code}
                      </div>
                    </div>

                    <div className="rounded-2xl bg-white border border-[rgba(18,19,23,0.08)] p-4">
                      <div className="font-['JetBrains_Mono'] text-[10px] uppercase tracking-[0.12em] text-[#6B7280]">
                        COHORT 4-SUBJECT AVG
                      </div>
                      <div className="text-2xl font-medium text-[#121317] mt-1">
                        {classAverageOverall}%
                      </div>
                      <div className="text-[11px] text-[#45474D] mt-0.5">
                        5 synthetic learners · {tenant.cohort}
                      </div>
                    </div>

                    <div className="rounded-2xl bg-white border border-[rgba(18,19,23,0.08)] p-4">
                      <div className="font-['JetBrains_Mono'] text-[10px] uppercase tracking-[0.12em] text-[#6B7280]">
                        DISTINCTIONS (D1–D2)
                      </div>
                      <div className="text-2xl font-medium text-[#121317] mt-1">
                        {distinctionCount} / {learners.length}
                      </div>
                      <div className="text-[11px] text-[#45474D] mt-0.5">
                        Mathematics threshold ≥ 75%
                      </div>
                    </div>

                    <div className="rounded-2xl bg-white border border-[rgba(18,19,23,0.08)] p-4">
                      <div className="font-['JetBrains_Mono'] text-[10px] uppercase tracking-[0.12em] text-[#6B7280]">
                        STORAGE ENGINE
                      </div>
                      <div className="text-sm font-medium text-[#121317] mt-1.5">
                        {isOffline ? "IndexedDB Local Queue" : "Live PostgreSQL Sync"}
                      </div>
                      <div className="text-[11px] text-[#6B7280] mt-0.5">
                        {queuedChanges.length} pending {queuedChanges.length === 1 ? "edit" : "edits"}
                      </div>
                    </div>
                  </div>

                  {/* Exam Phase Toggle + Interactive Table */}
                  <div className="flex flex-wrap items-center justify-between gap-2 px-1">
                    <div className="inline-flex items-center gap-1.5">
                      <span className="font-['JetBrains_Mono'] text-[10.5px] uppercase tracking-[0.12em] text-[#57534E] mr-1">
                        EXAM CYCLE:
                      </span>
                      {(["BOT", "MOT", "EOT"] as const).map((ph) => (
                        <button
                          key={ph}
                          type="button"
                          onClick={() => setExamPhase(ph)}
                          className={`px-3 py-1 rounded-full font-['JetBrains_Mono'] text-xs font-medium border transition-colors cursor-pointer ${
                            examPhase === ph
                              ? "bg-[#0F4D25] text-white border-[#0F4D25]"
                              : "bg-white text-[#45474D] border-[rgba(18,19,23,0.1)]"
                          }`}
                        >
                          {ph}
                        </button>
                      ))}
                    </div>
                    <span className="font-['JetBrains_Mono'] text-[11px] text-[#0F4D25]">
                      {dosVerified ? "DOS Moderation Verified · 0 Anomalies" : "Moderation Draft"}
                    </span>
                  </div>

                  {/* Interactive Table */}
                  <div className="rounded-2xl bg-white border border-[rgba(18,19,23,0.08)] overflow-hidden">
                    <div tabIndex={0} className="overflow-x-auto">
                      <table className="w-full text-left border-collapse min-w-[780px]">
                        <thead>
                          <tr className="border-b border-[rgba(18,19,23,0.09)] font-['JetBrains_Mono'] text-[10.5px] uppercase tracking-[0.12em] text-[#4B5563]">
                            <th className="py-3.5 px-4 font-medium">Synthetic Learner</th>
                            <th className="py-3.5 px-3 text-right font-medium">{tenant.subjects[0]}</th>
                            <th className="py-3.5 px-3 text-right font-medium">{tenant.subjects[1]}</th>
                            <th className="py-3.5 px-3 text-right font-medium">{tenant.subjects[2]}</th>
                            <th className="py-3.5 px-3 text-right font-medium">{tenant.subjects[3]}</th>
                            <th className="py-3.5 px-3 font-medium">Grade</th>
                            {role === "Bursar" ? (
                              <th className="py-3.5 px-4 text-right font-medium">MoMo / Card Fee Ledger</th>
                            ) : (
                              <th className="py-3.5 px-4 text-right font-medium">Report Card</th>
                            )}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[rgba(18,19,23,0.06)] text-sm">
                                {learners.map((learner) => {
                                    const phaseDelta = examPhase === "BOT" ? -4 : examPhase === "MOT" ? -2 : 0;
                                    const mScore = clampScore(learner.math + phaseDelta);
                                    const eScore = clampScore(learner.english + phaseDelta);
                                    const aScore = clampScore(learner.arabic + phaseDelta);
                                    const sScore = clampScore(learner.science + phaseDelta);
                                    const grade = computeGrade(mScore);
                                    const isSelected = learner.id === selectedLearnerId;
                                    return (
                                      <tr
                                        key={learner.id}
                                        className={
                                          isSelected
                                            ? "bg-[#FAF6F3]/60"
                                            : "hover:bg-[#F8F9FC]/80 transition-colors"
                                        }
                                      >
                                        <td className="py-3.5 px-4">
                                          <div className="font-medium text-[#121317]">
                                            {learner.nameEn}
                                          </div>
                                          <div className="font-['JetBrains_Mono'] text-[11px] text-[#4B5563]">
                                            {learner.regNo} · {tenant.cohort}
                                          </div>
                                        </td>

                                        {(["math", "english", "arabic", "science"] as const).map(
                                          (subj) => {
                                            const displayed = examPhase === "EOT" ? learner[subj] : clampScore(learner[subj] + phaseDelta);
                                            return (
                                              <td key={subj} className="py-3 px-3 text-right tabular-nums">
                                                {role === "Teacher" && examPhase === "EOT" ? (
                                                  <input
                                                    type="number"
                                                    min={0}
                                                    max={100}
                                                    aria-label={`${learner.nameEn} ${subj} mark`}
                                                    value={displayed}
                                                    onChange={(e) =>
                                                      handleScoreChange(learner.id, subj, e.target.value)
                                                    }
                                                    className="w-20 px-2.5 py-1.5 rounded-lg bg-[#F8F9FC] border border-[rgba(18,19,23,0.14)] focus:border-[#CD5E33] focus:outline-none font-['JetBrains_Mono'] text-xs text-right tabular-nums text-[#121317]"
                                                  />
                                                ) : (
                                                  <span className="inline-flex items-center justify-end gap-1.5 font-['JetBrains_Mono'] text-xs tabular-nums text-[#45474D]">
                                                    <Lock size={11} className="text-[#9AA3B0]" />
                                                    {displayed}
                                                  </span>
                                                )}
                                              </td>
                                            );
                                          }
                                        )}

                                <td className="py-3 px-3">
                                  <span
                                    className={`inline-flex items-center px-2.5 py-1 rounded-full border font-['JetBrains_Mono'] text-[11px] font-semibold ${grade.tone}`}
                                  >
                                    {grade.code}
                                  </span>
                                </td>

                                <td className="py-3 px-4">
                                  {role === "Bursar" ? (
                                    <div className="flex items-center justify-between gap-2">
                                      <div>
                                        <div className="text-xs font-medium text-[#121317]">
                                          {learner.feeBalanceUgx === 0
                                            ? "Cleared"
                                            : formatUgx(learner.feeBalanceUgx)}
                                        </div>
                                        <div className="font-['JetBrains_Mono'] text-[10px] text-[#6B7280]">
                                          {learner.feeRail} · {learner.feeRef}
                                        </div>
                                      </div>
                                      {learner.feeStatus === "Pending Match" ? (
                                        <button
                                          type="button"
                                          onClick={() => handleVerifyFee(learner.id)}
                                          className="px-2.5 py-1 rounded-full bg-[#B54D25] hover:bg-[#B54D25] text-white text-[11px] font-medium inline-flex items-center gap-1"
                                        >
                                          <CreditCard size={11} />
                                          <span>Verify</span>
                                        </button>
                                      ) : (
                                        <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10.5px] font-medium">
                                          Verified
                                        </span>
                                      )}
                                    </div>
                                  ) : (
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setSelectedLearnerId(learner.id);
                                        setActiveTab("report");
                                      }}
                                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F8F9FC] hover:bg-[#121317] hover:text-white border border-[rgba(18,19,23,0.1)] text-xs font-medium text-[#121317] transition-colors"
                                    >
                                      <span>Preview LTR/RTL</span>
                                      <ArrowRight size={12} />
                                    </button>
                                  )}
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Offline Queue Inspector (when offline or queued items exist) */}
                  {(isOffline || queuedChanges.length > 0) && (
                    <div className="rounded-2xl bg-[#121317] text-white p-4 md:p-5 border border-white/10">
                      <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                        <div className="flex items-center gap-2 font-['JetBrains_Mono'] text-[11px] uppercase tracking-[0.12em] text-[#F4A282]">
                          <Database size={13} />
                          <span>IndexedDB Offline Mutation Log</span>
                        </div>
                        <span className="text-xs text-[#A1A6B3]">
                          {isOffline
                            ? "Edits are persisted locally while campus Wi-Fi is offline."
                            : "Ready to sync queued mutations to PostgreSQL."}
                        </span>
                      </div>
                      {queuedChanges.length === 0 ? (
                        <p className="text-xs text-[#A1A6B3] font-['JetBrains_Mono']">
                          // Offline mode armed. Edit any mark in the grid above to enqueue a local
                          IndexedDB write.
                        </p>
                      ) : (
                        <ul className="space-y-1.5 max-h-36 overflow-y-auto font-['JetBrains_Mono'] text-[11px] text-emerald-300">
                          {queuedChanges.map((entry, idx) => (
                            <li key={idx}>• {entry}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  )}
                </motion.div>
              ) : activeTab === "report" ? (
                <motion.div
                  key="bilingual-report"
                  initial={reduceMotion ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.18 }}
                  className="space-y-5"
                >
                  {/* Learner Picker for Report Preview */}
                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white border border-[rgba(18,19,23,0.08)] p-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-['JetBrains_Mono'] text-[10.5px] uppercase tracking-[0.12em] text-[#6B7280] mr-1">
                        SYNTHETIC LEARNER:
                      </span>
                      {learners.map((l) => (
                        <button
                          key={l.id}
                          type="button"
                          onClick={() => setSelectedLearnerId(l.id)}
                          className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                            l.id === selectedLearnerId
                              ? "bg-[#121317] text-white border-[#121317]"
                              : "bg-[#F8F9FC] hover:bg-[#EFF2F7] text-[#45474D] border-[rgba(18,19,23,0.08)]"
                          }`}
                        >
                          {l.nameEn}
                        </button>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => setActiveTab("marks")}
                      className="text-xs font-medium text-[#CD5E33] hover:underline"
                    >
                      Edit marks in grid →
                    </button>
                  </div>

                  {/* Bilingual LTR + RTL Printable Report Sheet */}
                  <div className="rounded-3xl bg-white border border-[rgba(18,19,23,0.12)] p-6 md:p-8 shadow-sm">
                    {/* Bilingual Header */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-6 border-b border-[rgba(18,19,23,0.1)]">
                      <div dir="ltr" className="text-left">
                        <div className="font-['JetBrains_Mono'] text-[10.5px] uppercase tracking-[0.14em] text-[#B54D25] mb-1">
                          SMART REPORT ENGINE · LTR ENGLISH STREAM
                        </div>
                        <h3 className="text-xl font-semibold text-[#121317]">
                          Academic Term Report Card (Demo)
                        </h3>
                        <p className="text-xs text-[#45474D] mt-1">
                          Learner: <strong className="text-[#121317]">{selectedLearner.nameEn}</strong>{" "}
                          · Reg: {selectedLearner.regNo} · Cohort: {tenant.cohort} · {tenant.schoolName}
                        </p>
                      </div>

                      <div dir="rtl" className="text-right">
                        <div className="font-['JetBrains_Mono'] text-[10.5px] tracking-[0.06em] text-[#B54D25] mb-1">
                          محرك التقارير الذكي · عرض ثنائي اللغة
                        </div>
                        <h3 className="text-xl font-semibold text-[#121317]">
                          التقرير الأكاديمي الفصلي (نموذج تجريبي)
                        </h3>
                        <p className="text-xs text-[#45474D] mt-1">
                          {selectedLearner.gender === "Female" ? "الطالبة:" : "الطالب:"}{" "}
                          <strong className="text-[#121317]">{selectedLearner.nameAr}</strong> ·{" "}
                          الصف: {tenant.cohort}
                        </p>
                      </div>
                    </div>

                    {/* Dual-Direction Subject Breakdown */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 py-6">
                      {/* English LTR Table */}
                      <div dir="ltr" className="rounded-2xl bg-[#F8F9FC] border border-[rgba(18,19,23,0.08)] p-4">
                        <div className="font-['JetBrains_Mono'] text-[10px] uppercase tracking-[0.14em] text-[#6B7280] mb-3">
                          {tenant.curriculumLabel.toUpperCase()} (LTR)
                        </div>
                        <div className="space-y-2.5 text-sm">
                          {[
                            { label: tenant.subjects[0], score: selectedLearner.math },
                            { label: tenant.subjects[1], score: selectedLearner.english },
                            { label: tenant.subjects[2], score: selectedLearner.arabic },
                            { label: tenant.subjects[3], score: selectedLearner.science },
                          ].map((subj) => {
                            const g = computeGrade(subj.score);
                            return (
                              <div
                                key={subj.label}
                                className="flex items-center justify-between gap-3 py-2 border-b border-[rgba(18,19,23,0.06)] last:border-none"
                              >
                                <span className="font-medium text-[#121317]">{subj.label}</span>
                                <div className="flex items-center gap-2.5">
                                  <span className="font-['JetBrains_Mono'] text-xs text-[#45474D]">
                                    {subj.score}%
                                  </span>
                                  <span
                                    className={`px-2 py-0.5 rounded-full border font-['JetBrains_Mono'] text-[10.5px] font-semibold ${g.tone}`}
                                  >
                                    {g.code}
                                  </span>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      {/* Gold + Emerald Bilingual Theology RTL Card (Matches Real TheologyMOTReport) */}
                      <div dir="rtl" className="rounded-2xl bg-white p-1.5 border border-[rgba(18,19,23,0.08)] shadow-xs text-right">
                        <div className="rounded-xl border-[3px] border-[#D6B14C] p-0.5">
                          <div className="rounded-lg border-2 border-[#064E3B] bg-[#FFFEFA] p-4">
                            <div
                              className="rounded-lg px-4 py-2.5 text-center text-white mb-3 border-b-[3px] border-[#D6B14C]"
                              style={{ background: "linear-gradient(90deg, #064E3B, #047857)" }}
                            >
                              <div className="text-sm font-bold">بطاقة التقرير الأكاديمي · الفصلي</div>
                              <div className="text-[11px] text-[#FDE68A]">
                                {tenant.schoolName} · التقييم باللغة العربية (RTL)
                              </div>
                            </div>
                            <div className="space-y-2 text-sm">
                              {[
                                { label: "الرياضيات", score: selectedLearner.math },
                                { label: "اللغة الإنجليزية", score: selectedLearner.english },
                                { label: "اللغة العربية والتجويد", score: selectedLearner.arabic },
                                { label: "العلوم المتكاملة", score: selectedLearner.science },
                              ].map((subj) => {
                                const g = computeGrade(subj.score);
                                return (
                                  <div
                                    key={subj.label}
                                    className="flex items-center justify-between gap-3 py-1.5 border-b border-[rgba(6,78,59,0.12)] last:border-none"
                                  >
                                    <span className="font-medium text-[#121317]">{subj.label}</span>
                                    <div className="flex items-center gap-2.5">
                                      <span className="font-['JetBrains_Mono'] text-xs text-[#065F46] font-semibold">
                                        {toArabicIndic(subj.score)}٪
                                      </span>
                                      <span className="text-xs font-semibold text-[#064E3B]">
                                        {g.remarkAr}
                                      </span>
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Report Footer + Verified Signature & Dated Institutional Seal */}
                    <div className="pt-5 border-t border-[rgba(18,19,23,0.1)] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#45474D]">
                      <div className="flex flex-wrap items-center gap-3">
                        <span>
                          Composite Average:{" "}
                          <strong className="text-[#121317]">{selectedAvg}%</strong>
                        </span>
                        <span>·</span>
                        <span>
                          Overall Standing:{" "}
                          <strong className="text-[#B54D25]">
                            {computeGrade(selectedAvg).code} ({computeGrade(selectedAvg).remarkEn})
                          </strong>
                        </span>
                      </div>
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#FAF7F2] border border-[rgba(18,19,23,0.1)] font-['JetBrains_Mono'] text-[10.5px] text-[#121317]">
                          Ink Signature · Clean Alpha
                        </span>
                        <span
                          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border font-['JetBrains_Mono'] text-[10.5px] font-semibold ${
                            cohortApproved
                              ? "bg-[#ECFDF5] border-[#A7F3D0] text-[#065F46]"
                              : "bg-[#F8F9FC] border-[rgba(18,19,23,0.1)] text-[#6B7280]"
                          }`}
                        >
                          {cohortApproved ? "STAMPED · PRINCIPAL SIGNED" : "A4 PRINT-LOCKED DRAFT"}
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="roll-call"
                  initial={reduceMotion ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.18 }}
                  className="space-y-4"
                >
                  <div className="rounded-2xl bg-white border border-[rgba(18,19,23,0.08)] overflow-hidden">
                    <div className="px-5 py-3.5 bg-[#FAF7F2] border-b border-[rgba(18,19,23,0.08)] flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <span className="text-sm font-semibold text-[#121317]">
                          Daily Roll Call · {tenant.cohort}
                        </span>
                        <p className="text-xs text-[#57534E]">
                          Present counts sync directly to End-of-Term A4 report cards via local WA-SQLite queue.
                        </p>
                      </div>
                      <span className="font-['JetBrains_Mono'] text-xs text-[#0F4D25] font-semibold">
                        Present: {Object.values(attendanceMap).filter((v) => v === "Present").length} / {learners.length}
                      </span>
                    </div>
                    <div className="divide-y divide-[rgba(18,19,23,0.06)]">
                      {learners.map((l) => {
                        const status = attendanceMap[l.id] ?? "Present";
                        return (
                          <div
                            key={l.id}
                            className="px-5 py-3 flex flex-wrap items-center justify-between gap-3"
                          >
                            <div>
                              <div className="text-sm font-medium text-[#121317]">{l.nameEn}</div>
                              <div className="font-['JetBrains_Mono'] text-[11px] text-[#6B7280]">
                                {l.regNo} · {tenant.cohort}
                              </div>
                            </div>
                            <div className="flex items-center gap-1.5">
                              {(["Present", "Late", "Absent"] as const).map((opt) => (
                                <button
                                  key={opt}
                                  type="button"
                                  onClick={() => {
                                    setAttendanceMap((prev) => ({ ...prev, [l.id]: opt }));
                                    recordMutation(`WA-SQLite PUT rollcall/${l.regNo}=${opt}`);
                                  }}
                                  className={`min-h-[36px] px-3 py-1 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                                    status === opt
                                      ? opt === "Present"
                                        ? "bg-[#0F4D25] text-white"
                                        : opt === "Late"
                                        ? "bg-amber-600 text-white"
                                        : "bg-rose-600 text-white"
                                      : "bg-[#F8F9FC] text-[#45474D] border border-[rgba(18,19,23,0.08)]"
                                  }`}
                                >
                                  {opt}
                                </button>
                              ))}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Clean Software Development & Scoping CTA Card */}
      <section className="py-8 md:py-14 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="rounded-3xl bg-[#FAF6F3] border border-[rgba(205,94,51,0.22)] p-7 md:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <div className="font-['JetBrains_Mono'] text-[11px] uppercase tracking-[0.14em] text-[#B54D25] mb-2">
              CUSTOM SCHOOL &amp; OPERATIONAL SOFTWARE · 2–4 WEEKS
            </div>
            <h2 className="text-2xl sm:text-3xl font-[450] tracking-[-0.02em] text-[#121317] mb-3">
              Want a tailored control room built for your school or institution?
            </h2>
            <p className="text-sm sm:text-base text-[#45474D] leading-relaxed">
              Built by Arch Computing (Kampala &amp; Mukono) with 3 years of engineering experience.
              Pay by milestone via MTN MoMo, Airtel Money, or Card and receive 100% Source Code and
              Design ownership upon full payment.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <Link
              to="/contact?service=Software%20%26%20Data%20Systems"
              className="px-6 py-3.5 rounded-full bg-[#B54D25] hover:bg-[#B54D25] text-white text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors"
            >
              <span>Scope This System</span>
              <ArrowRight size={15} />
            </Link>
            <Link
              to="/services/software-development"
              className="px-6 py-3.5 rounded-full bg-white hover:bg-[#F8F9FC] border border-[rgba(18,19,23,0.14)] text-[#121317] text-sm font-medium inline-flex items-center justify-center gap-1.5 transition-colors"
            >
              <span>Software Engineering</span>
              <ArrowUpRight size={14} className="text-[#CD5E33]" />
            </Link>
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
