import { useRef, useState } from "react";
import {
  Database,
  GitBranch,
  Zap,
  CheckCircle2,
  AlertTriangle,
  Pause,
  Play,
  RotateCcw,
  FileSpreadsheet,
  ArrowRight,
  ShieldCheck,
  Lock,
  HardDrive,
  Activity,
  Server,
  Clock,
  RefreshCw,
} from "lucide-react";
import { useAutoShowcase } from "../../hooks/useAutoShowcase";

/* ============================================================================
 * 1. PostgresArchitectureWidget
 * Interactive ER relationship & indexed query viewer
 * ==========================================================================*/

type QueryKey = "Cohort Marks Join" | "Fee Balance Ledger" | "Attendance Rollup";

interface QuerySpec {
  key: QueryKey;
  subtitle: string;
  tables: {
    name: string;
    role: string;
    keyCol: string;
    linkType?: string;
  }[];
  indexBadge: string;
  indexColumn: string;
  indexedLatencyMs: number;
  unindexedLatencyMs: number;
  rowsScannedIndexed: string;
  rowsScannedSeq: string;
  sql: string;
  sampleRows: Record<string, string | number>[];
}

const QUERY_SPECS: Record<QueryKey, QuerySpec> = {
  "Cohort Marks Join": {
    key: "Cohort Marks Join",
    subtitle: "Normalized 3-table join linking cohorts, enrolled learners, and term marks",
    tables: [
      { name: "public.cohorts", role: "Parent", keyCol: "id (PK)", linkType: "1 -> N" },
      { name: "public.learners", role: "Child", keyCol: "cohort_id (FK)", linkType: "1 -> N" },
      { name: "public.marks_entries", role: "Fact", keyCol: "learner_id (FK)" },
    ],
    indexBadge: "BTREE · idx_marks_learner_term",
    indexColumn: "(learner_id, term_id, subject_code)",
    indexedLatencyMs: 3.4,
    unindexedLatencyMs: 68.2,
    rowsScannedIndexed: "42 index rows",
    rowsScannedSeq: "1,640+ heap rows",
    sql: `SELECT c.label AS cohort, l.admission_no, m.subject_code, m.score_numeric
FROM public.marks_entries m
INNER JOIN public.learners l ON l.id = m.learner_id
INNER JOIN public.cohorts c ON c.id = l.cohort_id
WHERE c.id = $1 AND m.term_locked = false
ORDER BY l.admission_no ASC;`,
    sampleRows: [
      { cohort: "Cohort-04", admission_no: "ADM-018", subject_code: "MATH", score_numeric: 84 },
      { cohort: "Cohort-04", admission_no: "ADM-021", subject_code: "ENG", score_numeric: 79 },
      { cohort: "Cohort-04", admission_no: "ADM-025", subject_code: "SCI", score_numeric: 91 },
    ],
  },
  "Fee Balance Ledger": {
    key: "Fee Balance Ledger",
    subtitle: "Append-only Mobile Money & cash receipts joined against termly fee schedules",
    tables: [
      { name: "public.learners", role: "Parent", keyCol: "id (PK)", linkType: "1 -> N" },
      { name: "public.fee_invoices", role: "Ledger", keyCol: "learner_id (FK)", linkType: "1 -> N" },
      { name: "public.payments", role: "Transactions", keyCol: "invoice_id (FK)" },
    ],
    indexBadge: "BTREE · idx_payments_provider_ref",
    indexColumn: "(invoice_id, provider_ref UNIQUE)",
    indexedLatencyMs: 2.1,
    unindexedLatencyMs: 51.9,
    rowsScannedIndexed: "18 index rows",
    rowsScannedSeq: "980+ heap rows",
    sql: `SELECT l.admission_no, f.term_due_ugx,
  COALESCE(SUM(p.amount_ugx), 0) AS paid_ugx,
  (f.term_due_ugx - COALESCE(SUM(p.amount_ugx), 0)) AS balance_ugx
FROM public.fee_invoices f
INNER JOIN public.learners l ON l.id = f.learner_id
LEFT JOIN public.payments p ON p.invoice_id = f.id
GROUP BY l.admission_no, f.term_due_ugx;`,
    sampleRows: [
      { admission_no: "ADM-018", rail: "MTN MoMo", paid_ugx: 450000, balance_ugx: 0 },
      { admission_no: "ADM-021", rail: "Airtel Money", paid_ugx: 300000, balance_ugx: 150000 },
      { admission_no: "ADM-025", rail: "Card", paid_ugx: 450000, balance_ugx: 0 },
    ],
  },
  "Attendance Rollup": {
    key: "Attendance Rollup",
    subtitle: "Daily roll-call aggregation grouped by cohort without scanning full history",
    tables: [
      { name: "public.cohorts", role: "Parent", keyCol: "id (PK)", linkType: "1 -> N" },
      { name: "public.learners", role: "Child", keyCol: "cohort_id (FK)", linkType: "1 -> N" },
      { name: "public.attendance_logs", role: "Time-series", keyCol: "learner_id (FK)" },
    ],
    indexBadge: "BTREE · idx_attendance_date_cohort",
    indexColumn: "(session_date DESC, learner_id)",
    indexedLatencyMs: 2.8,
    unindexedLatencyMs: 74.5,
    rowsScannedIndexed: "207 index rows",
    rowsScannedSeq: "4,120+ heap rows",
    sql: `SELECT c.label AS cohort,
  COUNT(*) FILTER (WHERE a.status = 'present') AS present_count,
  COUNT(*) FILTER (WHERE a.status = 'absent') AS absent_count
FROM public.attendance_logs a
INNER JOIN public.learners l ON l.id = a.learner_id
INNER JOIN public.cohorts c ON c.id = l.cohort_id
WHERE a.session_date = CURRENT_DATE
GROUP BY c.label;`,
    sampleRows: [
      { cohort: "Cohort-01", present_count: 18, absent_count: 1 },
      { cohort: "Cohort-04", present_count: 22, absent_count: 0 },
      { cohort: "Cohort-09", present_count: 15, absent_count: 2 },
    ],
  },
};

export function PostgresArchitectureWidget() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedQuery, setSelectedQuery] = useState<QueryKey>("Cohort Marks Join");
  const [btreeEnabled, setBtreeEnabled] = useState(true);
  const [simRunCount, setSimRunCount] = useState(1);
  const beatRef = useRef(0);

  const { isAutoPlaying, pause, toggleAutoPlay, hoverHandlers } = useAutoShowcase({
    containerRef,
    firstDelayMs: 1750,
    intervalMs: 4200,
    onTick: () => {
      const queries = Object.keys(QUERY_SPECS) as QueryKey[];
      beatRef.current = (beatRef.current + 1) % queries.length;
      setSelectedQuery(queries[beatRef.current]);
      setSimRunCount((c) => c + 1);
    },
  });

  const spec = QUERY_SPECS[selectedQuery];
  // Slight deterministic variance per simulation click so re-runs visibly update the benchmark readout
  const variance = ((simRunCount % 3) - 1) * 0.2;
  const activeLatency = Number(
    ((btreeEnabled ? spec.indexedLatencyMs : spec.unindexedLatencyMs) + variance).toFixed(1)
  );
  const barPercent = btreeEnabled
    ? Math.max(6, Math.round((spec.indexedLatencyMs / spec.unindexedLatencyMs) * 100))
    : 100;

  return (
    <div
      ref={containerRef}
      {...hoverHandlers}
      className="rounded-3xl bg-white border border-[rgba(18,19,23,0.09)] shadow-sm overflow-hidden"
    >
      {/* Header Chrome */}
      <div className="px-5 md:px-7 py-4 bg-[#121317] text-white flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 text-xs font-medium">
          <Database size={15} className="text-[#CD5E33]" />
          <span>PostgreSQL ER Relationship &amp; Indexed Query Simulator</span>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF6F3]/10 border border-[rgba(205,94,51,0.4)] font-['JetBrains_Mono'] text-[11px] text-[#F4A282]">
            <Zap size={12} className="text-[#CD5E33]" />
            {spec.indexBadge}
          </span>
          <button
            type="button"
            onClick={toggleAutoPlay}
            aria-label={isAutoPlaying ? "Pause SQL latency tour" : "Resume SQL latency tour"}
            className="px-2.5 py-1 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 font-['JetBrains_Mono'] text-[10px] uppercase inline-flex items-center gap-1 text-white"
          >
            {isAutoPlaying ? <Pause size={10} className="text-emerald-400" /> : <Play size={10} className="text-[#F4A282]" />}
            <span>{isAutoPlaying ? "Live" : "Paused"}</span>
          </button>
        </div>
      </div>

      {/* Query Switcher Bar */}
      <div className="px-5 md:px-7 py-3.5 bg-[#F8F9FC] border-b border-[rgba(18,19,23,0.08)] flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {(Object.keys(QUERY_SPECS) as QueryKey[]).map((key) => {
            const active = selectedQuery === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => {
                  pause();
                  setSelectedQuery(key);
                }}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors ${
                  active
                    ? "bg-[#121317] text-white"
                    : "bg-white text-[#45474D] border border-[rgba(18,19,23,0.1)] hover:border-[#121317]"
                }`}
              >
                {key}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setBtreeEnabled((prev) => !prev)}
            className={`px-3 py-1.5 rounded-full font-['JetBrains_Mono'] text-[11px] border transition-colors ${
              btreeEnabled
                ? "bg-[#FAF6F3] border-[rgba(205,94,51,0.35)] text-[#B54D25]"
                : "bg-white border-[rgba(18,19,23,0.15)] text-[#45474D]"
            }`}
          >
            {btreeEnabled ? "BTREE Index: ON" : "BTREE Index: OFF (Seq Scan)"}
          </button>
          <button
            type="button"
            onClick={() => setSimRunCount((c) => c + 1)}
            className="px-3.5 py-1.5 rounded-full bg-[#CD5E33] hover:bg-[#B54D25] text-white text-xs font-medium inline-flex items-center gap-1.5 transition-colors"
          >
            <Play size={12} />
            <span>Simulate</span>
          </button>
        </div>
      </div>

      <div className="p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: ER Join Chain & Latency Simulation */}
        <div className="lg:col-span-5 space-y-5">
          <div>
            <div className="font-['JetBrains_Mono'] text-[10.5px] uppercase tracking-[0.14em] text-[#6B7280] mb-1">
              ENTITY RELATIONSHIP PATH
            </div>
            <p className="text-xs text-[#45474D] mb-4">{spec.subtitle}</p>

            <div className="space-y-2.5">
              {spec.tables.map((tbl, idx) => (
                <div key={tbl.name} className="space-y-2">
                  <div className="rounded-2xl bg-[#F8F9FC] border border-[rgba(18,19,23,0.08)] p-3.5 flex items-center justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <GitBranch size={13} className="text-[#CD5E33]" />
                        <span className="font-['JetBrains_Mono'] text-xs font-semibold text-[#121317]">
                          {tbl.name}
                        </span>
                      </div>
                      <div className="font-['JetBrains_Mono'] text-[10.5px] text-[#6B7280] mt-1 pl-5">
                        Key: {tbl.keyCol}
                      </div>
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full bg-white border border-[rgba(18,19,23,0.08)] font-['JetBrains_Mono'] text-[10px] text-[#45474D]">
                      {tbl.role}
                    </span>
                  </div>
                  {idx < spec.tables.length - 1 && (
                    <div className="flex items-center justify-center">
                      <span className="px-2.5 py-0.5 rounded-full bg-[#FAF6F3] border border-[rgba(205,94,51,0.2)] font-['JetBrains_Mono'] text-[10px] text-[#CD5E33]">
                        JOIN {tbl.linkType}
                      </span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Latency Simulation Box */}
          <div className="rounded-2xl bg-[#FAF6F3] border border-[rgba(205,94,51,0.22)] p-4">
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="font-['JetBrains_Mono'] text-[10.5px] uppercase tracking-[0.14em] text-[#B54D25]">
                EXPLAIN ANALYZE SIMULATION
              </span>
              <span className="font-['JetBrains_Mono'] text-sm font-semibold text-[#121317]">
                {activeLatency} ms
              </span>
            </div>

            <div className="h-2.5 w-full rounded-full bg-white border border-[rgba(18,19,23,0.08)] overflow-hidden mb-3">
              <div
                className={`h-full rounded-full transition-all duration-300 ${
                  btreeEnabled ? "bg-[#CD5E33]" : "bg-[#121317]"
                }`}
                style={{ width: `${barPercent}%` }}
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-['JetBrains_Mono'] text-[#45474D]">
              <span>
                Plan:{" "}
                <strong className="text-[#121317]">
                  {btreeEnabled ? "Index Scan (BTREE)" : "Parallel Seq Scan"}
                </strong>
              </span>
              <span>{btreeEnabled ? spec.rowsScannedIndexed : spec.rowsScannedSeq}</span>
            </div>
            <div className="mt-2 pt-2 border-t border-[rgba(205,94,51,0.16)] font-['JetBrains_Mono'] text-[10.5px] text-[#6B7280]">
              Index columns: {spec.indexColumn}
            </div>
          </div>
        </div>

        {/* Right: SQL Join View & Sample Joined Output */}
        <div className="lg:col-span-7 space-y-4">
          <div className="rounded-2xl bg-[#121317] text-[#F8F9FC] p-5 overflow-x-auto">
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="font-['JetBrains_Mono'] text-[10.5px] uppercase tracking-[0.14em] text-[#A1A6B3]">
                PARAMETERIZED RELATIONAL QUERY
              </span>
              <span className="px-2 py-0.5 rounded bg-white/10 font-['JetBrains_Mono'] text-[10px] text-[#F4A282]">
                PostgreSQL 15+
              </span>
            </div>
            <pre className="font-['JetBrains_Mono'] text-xs leading-relaxed text-[#E5E7EB] whitespace-pre-wrap">
              {spec.sql}
            </pre>
          </div>

          <div className="rounded-2xl bg-[#F8F9FC] border border-[rgba(18,19,23,0.08)] p-5">
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="font-['JetBrains_Mono'] text-[10.5px] uppercase tracking-[0.14em] text-[#6B7280]">
                SAMPLE JOINED RESULT SET (SYNTHETIC PREVIEW)
              </span>
              <span className="inline-flex items-center gap-1 font-['JetBrains_Mono'] text-[10.5px] text-emerald-700">
                <CheckCircle2 size={12} />
                FK Integrity Verified
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[rgba(18,19,23,0.08)]">
                    {Object.keys(spec.sampleRows[0]).map((col) => (
                      <th
                        key={col}
                        className="py-2 pr-4 font-['JetBrains_Mono'] text-[10.5px] uppercase text-[#6B7280]"
                      >
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {spec.sampleRows.map((row, idx) => (
                    <tr
                      key={idx}
                      className="border-b last:border-b-0 border-[rgba(18,19,23,0.06)]"
                    >
                      {Object.values(row).map((val, cIdx) => (
                        <td
                          key={cIdx}
                          className="py-2.5 pr-4 font-['JetBrains_Mono'] text-xs text-[#121317]"
                        >
                          {typeof val === "number" && val >= 1000
                            ? val.toLocaleString()
                            : String(val)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * 2. LegacyMigrationWidget
 * Interactive "Messy Excel Row -> Normalized PostgreSQL Record" diff cleaner
 * ==========================================================================*/

type AnomalyKey = "Duplicate Phone" | "Mixed Date Formats" | "Empty ID";

const ANOMALY_INFO: Record<
  AnomalyKey,
  {
    label: string;
    rule: string;
    dirtySample: string;
    cleanSample: string;
  }
> = {
  "Duplicate Phone": {
    label: "Duplicate Phone",
    rule: "Normalize UG numbers (+256...) & merge duplicate guardian keys",
    dirtySample: "0772-419-802 / +256 772 419802 (2 rows)",
    cleanSample: "+256772419802 (deduplicated guardian_id)",
  },
  "Mixed Date Formats": {
    label: "Mixed Date Formats",
    rule: "Parse DD/MM/YY, '12-Nov-25', & Excel serials into ISO-8601 TIMESTAMPTZ",
    dirtySample: `"14/02/2025" | "Feb 14, 25" | "45702"`,
    cleanSample: `"2025-02-14T00:00:00Z"`,
  },
  "Empty ID": {
    label: "Empty ID",
    rule: "Backfill missing admission codes & enforce NOT NULL UUID primary key",
    dirtySample: `admission_no: "" (blank cell)`,
    cleanSample: `id: "8b4e...c91a", admission_no: "ADM-2025-014"`,
  },
};

export function LegacyMigrationWidget() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [anomalies, setAnomalies] = useState<Record<AnomalyKey, boolean>>({
    "Duplicate Phone": true,
    "Mixed Date Formats": true,
    "Empty ID": true,
  });
  const [validated, setValidated] = useState(true);
  const [passCount, setPassCount] = useState(1);
  const beatRef = useRef(0);

  const { isAutoPlaying, pause, toggleAutoPlay, hoverHandlers } = useAutoShowcase({
    containerRef,
    firstDelayMs: 1800,
    intervalMs: 4200,
    onTick: () => {
      const s = (beatRef.current + 1) % 4;
      beatRef.current = s;
      if (s === 0) {
        setAnomalies({ "Duplicate Phone": true, "Mixed Date Formats": true, "Empty ID": true });
        setValidated(false);
      } else if (s === 1) {
        setAnomalies({ "Duplicate Phone": false, "Mixed Date Formats": true, "Empty ID": true });
        setValidated(false);
      } else if (s === 2) {
        setAnomalies({ "Duplicate Phone": false, "Mixed Date Formats": false, "Empty ID": false });
        setValidated(false);
      } else {
        setValidated(true);
        setPassCount((c) => c + 1);
      }
    },
  });

  const toggleAnomaly = (key: AnomalyKey) => {
    pause();
    setAnomalies((prev) => ({ ...prev, [key]: !prev[key] }));
    setValidated(false);
  };

  const handleRunValidation = () => {
    pause();
    setValidated(true);
    setPassCount((c) => c + 1);
  };

  const handleResetAll = () => {
    pause();
    setAnomalies({
      "Duplicate Phone": true,
      "Mixed Date Formats": true,
      "Empty ID": true,
    });
    setValidated(false);
  };

  const activeAnomalies = (Object.keys(ANOMALY_INFO) as AnomalyKey[]).filter(
    (k) => anomalies[k]
  );

  // Build dynamic messy Excel rows based on active toggles
  const messyRows = [
    {
      row: 14,
      id: anomalies["Empty ID"] ? "" : "ADM-014",
      learner: "Namatovu Grace",
      phone: anomalies["Duplicate Phone"] ? "0772-419-802" : "+256772419802",
      enrolled: anomalies["Mixed Date Formats"] ? "14/02/2025" : "2025-02-14",
    },
    {
      row: 15,
      id: anomalies["Empty ID"] ? "pending" : "ADM-014-DUP",
      learner: "Namatovu G.",
      phone: anomalies["Duplicate Phone"] ? "+256 772 419802" : "+256701884210",
      enrolled: anomalies["Mixed Date Formats"] ? "14-Feb-25" : "2025-02-14",
    },
    {
      row: 16,
      id: "ADM-016",
      learner: "Okello Daniel",
      phone: "0752 901 334",
      enrolled: anomalies["Mixed Date Formats"] ? "45702" : "2025-02-14",
    },
  ];

  const cleanRecords = [
    {
      id: "8b4e19c2-7a11-4d90-9a14",
      admission_no: "ADM-014",
      full_name: "Namatovu Grace",
      guardian_phone: "+256772419802",
      enrolled_at: "2025-02-14T00:00:00Z",
      status: anomalies["Duplicate Phone"] ? "MERGED_ROWS_14_15" : "VERIFIED",
    },
    ...(!anomalies["Duplicate Phone"]
      ? [
          {
            id: "4c10a8b3-2f98-4a12-8b01",
            admission_no: "ADM-015",
            full_name: "Namatovu G.",
            guardian_phone: "+256701884210",
            enrolled_at: "2025-02-14T00:00:00Z",
            status: "VERIFIED",
          },
        ]
      : []),
    {
      id: "9d72f10a-5e31-4c22-b440",
      admission_no: "ADM-016",
      full_name: "Okello Daniel",
      guardian_phone: "+256752901334",
      enrolled_at: "2025-02-14T00:00:00Z",
      status: "VERIFIED",
    },
  ];

  return (
    <div
      ref={containerRef}
      {...hoverHandlers}
      className="rounded-3xl bg-white border border-[rgba(18,19,23,0.09)] shadow-sm overflow-hidden"
    >
      {/* Header Chrome */}
      <div className="px-5 md:px-7 py-4 bg-[#121317] text-white flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 text-xs font-medium">
          <FileSpreadsheet size={15} className="text-[#CD5E33]" />
          <span>Legacy Excel &rarr; Normalized PostgreSQL Diff Cleaner</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="font-['JetBrains_Mono'] text-[11px] text-[#A1A6B3]">
            Validation Pass #{passCount} · Checksum Safe
          </span>
          <button
            type="button"
            onClick={toggleAutoPlay}
            aria-label={isAutoPlaying ? "Pause migration tour" : "Resume migration tour"}
            className="px-2.5 py-0.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 font-['JetBrains_Mono'] text-[10px] uppercase inline-flex items-center gap-1 text-white"
          >
            {isAutoPlaying ? <Pause size={10} className="text-emerald-400" /> : <Play size={10} className="text-[#F4A282]" />}
            <span>{isAutoPlaying ? "Live" : "Paused"}</span>
          </button>
        </div>
      </div>

      {/* Anomaly Toggles + Action */}
      <div className="px-5 md:px-7 py-4 bg-[#F8F9FC] border-b border-[rgba(18,19,23,0.08)] flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-['JetBrains_Mono'] text-[10.5px] uppercase tracking-[0.12em] text-[#6B7280] mr-1">
            RAW ANOMALIES:
          </span>
          {(Object.keys(ANOMALY_INFO) as AnomalyKey[]).map((key) => {
            const active = anomalies[key];
            return (
              <button
                key={key}
                type="button"
                onClick={() => toggleAnomaly(key)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium inline-flex items-center gap-1.5 border transition-colors ${
                  active
                    ? "bg-[#FAF6F3] border-[rgba(205,94,51,0.4)] text-[#B54D25]"
                    : "bg-white border-[rgba(18,19,23,0.1)] text-[#45474D]"
                }`}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    active ? "bg-[#CD5E33]" : "bg-[#9CA3AF]"
                  }`}
                />
                <span>{key}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleResetAll}
            className="px-3 py-1.5 rounded-full bg-white border border-[rgba(18,19,23,0.12)] hover:border-[#121317] text-[#45474D] text-xs font-medium inline-flex items-center gap-1.5"
          >
            <RotateCcw size={12} />
            <span>Inject All</span>
          </button>
          <button
            type="button"
            onClick={handleRunValidation}
            className="px-4 py-1.5 rounded-full bg-[#121317] hover:bg-[#2F3034] text-white text-xs font-medium inline-flex items-center gap-1.5 transition-colors"
          >
            <Play size={12} className="text-[#CD5E33]" />
            <span>Run Validation Pass</span>
          </button>
        </div>
      </div>

      <div className="p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left: Raw Messy Spreadsheet Rows */}
        <div className="lg:col-span-5 rounded-2xl bg-[#FAF6F3] border border-[rgba(205,94,51,0.22)] p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="font-['JetBrains_Mono'] text-[10.5px] uppercase tracking-[0.14em] text-[#B54D25] inline-flex items-center gap-1.5">
                <AlertTriangle size={13} />
                MESSY EXCEL INPUT (BEFORE)
              </span>
              <span className="font-['JetBrains_Mono'] text-[10px] text-[#6B7280]">
                {activeAnomalies.length} active anomalies
              </span>
            </div>

            <div className="space-y-2.5">
              {messyRows.map((r) => (
                <div
                  key={r.row}
                  className="rounded-xl bg-white border border-[rgba(18,19,23,0.08)] p-3 font-['JetBrains_Mono'] text-[11px] space-y-1"
                >
                  <div className="flex items-center justify-between text-[#6B7280]">
                    <span>row #{r.row}</span>
                    <span className={!r.id || r.id === "pending" ? "text-[#CD5E33] font-semibold" : ""}>
                      id: {r.id ? `"${r.id}"` : "<EMPTY>"}
                    </span>
                  </div>
                  <div className="text-[#121317] font-medium">{r.learner}</div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[#45474D]">
                    <span>phone: {r.phone}</span>
                    <span>date: {r.enrolled}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-[rgba(205,94,51,0.18)] space-y-1.5">
            {activeAnomalies.length === 0 ? (
              <p className="font-['JetBrains_Mono'] text-[11px] text-[#45474D]">
                No anomalies toggled — rows already follow canonical format.
              </p>
            ) : (
              activeAnomalies.map((k) => (
                <div key={k} className="font-['JetBrains_Mono'] text-[10.5px] text-[#45474D]">
                  <span className="text-[#B54D25] font-semibold">{k}:</span> {ANOMALY_INFO[k].rule}
                </div>
              ))
            )}
          </div>
        </div>

        {/* Middle Arrow on Desktop */}
        <div className="hidden lg:flex lg:col-span-1 items-center justify-center">
          <div className="w-9 h-9 rounded-xl bg-[#121317] text-white ring-1 ring-inset ring-white/10 flex items-center justify-center">
            <ArrowRight size={16} className="text-[#CD5E33]" />
          </div>
        </div>

        {/* Right: Normalized PostgreSQL Output */}
        <div className="lg:col-span-6 rounded-2xl bg-[#F8F9FC] border border-[rgba(18,19,23,0.08)] p-5 flex flex-col justify-between">
          {!validated ? (
            <div className="h-full min-h-[260px] flex flex-col items-center justify-center text-center p-6">
              <div className="w-11 h-11 rounded-xl bg-[#FAF6F3] border border-[rgba(205,94,51,0.3)] flex items-center justify-center mb-3">
                <AlertTriangle size={18} className="text-[#CD5E33]" />
              </div>
              <p className="text-sm font-medium text-[#121317] mb-1">
                Input configuration updated
              </p>
              <p className="text-xs text-[#45474D] max-w-xs mb-4">
                Click &ldquo;Run Validation Pass&rdquo; to execute deduplication, E.164 phone cleanup, and ISO-8601 date casting.
              </p>
              <button
                type="button"
                onClick={handleRunValidation}
                className="px-4 py-2 rounded-full bg-[#CD5E33] hover:bg-[#B54D25] text-white text-xs font-medium inline-flex items-center gap-1.5"
              >
                <Play size={12} />
                <span>Run Validation Pass</span>
              </button>
            </div>
          ) : (
            <>
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="font-['JetBrains_Mono'] text-[10.5px] uppercase tracking-[0.14em] text-emerald-700 inline-flex items-center gap-1.5">
                    <CheckCircle2 size={13} />
                    CANONICAL POSTGRESQL RECORDS (AFTER)
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-white border border-[rgba(18,19,23,0.08)] font-['JetBrains_Mono'] text-[10px] text-[#121317]">
                    {cleanRecords.length} clean rows · 0 constraint errors
                  </span>
                </div>

                <div className="space-y-2.5">
                  {cleanRecords.map((rec) => (
                    <div
                      key={rec.id}
                      className="rounded-xl bg-[#121317] text-[#F8F9FC] p-3.5 font-['JetBrains_Mono'] text-[11px] space-y-1.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-[#F4A282] font-semibold">
                          {rec.admission_no} · {rec.full_name}
                        </span>
                        <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px]">
                          {rec.status}
                        </span>
                      </div>
                      <div className="text-[#A1A6B3]">uuid: {rec.id}</div>
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[#E5E7EB]">
                        <span>guardian_phone: {rec.guardian_phone}</span>
                        <span>enrolled_at: {rec.enrolled_at}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-[rgba(18,19,23,0.08)] flex flex-wrap items-center justify-between gap-2 font-['JetBrains_Mono'] text-[10.5px] text-[#45474D]">
                <span>Constraints: NOT NULL · UNIQUE(admission_no) · CHECK(E.164)</span>
                <span className="text-[#CD5E33] font-medium">Ready for COPY / INSERT</span>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * 3. CloudDevopsWidget
 * Interactive backup snapshot timeline, SSL check, & zero-downtime cutover
 * ==========================================================================*/

type CutoverStage = "Staging" | "Health Check" | "Live Cutover";

interface SnapshotItem {
  id: string;
  label: string;
  timestamp: string;
  size: string;
  walRange: string;
  checksum: string;
  restoreTarget: string;
}

const SNAPSHOTS: SnapshotItem[] = [
  {
    id: "snap-01",
    label: "Nightly Base Snapshot",
    timestamp: "02:00 EAT",
    size: "42.8 MB",
    walRange: "WAL LSN 0/1A4F800",
    checksum: "sha256:9f41...8e2c",
    restoreTarget: "Full cluster recovery in < 4 min",
  },
  {
    id: "snap-02",
    label: "Pre-Migration Checkpoint",
    timestamp: "09:15 EAT",
    size: "43.1 MB",
    walRange: "WAL LSN 0/1A53C20",
    checksum: "sha256:3c7b...19a4",
    restoreTarget: "Point-in-time rollback before DDL change",
  },
  {
    id: "snap-03",
    label: "Continuous WAL Stream",
    timestamp: "Latest (Live)",
    size: "Incremental",
    walRange: "WAL LSN 0/1A549E8",
    checksum: "sha256:7d12...f05b",
    restoreTarget: "1-second RPO continuous archive",
  },
];

const CUTOVER_STAGES: Record<
  CutoverStage,
  {
    badge: string;
    summary: string;
    checks: { label: string; state: string }[];
    trafficSplit: string;
  }
> = {
  Staging: {
    badge: "STAGE 01 · SHADOW ENVIRONMENT",
    summary: "Schema migrations and seed validation run on an isolated staging branch before production sees a single change.",
    checks: [
      { label: "DDL Migration Dry-Run", state: "PASSED" },
      { label: "Row Count Parity Check", state: "SYNCED" },
      { label: "Production Traffic Impact", state: "0% (ISOLATED)" },
    ],
    trafficSplit: "100% Legacy Primary · 0% New Cluster",
  },
  "Health Check": {
    badge: "STAGE 02 · PRE-CUTOVER VERIFICATION",
    summary: "Read replicas, connection pools, SSL handshakes, and RLS policies are probed under synthetic queries prior to switch.",
    checks: [
      { label: "pgBouncer Pool Readiness", state: "25/25 READY" },
      { label: "RLS Policy Smoke Suite", state: "ALL PASSED" },
      { label: "SSL/TLS Cipher & Latency", state: "TLS 1.3 · OK" },
    ],
    trafficSplit: "Dual-Write Shadow · Verification Active",
  },
  "Live Cutover": {
    badge: "STAGE 03 · ZERO-DOWNTIME SWITCH",
    summary: "DNS / connection string swaps atomically with active WAL backup protection and instant rollback target preserved.",
    checks: [
      { label: "Atomic Endpoint Cutover", state: "LIVE (0ms DROP)" },
      { label: "Rollback Snapshot Armed", state: "snap-02 READY" },
      { label: "Continuous Error Rate", state: "0.00% ERRORS" },
    ],
    trafficSplit: "100% New Production · Instant Rollback Ready",
  },
};

export function CloudDevopsWidget() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedSnapId, setSelectedSnapId] = useState<string>("snap-02");
  const [sslCheckedAt, setSslCheckedAt] = useState<string>("Verified · TLS 1.3 Active");
  const [sslVerifying, setSslVerifying] = useState<boolean>(false);
  const [cutoverStage, setCutoverStage] = useState<CutoverStage>("Health Check");
  const beatRef = useRef(0);

  const { isAutoPlaying, pause, toggleAutoPlay, hoverHandlers } = useAutoShowcase({
    containerRef,
    firstDelayMs: 1750,
    intervalMs: 4300,
    onTick: () => {
      const stages = Object.keys(CUTOVER_STAGES) as CutoverStage[];
      beatRef.current = (beatRef.current + 1) % stages.length;
      setCutoverStage(stages[beatRef.current]);
      setSelectedSnapId(SNAPSHOTS[beatRef.current % SNAPSHOTS.length].id);
    },
  });

  const activeSnap = SNAPSHOTS.find((s) => s.id === selectedSnapId) ?? SNAPSHOTS[0];
  const stageData = CUTOVER_STAGES[cutoverStage];

  const handleSslRecheck = () => {
    pause();
    setSslVerifying(true);
    setTimeout(() => {
      setSslVerifying(false);
      setSslCheckedAt("Verified just now · TLS 1.3 + HSTS Enforced");
    }, 280);
  };

  return (
    <div
      ref={containerRef}
      {...hoverHandlers}
      className="rounded-3xl bg-white border border-[rgba(18,19,23,0.09)] shadow-sm overflow-hidden"
    >
      {/* Header Chrome */}
      <div className="px-5 md:px-7 py-4 bg-[#121317] text-white flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 text-xs font-medium">
          <Server size={15} className="text-[#CD5E33]" />
          <span>Cloud Resilience, Automated Backups &amp; Cutover Control</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 font-['JetBrains_Mono'] text-[11px] text-emerald-300">
            <Activity size={12} />
            SSL &amp; PITR Backups Armed
          </span>
          <button
            type="button"
            onClick={toggleAutoPlay}
            aria-label={isAutoPlaying ? "Pause cloud resilience tour" : "Resume cloud resilience tour"}
            className="px-2.5 py-1 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 font-['JetBrains_Mono'] text-[10px] uppercase inline-flex items-center gap-1 text-white"
          >
            {isAutoPlaying ? <Pause size={10} className="text-emerald-400" /> : <Play size={10} className="text-[#F4A282]" />}
            <span>{isAutoPlaying ? "Live" : "Paused"}</span>
          </button>
        </div>
      </div>

      <div className="p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Automated Backup Snapshot Timeline + SSL Certificate Check */}
        <div className="lg:col-span-6 space-y-5">
          <div className="rounded-2xl bg-[#F8F9FC] border border-[rgba(18,19,23,0.08)] p-5">
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="font-['JetBrains_Mono'] text-[10.5px] uppercase tracking-[0.14em] text-[#6B7280] inline-flex items-center gap-1.5">
                <HardDrive size={13} className="text-[#CD5E33]" />
                AUTOMATED BACKUP SNAPSHOT TIMELINE
              </span>
              <span className="font-['JetBrains_Mono'] text-[10px] text-[#45474D]">
                Click snapshot to inspect
              </span>
            </div>

            <div className="space-y-2 mb-4">
              {SNAPSHOTS.map((snap) => {
                const active = snap.id === selectedSnapId;
                return (
                  <button
                    key={snap.id}
                    type="button"
                    onClick={() => setSelectedSnapId(snap.id)}
                    className={`w-full p-3 rounded-xl border text-left flex items-center justify-between gap-3 transition-colors ${
                      active
                        ? "bg-[#121317] text-white border-[#121317]"
                        : "bg-white text-[#121317] border-[rgba(18,19,23,0.08)] hover:border-[#121317]"
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <Clock
                        size={14}
                        className={active ? "text-[#CD5E33]" : "text-[#6B7280]"}
                      />
                      <div>
                        <div className="text-xs font-medium">{snap.label}</div>
                        <div
                          className={`font-['JetBrains_Mono'] text-[10px] ${
                            active ? "text-[#A1A6B3]" : "text-[#6B7280]"
                          }`}
                        >
                          {snap.walRange}
                        </div>
                      </div>
                    </div>
                    <span
                      className={`font-['JetBrains_Mono'] text-[11px] ${
                        active ? "text-[#F4A282]" : "text-[#45474D]"
                      }`}
                    >
                      {snap.timestamp}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="rounded-xl bg-white border border-[rgba(18,19,23,0.08)] p-3.5 font-['JetBrains_Mono'] text-[11px] space-y-1">
              <div className="flex items-center justify-between text-[#121317]">
                <span>Size: {activeSnap.size}</span>
                <span className="text-[#CD5E33]">{activeSnap.checksum}</span>
              </div>
              <div className="text-[#45474D]">Restore SLA: {activeSnap.restoreTarget}</div>
            </div>
          </div>

          {/* SSL Certificate Status Check */}
          <div className="rounded-2xl bg-[#FAF6F3] border border-[rgba(205,94,51,0.22)] p-5">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
              <div className="flex items-center gap-2">
                <Lock size={15} className="text-[#CD5E33]" />
                <span className="font-['JetBrains_Mono'] text-[11px] font-semibold uppercase tracking-[0.12em] text-[#121317]">
                  SSL / TLS CERTIFICATE CHECK
                </span>
              </div>
              <button
                type="button"
                onClick={handleSslRecheck}
                className="px-3 py-1 rounded-full bg-white border border-[rgba(18,19,23,0.12)] hover:border-[#121317] text-[#121317] text-xs font-medium inline-flex items-center gap-1.5 transition-colors"
              >
                <RefreshCw size={12} className={sslVerifying ? "animate-spin text-[#CD5E33]" : ""} />
                <span>{sslVerifying ? "Checking..." : "Verify SSL"}</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 font-['JetBrains_Mono'] text-[11px]">
              <div className="rounded-xl bg-white border border-[rgba(18,19,23,0.07)] p-3">
                <div className="text-[#6B7280] text-[10px]">TRANSPORT ENCRYPTION</div>
                <div className="text-[#121317] font-medium mt-0.5">{sslCheckedAt}</div>
              </div>
              <div className="rounded-xl bg-white border border-[rgba(18,19,23,0.07)] p-3">
                <div className="text-[#6B7280] text-[10px]">DB CONNECTION MODE</div>
                <div className="text-emerald-700 font-medium mt-0.5">
                  sslmode=verify-full · Auto-Renew
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Zero-Downtime Migration Toggle */}
        <div className="lg:col-span-6 rounded-2xl bg-[#F8F9FC] border border-[rgba(18,19,23,0.08)] p-5 md:p-6 flex flex-col justify-between">
          <div>
            <div className="font-['JetBrains_Mono'] text-[10.5px] uppercase tracking-[0.14em] text-[#6B7280] mb-3">
              ZERO-DOWNTIME MIGRATION PIPELINE
            </div>

            {/* 3-Step Stage Selector */}
            <div className="grid grid-cols-3 gap-2 mb-5">
              {(["Staging", "Health Check", "Live Cutover"] as CutoverStage[]).map(
                (stage, idx) => {
                  const active = cutoverStage === stage;
                  return (
                    <button
                      key={stage}
                      type="button"
                      onClick={() => setCutoverStage(stage)}
                      className={`p-2.5 rounded-xl border text-left transition-colors ${
                        active
                          ? "bg-[#121317] text-white border-[#121317]"
                          : "bg-white text-[#45474D] border-[rgba(18,19,23,0.08)] hover:border-[#121317]"
                      }`}
                    >
                      <div
                        className={`font-['JetBrains_Mono'] text-[10px] ${
                          active ? "text-[#F4A282]" : "text-[#CD5E33]"
                        }`}
                      >
                        0{idx + 1}
                      </div>
                      <div className="text-xs font-medium mt-0.5">{stage}</div>
                    </button>
                  );
                }
              )}
            </div>

            {/* Stage Telemetry Card */}
            <div className="rounded-2xl bg-white border border-[rgba(18,19,23,0.08)] p-5 space-y-4">
              <div>
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#FAF6F3] border border-[rgba(205,94,51,0.2)] font-['JetBrains_Mono'] text-[10px] font-medium text-[#B54D25] mb-2">
                  {stageData.badge}
                </span>
                <p className="text-sm text-[#45474D] leading-relaxed">{stageData.summary}</p>
              </div>

              <div className="space-y-2">
                {stageData.checks.map((chk) => (
                  <div
                    key={chk.label}
                    className="px-3.5 py-2.5 rounded-xl bg-[#F8F9FC] border border-[rgba(18,19,23,0.06)] flex items-center justify-between gap-2"
                  >
                    <span className="text-xs font-medium text-[#121317] inline-flex items-center gap-2">
                      <ShieldCheck size={14} className="text-[#CD5E33]" />
                      {chk.label}
                    </span>
                    <span className="font-['JetBrains_Mono'] text-[11px] font-semibold text-emerald-700">
                      {chk.state}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-[rgba(18,19,23,0.08)] flex flex-wrap items-center justify-between gap-2 font-['JetBrains_Mono'] text-[11px]">
            <span className="text-[#6B7280]">ROUTING STATE:</span>
            <span className="text-[#121317] font-medium">{stageData.trafficSplit}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
