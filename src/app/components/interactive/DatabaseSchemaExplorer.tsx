import { useRef, useState } from "react";
import { Database, KeyRound, ShieldCheck, CheckCircle2, Lock, Pause, Play } from "lucide-react";
import { useAutoShowcase } from "../../hooks/useAutoShowcase";

type TableKey = "learners" | "cohorts" | "marks_entries" | "payments";
type DbRole = "teacher" | "bursar" | "admin";

const TABLES: Record<
  TableKey,
  {
    name: string;
    rowCount: string;
    columns: { name: string; type: string; key?: string }[];
    rls: Record<DbRole, { access: string; rule: string; allowed: boolean }>;
  }
> = {
  learners: {
    name: "public.learners",
    rowCount: "207 active rows",
    columns: [
      { name: "id", type: "uuid", key: "PK" },
      { name: "cohort_id", type: "uuid", key: "FK -> cohorts.id" },
      { name: "admission_no", type: "text", key: "UNIQUE" },
      { name: "guardian_phone", type: "text" },
    ],
    rls: {
      teacher: {
        access: "SELECT assigned cohorts",
        rule: "cohort_id IN (SELECT cohort_id FROM staff_assignments WHERE user_id = auth.uid())",
        allowed: true,
      },
      bursar: {
        access: "SELECT learner directory",
        rule: "Read-only roster for fee receipt issuance",
        allowed: true,
      },
      admin: {
        access: "SELECT, INSERT, UPDATE",
        rule: "Full enrollment lifecycle permissions",
        allowed: true,
      },
    },
  },
  cohorts: {
    name: "public.cohorts",
    rowCount: "19 active cohorts",
    columns: [
      { name: "id", type: "uuid", key: "PK" },
      { name: "label", type: "text" },
      { name: "term_year", type: "text", key: "INDEX" },
      { name: "staff_lead_id", type: "uuid", key: "FK -> staff.id" },
    ],
    rls: {
      teacher: { access: "SELECT own cohorts", rule: "Visible for active teaching terms", allowed: true },
      bursar: { access: "SELECT term metadata", rule: "Fee structure mapping only", allowed: true },
      admin: { access: "ALL OPERATIONS", rule: "Term setup & cohort promotions", allowed: true },
    },
  },
  marks_entries: {
    name: "public.marks_entries",
    rowCount: "1,600+ live records",
    columns: [
      { name: "id", type: "uuid", key: "PK" },
      { name: "learner_id", type: "uuid", key: "FK -> learners.id" },
      { name: "score_numeric", type: "smallint" },
      { name: "synced_at", type: "timestamptz" },
    ],
    rls: {
      teacher: {
        access: "INSERT / UPDATE assigned subject",
        rule: "subject_teacher_id = auth.uid() AND term_locked = false",
        allowed: true,
      },
      bursar: {
        access: "DENIED",
        rule: "Strict separation between finance and academic grading",
        allowed: false,
      },
      admin: { access: "SELECT & LOCK", rule: "Approve & freeze termly PDF report batches", allowed: true },
    },
  },
  payments: {
    name: "public.payments",
    rowCount: "MoMo & Cash ledger",
    columns: [
      { name: "id", type: "uuid", key: "PK" },
      { name: "learner_id", type: "uuid", key: "FK -> learners.id" },
      { name: "rail", type: "text" },
      { name: "provider_ref", type: "text", key: "UNIQUE" },
    ],
    rls: {
      teacher: { access: "DENIED", rule: "Academic staff cannot inspect fee ledgers", allowed: false },
      bursar: {
        access: "INSERT & RECONCILE",
        rule: "Append-only ledger entries with receipt audit log",
        allowed: true,
      },
      admin: { access: "SELECT AUDIT VIEW", rule: "Read summary reconciliation totals", allowed: true },
    },
  },
};

export function DatabaseSchemaExplorer() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [table, setTable] = useState<TableKey>("marks_entries");
  const [role, setRole] = useState<DbRole>("teacher");
  const stepRef = useRef(0);

  const { isAutoPlaying, pause, toggleAutoPlay, hoverHandlers } = useAutoShowcase({
    containerRef,
    firstDelayMs: 1750,
    intervalMs: 4100,
    onTick: () => {
      const combos: Array<[TableKey, DbRole]> = [
        ["marks_entries", "teacher"],
        ["marks_entries", "bursar"],
        ["payments", "bursar"],
        ["learners", "admin"],
        ["cohorts", "teacher"],
      ];
      stepRef.current = (stepRef.current + 1) % combos.length;
      const [nextTable, nextRole] = combos[stepRef.current];
      setTable(nextTable);
      setRole(nextRole);
    },
  });

  const current = TABLES[table];
  const policy = current.rls[role];

  return (
    <div
      ref={containerRef}
      {...hoverHandlers}
      className="rounded-3xl bg-white border border-[rgba(18,19,23,0.09)] ring-1 ring-inset ring-black/[0.04] shadow-[0_14px_38px_rgba(18,19,23,0.06)] overflow-hidden"
    >
      <div className="px-5 md:px-7 py-4 bg-[#121317] text-white flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs font-medium">
          <Database size={15} className="text-[#CD5E33]" />
          <span>PostgreSQL &amp; Supabase Relational Schema + RLS Explorer</span>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          {(["teacher", "bursar", "admin"] as DbRole[]).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => {
                pause();
                setRole(r);
              }}
              className={`px-3 py-1 rounded-full text-[11px] font-['JetBrains_Mono'] capitalize transition-all active:scale-[0.97] cursor-pointer ${
                role === r ? "bg-[#CD5E33] text-white" : "bg-white/10 text-[#D1D5DB] hover:bg-white/20"
              }`}
            >
              role: {r}
            </button>
          ))}
          <button
            type="button"
            onClick={toggleAutoPlay}
            aria-label={isAutoPlaying ? "Pause schema explorer tour" : "Resume schema explorer tour"}
            className="ml-1 px-2.5 py-1 rounded-full text-[10px] font-['JetBrains_Mono'] uppercase inline-flex items-center gap-1 bg-white/10 hover:bg-white/20 text-white"
          >
            {isAutoPlaying ? <Pause size={10} className="text-emerald-400" /> : <Play size={10} className="text-[#F4A282]" />}
            <span>{isAutoPlaying ? "Live" : "Paused"}</span>
          </button>
        </div>
      </div>

      <div className="p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Table Picker */}
        <div className="lg:col-span-5 space-y-2.5">
          <div className="font-['JetBrains_Mono'] text-[10.5px] uppercase tracking-[0.14em] text-[#6B7280] mb-2">
            INSPECT RELATIONAL TABLE
          </div>
          {(Object.keys(TABLES) as TableKey[]).map((key) => {
            const t = TABLES[key];
            const active = table === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => {
                  pause();
                  setTable(key);
                }}
                className={`w-full p-3.5 rounded-xl border text-left flex items-center justify-between gap-2 transition-all active:scale-[0.98] cursor-pointer ${
                  active
                    ? "bg-[#121317] text-white border-[#121317] shadow-xs"
                    : "bg-[#F8F9FC] text-[#121317] border-[rgba(18,19,23,0.08)] hover:bg-[#EFF2F7]"
                }`}
              >
                <span className="font-['JetBrains_Mono'] text-xs font-medium">{t.name}</span>
                <span
                  className={`font-['JetBrains_Mono'] text-[10px] ${
                    active ? "text-[#F4A282]" : "text-[#6B7280]"
                  }`}
                >
                  {t.rowCount}
                </span>
              </button>
            );
          })}
        </div>

        {/* Column Schema + Live RLS Evaluation */}
        <div className="lg:col-span-7 space-y-4">
          <div className="rounded-2xl bg-[#F8F9FC] border border-[rgba(18,19,23,0.08)] p-5">
            <div className="font-['JetBrains_Mono'] text-[10.5px] uppercase tracking-[0.14em] text-[#6B7280] mb-3">
              COLUMNS &amp; CONSTRAINTS · {current.name}
            </div>
            <div className="space-y-2">
              {current.columns.map((col) => (
                <div
                  key={col.name}
                  className="px-3.5 py-2 rounded-lg bg-white border border-[rgba(18,19,23,0.07)] flex flex-wrap items-center justify-between gap-2 text-xs"
                >
                  <span className="font-['JetBrains_Mono'] font-medium text-[#121317]">{col.name}</span>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-['JetBrains_Mono'] text-[#6B7280]">{col.type}</span>
                    {col.key && (
                      <span className="px-2 py-0.5 rounded bg-[#FAF6F3] text-[#B54D25] font-['JetBrains_Mono'] text-[10px] inline-flex items-center gap-1">
                        <KeyRound size={10} />
                        {col.key}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div
            className={`rounded-2xl border p-5 ${
              policy.allowed
                ? "bg-emerald-50/60 border-emerald-200"
                : "bg-[#FAF6F3] border-[rgba(205,94,51,0.28)]"
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
              <span className="inline-flex items-center gap-1.5 font-['JetBrains_Mono'] text-[11px] font-semibold uppercase tracking-wider text-[#121317]">
                {policy.allowed ? (
                  <CheckCircle2 size={14} className="text-emerald-600 shrink-0" />
                ) : (
                  <Lock size={14} className="text-[#CD5E33] shrink-0" />
                )}
                RLS CHECK FOR ROLE {role.toUpperCase()}: {policy.access}
              </span>
              <ShieldCheck size={15} className="text-[#45474D] shrink-0" />
            </div>
            <p className="font-['JetBrains_Mono'] text-xs text-[#45474D] break-all sm:break-normal">{policy.rule}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
