import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  AlertTriangle,
  ArrowRight,
  Bot,
  CheckCircle2,
  ChevronRight,
  Clock,
  Database,
  EyeOff,
  FileCheck2,
  Lock,
  MessageSquare,
  Play,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Terminal,
  UserCheck,
} from "lucide-react";
import { CTASection } from "../../components/CTASection";
import { HeroAtmosphere } from "../../components/shared/HeroAtmosphere";

type TriggerId = "whatsapp_enquiry" | "momo_discrepancy" | "sql_cohort";

interface GovernancePolicies {
  readOnlySqlGuard: boolean;
  piiRedaction: boolean;
  humanGateBeforeSend: boolean;
}

interface TraceNodeSpec {
  id: string;
  stage: string;
  title: string;
  latencyMs: number;
  detail: (policies: GovernancePolicies) => string;
  statusLabel: (policies: GovernancePolicies) => string;
  statusTone: (policies: GovernancePolicies) => "emerald" | "amber" | "accent";
}

interface TriggerSpec {
  id: TriggerId;
  label: string;
  channel: string;
  shortDesc: string;
  icon: typeof MessageSquare;
  sampleEvent: string;
  nodes: [TraceNodeSpec, TraceNodeSpec, TraceNodeSpec, TraceNodeSpec];
  buildPayload: (policies: GovernancePolicies, activeNodeCount: number) => Record<string, unknown>;
}

interface ReviewItem {
  id: string;
  triggerId: TriggerId;
  triggerLabel: string;
  title: string;
  summary: string;
  proposedAction: string;
  confidence: number;
  riskFlag: string;
  timestamp: string;
}

interface AuditLogEntry extends ReviewItem {
  decision: "Approve & Dispatch" | "Escalate to Founder";
  decidedAt: string;
  policySnapshot: GovernancePolicies;
}

const TRIGGERS: Record<TriggerId, TriggerSpec> = {
  whatsapp_enquiry: {
    id: "whatsapp_enquiry",
    label: "Inbound WhatsApp School Enquiry",
    channel: "WhatsApp Business Webhook",
    shortDesc: "Parent asks about S.1 admissions & term fee schedule in Mukono.",
    icon: MessageSquare,
    sampleEvent:
      "\"Hello, I'm asking about S.1 boarding fees for Term 2 and whether MTN MoMo school pay is open for Mukono campus?\"",
    nodes: [
      {
        id: "ingest",
        stage: "01",
        title: "Ingest",
        latencyMs: 14,
        detail: (p) =>
          p.piiRedaction
            ? "Normalized inbound webhook; masked +256 772 *** 419 & parent surname before LLM."
            : "Normalized inbound webhook; raw synthetic sender +256 772 618 419 retained in trace.",
        statusLabel: (p) => (p.piiRedaction ? "PII REDACTED" : "RAW PREVIEW"),
        statusTone: (p) => (p.piiRedaction ? "emerald" : "amber"),
      },
      {
        id: "ground",
        stage: "02",
        title: "RAG/SQL Ground",
        latencyMs: 38,
        detail: (p) =>
          p.readOnlySqlGuard
            ? "Queried verified Term 2 prospectus + SELECT-only admissions_slots_vw (14 open seats)."
            : "Queried Term 2 prospectus; SQL guard simulated OFF (write barrier still enforced in prod).",
        statusLabel: (p) => (p.readOnlySqlGuard ? "RO-SQL GROUNDED" : "GUARD BYPASSED"),
        statusTone: (p) => (p.readOnlySqlGuard ? "emerald" : "amber"),
      },
      {
        id: "tool",
        stage: "03",
        title: "Tool Call",
        latencyMs: 52,
        detail: () =>
          "Called draft_admissions_reply() with approved UGX fee schedule & MoMo merchant code.",
        statusLabel: () => "SCHEMA VALID",
        statusTone: () => "emerald",
      },
      {
        id: "gate",
        stage: "04",
        title: "Human Gate",
        latencyMs: 0,
        detail: (p) =>
          p.humanGateBeforeSend
            ? "Held outbound WhatsApp reply in Pending Queue for Admissions Officer approval."
            : "Policy switch off: sandbox marks reply auto-flagged for post-send founder audit.",
        statusLabel: (p) => (p.humanGateBeforeSend ? "HELD FOR REVIEW" : "AUTO-FLAGGED"),
        statusTone: (p) => (p.humanGateBeforeSend ? "accent" : "amber"),
      },
    ],
    buildPayload: (p, activeNodeCount) => ({
      workflow_id: "aura_whatsapp_school_enquiry_beta",
      release_stage: "BETA",
      trace_progress: `${activeNodeCount}/4 nodes executed`,
      governance_policies: {
        read_only_sql_guard: p.readOnlySqlGuard,
        pii_redaction: p.piiRedaction,
        human_gate_before_send: p.humanGateBeforeSend,
      },
      ingested_contact: {
        phone: p.piiRedaction ? "+256 772 *** 419" : "+256 772 618 419",
        parent_name: p.piiRedaction ? "[REDACTED_PERSON]" : "Ssemakula Sarah",
        campus: "Mukono Boarding",
      },
      grounded_records: {
        sql_mode: p.readOnlySqlGuard ? "SELECT_ONLY_VIEW" : "UNRESTRICTED_SIM_WARNING",
        view_name: "admissions_slots_vw",
        s1_boarding_seats_available: 14,
        payment_rails: ["MTN MoMo SchoolPay", "Airtel Money", "Card"],
      },
      outbound_status: p.humanGateBeforeSend
        ? "QUEUED_PENDING_HUMAN_GATE"
        : "SANDBOX_WARNING_NO_GATE",
    }),
  },
  momo_discrepancy: {
    id: "momo_discrepancy",
    label: "MoMo Receipt Match Discrepancy",
    channel: "MTN MoMo / Airtel SMS Stream",
    shortDesc: "Payment ref matches student ID but UGX figure is short by UGX 45,000.",
    icon: FileCheck2,
    sampleEvent:
      "MTN MoMo Ref MM-8842109: UGX 405,000 received vs INV-2026-812 balance of UGX 450,000.",
    nodes: [
      {
        id: "ingest",
        stage: "01",
        title: "Ingest",
        latencyMs: 11,
        detail: (p) =>
          p.piiRedaction
            ? "Parsed MoMo SMS payload; masked payer MSISDN +256 782 *** 904."
            : "Parsed MoMo SMS payload; unmasked payer MSISDN +256 782 411 904 visible.",
        statusLabel: (p) => (p.piiRedaction ? "PII REDACTED" : "RAW PREVIEW"),
        statusTone: (p) => (p.piiRedaction ? "emerald" : "amber"),
      },
      {
        id: "ground",
        stage: "02",
        title: "RAG/SQL Ground",
        latencyMs: 44,
        detail: (p) =>
          p.readOnlySqlGuard
            ? "Read-only lookup on bursar_invoices_vw found INV-2026-812 (UGX 450,000 due)."
            : "Simulated SQL guard disabled — ledger mutations still blocked by DB role in prod.",
        statusLabel: (p) => (p.readOnlySqlGuard ? "RO-SQL MATCH" : "GUARD BYPASSED"),
        statusTone: (p) => (p.readOnlySqlGuard ? "emerald" : "amber"),
      },
      {
        id: "tool",
        stage: "03",
        title: "Tool Call",
        latencyMs: 29,
        detail: () =>
          "Flagged -UGX 45,000 delta via stage_reconciliation_exception(); auto-post blocked.",
        statusLabel: () => "DELTA FLAGGED",
        statusTone: () => "accent",
      },
      {
        id: "gate",
        stage: "04",
        title: "Human Gate",
        latencyMs: 0,
        detail: (p) =>
          p.humanGateBeforeSend
            ? "Blocked automatic ledger credit; awaiting Bursar or Founder decision."
            : "Policy switch off: exception remains logged with mandatory discrepancy alert.",
        statusLabel: (p) => (p.humanGateBeforeSend ? "LEDGER LOCKED" : "ALERT LOGGED"),
        statusTone: () => "accent",
      },
    ],
    buildPayload: (p, activeNodeCount) => ({
      workflow_id: "aura_momo_reconciliation_beta",
      release_stage: "BETA",
      trace_progress: `${activeNodeCount}/4 nodes executed`,
      governance_policies: {
        read_only_sql_guard: p.readOnlySqlGuard,
        pii_redaction: p.piiRedaction,
        human_gate_before_send: p.humanGateBeforeSend,
      },
      payment_event: {
        rail: "MTN_MOMO_UG",
        txn_ref: "MM-8842109",
        payer_msisdn: p.piiRedaction ? "+256 782 *** 904" : "+256 782 411 904",
        received_ugx: 405000,
      },
      ledger_match: {
        invoice_id: "INV-2026-812",
        expected_ugx: 450000,
        discrepancy_ugx: -45000,
        sql_guard_active: p.readOnlySqlGuard,
        auto_write_permitted: false,
      },
      gate_requirement: p.humanGateBeforeSend ? "BURSAR_OR_FOUNDER_SIGN_OFF" : "AUDIT_ALERT_ONLY",
    }),
  },
  sql_cohort: {
    id: "sql_cohort",
    label: "Read-Only SQL Cohort Summary",
    channel: "Leadership Control Desk",
    shortDesc: "Principal requests Term 2 marks completion & attendance across 19 cohorts.",
    icon: Database,
    sampleEvent:
      "\"Show unsubmitted Term 2 assessment cohorts and average attendance across Kampala & Mukono streams.\"",
    nodes: [
      {
        id: "ingest",
        stage: "01",
        title: "Ingest",
        latencyMs: 9,
        detail: (p) =>
          p.piiRedaction
            ? "Verified Principal session token; stripped individual learner names from query context."
            : "Verified Principal session token; learner identifiers permitted in local sandbox.",
        statusLabel: (p) => (p.piiRedaction ? "AGGREGATE ONLY" : "IDs VISIBLE"),
        statusTone: (p) => (p.piiRedaction ? "emerald" : "amber"),
      },
      {
        id: "ground",
        stage: "02",
        title: "RAG/SQL Ground",
        latencyMs: 27,
        detail: (p) =>
          p.readOnlySqlGuard
            ? "Bound prompt strictly to cohort_marks_summary_vw & attendance_rollup_vw (SELECT only)."
            : "SQL Guard toggled off in sandbox: showing warning for non-whitelisted schema access.",
        statusLabel: (p) => (p.readOnlySqlGuard ? "VIEW WHITELISTED" : "GUARD OFF"),
        statusTone: (p) => (p.readOnlySqlGuard ? "emerald" : "amber"),
      },
      {
        id: "tool",
        stage: "03",
        title: "Tool Call",
        latencyMs: 41,
        detail: () =>
          "Executed parameterized read-only SQL query across 207 learners & 19 cohorts (0 DML ops).",
        statusLabel: () => "0 DML · 41ms",
        statusTone: () => "emerald",
      },
      {
        id: "gate",
        stage: "04",
        title: "Human Gate",
        latencyMs: 0,
        detail: (p) =>
          p.humanGateBeforeSend
            ? "Staged parent/staff digest summary for Principal review before WhatsApp broadcast."
            : "Read-only summary displayed in dashboard; outbound broadcast still requires opt-in.",
        statusLabel: (p) => (p.humanGateBeforeSend ? "GATED DIGEST" : "INTERNAL VIEW"),
        statusTone: (p) => (p.humanGateBeforeSend ? "accent" : "emerald"),
      },
    ],
    buildPayload: (p, activeNodeCount) => ({
      workflow_id: "aura_sql_cohort_summary_beta",
      release_stage: "BETA",
      trace_progress: `${activeNodeCount}/4 nodes executed`,
      governance_policies: {
        read_only_sql_guard: p.readOnlySqlGuard,
        pii_redaction: p.piiRedaction,
        human_gate_before_send: p.humanGateBeforeSend,
      },
      database_boundary: {
        postgres_role: p.readOnlySqlGuard ? "ro_aura_reporting" : "sandbox_unrestricted_sim",
        allowed_statement: p.readOnlySqlGuard ? "SELECT_ONLY" : "SIMULATED_WARNING",
        dml_blocked: true,
        view: "cohort_marks_summary_vw",
      },
      cohort_result: {
        learners_counted: 207,
        cohorts_total: 19,
        cohorts_submitted: 17,
        pending_cohorts: ["S.3 East", "S.4 Science"],
        attendance_avg_pct: 94.2,
        student_names_returned: p.piiRedaction ? 0 : 2,
      },
    }),
  },
};

const INITIAL_PENDING_QUEUE: ReviewItem[] = [
  {
    id: "REV-401",
    triggerId: "whatsapp_enquiry",
    triggerLabel: "Inbound WhatsApp School Enquiry",
    title: "Approve Term 2 Fee & S.1 Slot Reply",
    summary: "Parent in Mukono requesting S.1 boarding fee breakdown and MTN MoMo SchoolPay details.",
    proposedAction: "Send grounded fee sheet PDF + SchoolPay merchant instructions via WhatsApp.",
    confidence: 0.94,
    riskFlag: "PII masked · Verified pricing table",
    timestamp: "10:18 EAT",
  },
  {
    id: "REV-402",
    triggerId: "momo_discrepancy",
    triggerLabel: "MoMo Receipt Match Discrepancy",
    title: "Resolve UGX 45,000 Shortfall on INV-2026-812",
    summary: "Ref MM-8842109 cleared UGX 405,000 against UGX 450,000 open invoice balance.",
    proposedAction: "Post partial settlement receipt & issue polite balance reminder or escalate.",
    confidence: 0.78,
    riskFlag: "Amount mismatch (-UGX 45,000)",
    timestamp: "10:24 EAT",
  },
  {
    id: "REV-403",
    triggerId: "sql_cohort",
    triggerLabel: "Read-Only SQL Cohort Summary",
    title: "Send Pending Marks Reminder to 2 Cohort Leads",
    summary: "Read-only SQL identified S.3 East & S.4 Science pending Term 2 submission (17/19 ready).",
    proposedAction: "Dispatch structured staff reminder to 2 cohort teachers before 16:00 EAT cutoff.",
    confidence: 0.97,
    riskFlag: "Read-only SQL · 0 PII exposed",
    timestamp: "10:29 EAT",
  },
];

export function AuraAIControlTowerDemo() {
  const reduceMotion = useReducedMotion();
  const [selectedTrigger, setSelectedTrigger] = useState<TriggerId>("whatsapp_enquiry");
  const [policies, setPolicies] = useState<GovernancePolicies>({
    readOnlySqlGuard: true,
    piiRedaction: true,
    humanGateBeforeSend: true,
  });

  const [activeNodeCount, setActiveNodeCount] = useState<number>(4);
  const [isTracing, setIsTracing] = useState<boolean>(false);
  const [inspectedNodeIndex, setInspectedNodeIndex] = useState<number>(3);
  const [pendingQueue, setPendingQueue] = useState<ReviewItem[]>(INITIAL_PENDING_QUEUE);
  const [auditLog, setAuditLog] = useState<AuditLogEntry[]>([]);

  const timersRef = useRef<number[]>([]);

  const clearTraceTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    return () => clearTraceTimers();
  }, []);

  const trigger = TRIGGERS[selectedTrigger];
  const livePayload = trigger.buildPayload(policies, activeNodeCount);

  const handleSelectTrigger = (id: TriggerId) => {
    clearTraceTimers();
    setSelectedTrigger(id);
    setIsTracing(false);
    setActiveNodeCount(4);
    setInspectedNodeIndex(3);
  };

  const handleRunTrace = () => {
    clearTraceTimers();

    if (reduceMotion) {
      setActiveNodeCount(4);
      setInspectedNodeIndex(3);
      setIsTracing(false);
      return;
    }

    setIsTracing(true);
    setActiveNodeCount(1);
    setInspectedNodeIndex(0);

    const t1 = window.setTimeout(() => {
      setActiveNodeCount(2);
      setInspectedNodeIndex(1);
    }, 280);
    const t2 = window.setTimeout(() => {
      setActiveNodeCount(3);
      setInspectedNodeIndex(2);
    }, 560);
    const t3 = window.setTimeout(() => {
      setActiveNodeCount(4);
      setInspectedNodeIndex(3);
      setIsTracing(false);
    }, 840);

    timersRef.current = [t1, t2, t3];
  };

  const handleTogglePolicy = (key: keyof GovernancePolicies) => {
    setPolicies((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleQueueDecision = (
    item: ReviewItem,
    decision: "Approve & Dispatch" | "Escalate to Founder"
  ) => {
    const now = new Date();
    const decidedAt = now.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });

    setPendingQueue((prev) => prev.filter((q) => q.id !== item.id));
    setAuditLog((prev) => [
      {
        ...item,
        decision,
        decidedAt: `${decidedAt} EAT`,
        policySnapshot: { ...policies },
      },
      ...prev,
    ]);
  };

  const handleResetQueue = () => {
    setPendingQueue(INITIAL_PENDING_QUEUE);
    setAuditLog([]);
  };

  const allGuardsActive =
    policies.readOnlySqlGuard && policies.piiRedaction && policies.humanGateBeforeSend;

  return (
    <div className="bg-white text-[#121317]">
      {/* Header & Breadcrumb */}
      <section className="relative overflow-hidden pt-28 md:pt-32 pb-10 md:pb-12">
        <HeroAtmosphere variant="ai" />
        <div className="relative z-10 px-6 md:px-12 max-w-7xl mx-auto">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 text-xs text-[#9CA3AF] mb-6"
        >
          <Link to="/" className="hover:text-[#121317] transition-colors">
            Home
          </Link>
          <ChevronRight size={12} className="opacity-50" />
          <Link to="/#interactive-demos" className="hover:text-[#121317] transition-colors">
            Live Demos
          </Link>
          <ChevronRight size={12} className="opacity-50" />
          <span className="text-[#121317] font-medium">Aura AI Control Tower</span>
        </nav>

        <div className="flex flex-wrap items-center gap-2.5 mb-5">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F8F9FC] border border-[rgba(18,19,23,0.08)] font-['JetBrains_Mono'] text-[11px] font-medium uppercase tracking-[0.14em] text-[#45474D]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#B54D25]" />
            AURA AI · CONTROL TOWER SANDBOX
          </span>
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-[rgba(205,94,51,0.1)] border border-[rgba(205,94,51,0.22)] font-['JetBrains_Mono'] text-[11px] font-semibold uppercase tracking-[0.12em] text-[#B54D25]">
            Beta · Human-Gated
          </span>
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#EFF2F7] text-[12px] font-medium text-[#121317]">
            1–2 week Aura AI Beta sprints
          </span>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <h1 className="text-3xl sm:text-4xl md:text-[50px] font-[450] tracking-[-0.03em] leading-[1.08] text-[#121317] mb-4">
              Aura AI Control Tower &amp; Governance Sandbox
            </h1>
            <p className="text-base md:text-lg text-[#45474D] leading-[1.6]">
              Inspect deterministic multi-step orchestration built by Arch Computing in Kampala &amp; Mukono. Toggle live safety boundaries, replay the 4-node execution trace, and resolve pending items in the human review queue.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              to="/services/aura-ai"
              className="px-5 py-2.5 rounded-full bg-[#F8F9FC] hover:bg-[#EFF2F7] border border-[rgba(18,19,23,0.1)] text-xs font-medium text-[#121317] inline-flex items-center gap-2 transition-colors"
            >
              <span>Aura AI (Beta) Specs</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
        </div>
      </section>

      {/* Full-Screen Interactive AI Control Tower Sandbox */}
      <section className="py-10 md:py-14 bg-[#F8F9FC] border-t border-[rgba(18,19,23,0.08)]">
        <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-6">
          <div className="rounded-3xl bg-[#121317] text-white border border-white/10 shadow-2xl overflow-hidden">
            {/* Top Status Strip */}
            <div className="px-5 md:px-8 py-4 border-b border-white/10 flex flex-wrap items-center justify-between gap-3 bg-[#16181E]">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[rgba(205,94,51,0.18)] border border-[rgba(205,94,51,0.4)] flex items-center justify-center">
                  <Bot size={16} className="text-[#CD5E33]" />
                </div>
                <div>
                  <div className="font-['JetBrains_Mono'] text-xs font-semibold tracking-wider uppercase text-white">
                    AURA AI CONTROL TOWER · BETA
                  </div>
                  <div className="text-[11px] text-[#A1A6B3]">
                    Synthetic Ugandan Ops Simulation · Read-Only SQL &amp; Human Gate Boundaries
                  </div>
                </div>
              </div>

              {/* Live Policy Status Indicators */}
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-['JetBrains_Mono'] text-[10px] font-medium border ${
                    policies.readOnlySqlGuard
                      ? "bg-emerald-500/15 border-emerald-500/35 text-emerald-300"
                      : "bg-amber-500/15 border-amber-500/40 text-amber-300"
                  }`}
                >
                  <Database size={11} />
                  <span>{policies.readOnlySqlGuard ? "SQL: READ-ONLY" : "SQL GUARD: OFF"}</span>
                </span>

                <span
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-['JetBrains_Mono'] text-[10px] font-medium border ${
                    policies.piiRedaction
                      ? "bg-emerald-500/15 border-emerald-500/35 text-emerald-300"
                      : "bg-amber-500/15 border-amber-500/40 text-amber-300"
                  }`}
                >
                  <EyeOff size={11} />
                  <span>{policies.piiRedaction ? "PII: REDACTED" : "PII: RAW PREVIEW"}</span>
                </span>

                <span
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-['JetBrains_Mono'] text-[10px] font-medium border ${
                    policies.humanGateBeforeSend
                      ? "bg-[rgba(205,94,51,0.2)] border-[rgba(205,94,51,0.45)] text-[#F4A282]"
                      : "bg-amber-500/15 border-amber-500/40 text-amber-300"
                  }`}
                >
                  <UserCheck size={11} />
                  <span>
                    {policies.humanGateBeforeSend ? "GATE: HUMAN REQUIRED" : "GATE: AUTO-FLAG"}
                  </span>
                </span>
              </div>
            </div>

            {/* Control Tower Main Grid */}
            <div className="p-5 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-7">
              {/* Left Column: Trigger Selector + Governance Policy Switches + Run Trace */}
              <div className="lg:col-span-5 space-y-6">
                {/* 1. Trigger Selector */}
                <div className="space-y-2.5">
                  <div className="font-['JetBrains_Mono'] text-[10.5px] uppercase tracking-[0.14em] text-[#A1A6B3]">
                    1. SELECT TRIGGER EVENT
                  </div>
                  <div className="space-y-2">
                    {(Object.values(TRIGGERS) as TriggerSpec[]).map((item) => {
                      const active = selectedTrigger === item.id;
                      const Icon = item.icon;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => handleSelectTrigger(item.id)}
                          className={`w-full p-3.5 rounded-2xl border text-left transition-all ${
                            active
                              ? "bg-white text-[#121317] border-white shadow-md"
                              : "bg-[#1A1C23] text-white border-white/10 hover:border-white/25"
                          }`}
                        >
                          <div className="flex items-start gap-3">
                            <div
                              className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${
                                active ? "bg-[rgba(205,94,51,0.12)]" : "bg-white/5"
                              }`}
                            >
                              <Icon
                                size={15}
                                className={active ? "text-[#CD5E33]" : "text-[#F4A282]"}
                              />
                            </div>
                            <div className="min-w-0">
                              <div className="text-sm font-medium leading-snug">{item.label}</div>
                              <div
                                className={`text-[11.5px] mt-0.5 leading-snug ${
                                  active ? "text-[#45474D]" : "text-[#A1A6B3]"
                                }`}
                              >
                                {item.shortDesc}
                              </div>
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Sample Trigger Event Box */}
                <div className="rounded-2xl bg-[#1A1C23] border border-white/10 p-4 space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-['JetBrains_Mono'] text-[10px] uppercase tracking-[0.12em] text-[#F4A282]">
                      INBOUND PAYLOAD · {trigger.channel}
                    </span>
                  </div>
                  <p className="text-xs text-[#E5E7EB] leading-relaxed font-['JetBrains_Mono']">
                    {trigger.sampleEvent}
                  </p>
                </div>

                {/* 2. Live Governance Policy Switches */}
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="font-['JetBrains_Mono'] text-[10.5px] uppercase tracking-[0.14em] text-[#A1A6B3]">
                      2. LIVE GOVERNANCE POLICIES
                    </span>
                    <span className="font-['JetBrains_Mono'] text-[10px] text-emerald-400">
                      {allGuardsActive ? "3/3 ENFORCED" : "CUSTOM OVERRIDE"}
                    </span>
                  </div>

                  <div className="rounded-2xl bg-[#1A1C23] border border-white/10 divide-y divide-white/10">
                    {(
                      [
                        {
                          key: "readOnlySqlGuard",
                          label: "Read-Only SQL Guard",
                          desc: "Restrict DB calls to SELECT views; block writes/DML.",
                        },
                        {
                          key: "piiRedaction",
                          label: "PII Redaction",
                          desc: "Mask phone numbers & names before LLM context assembly.",
                        },
                        {
                          key: "humanGateBeforeSend",
                          label: "Human Gate Before Send",
                          desc: "Hold outbound replies & ledger actions for staff review.",
                        },
                      ] as const
                    ).map((policy) => {
                      const enabled = policies[policy.key];
                      return (
                        <div
                          key={policy.key}
                          className="p-3.5 flex items-center justify-between gap-3"
                        >
                          <div>
                            <div className="text-xs font-medium text-white flex items-center gap-1.5">
                              <span>{policy.label}</span>
                            </div>
                            <div className="text-[11px] text-[#A1A6B3] mt-0.5">{policy.desc}</div>
                          </div>

                          <button
                            type="button"
                            role="switch"
                            aria-checked={enabled}
                            aria-label={policy.label}
                            onClick={() => handleTogglePolicy(policy.key)}
                            className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-all hover:opacity-90 ${
                              enabled ? "bg-[#B54D25]" : "bg-white/20"
                            }`}
                          >
                            <span
                              className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform ${
                                enabled ? "translate-x-5" : "translate-x-0"
                              }`}
                            />
                          </button>
                        </div>
                      );
                    })}
                  </div>

                  {!allGuardsActive && (
                    <div className="rounded-xl bg-amber-500/10 border border-amber-500/30 px-3.5 py-2.5 flex items-start gap-2.5 text-[11.5px] text-amber-200">
                      <ShieldAlert size={15} className="text-amber-300 shrink-0 mt-0.5" />
                      <span>
                        Sandbox override active: in live Arch Computing deployments, Aura AI (Beta) enforces read-only database roles and explicit human sign-off at the infrastructure layer.
                      </span>
                    </div>
                  )}
                </div>

                {/* Run Trace CTA */}
                <button
                  type="button"
                  onClick={handleRunTrace}
                  className="w-full py-3 px-5 rounded-full bg-[#B54D25] hover:bg-[#B54D25] text-white text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors shadow-lg shadow-[#CD5E33]/20"
                >
                  <Play size={15} />
                  <span>{isTracing ? "Tracing 4 Execution Nodes..." : "Run Orchestration Trace"}</span>
                </button>
              </div>

              {/* Right Column: 4-Node Trace + Live JSON Payload */}
              <div className="lg:col-span-7 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="font-['JetBrains_Mono'] text-[10.5px] uppercase tracking-[0.14em] text-[#A1A6B3]">
                    3. ORCHESTRATION EXECUTION TRACE (INGEST → GROUND → TOOL → GATE)
                  </div>
                  <span className="font-['JetBrains_Mono'] text-[10.5px] text-[#F4A282]">
                    {activeNodeCount}/4 NODES COMPLETE
                  </span>
                </div>

                {/* 4-Node Pipeline Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {trigger.nodes.map((node, index) => {
                    const executed = index < activeNodeCount;
                    const isFocused = index === inspectedNodeIndex;
                    const tone = node.statusTone(policies);
                    const toneClasses =
                      tone === "emerald"
                        ? "bg-emerald-500/15 text-emerald-300 border-emerald-500/30"
                        : tone === "accent"
                        ? "bg-[rgba(205,94,51,0.2)] text-[#F4A282] border-[rgba(205,94,51,0.4)]"
                        : "bg-amber-500/15 text-amber-300 border-amber-500/35";

                    return (
                      <motion.button
                        key={`${trigger.id}-${node.id}`}
                        type="button"
                        onClick={() => setInspectedNodeIndex(index)}
                        initial={reduceMotion ? false : { opacity: 0.35, y: 6 }}
                        animate={{
                          opacity: executed ? 1 : 0.32,
                          y: executed ? 0 : 6,
                        }}
                        transition={{ duration: 0.2 }}
                        className={`text-left rounded-2xl p-4 border transition-colors ${
                          isFocused
                            ? "bg-[#1E2028] border-[#CD5E33]/70"
                            : "bg-[#1A1C23] border-white/10 hover:border-white/25"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <span className="font-['JetBrains_Mono'] text-xs font-semibold text-white">
                            {node.stage} · {node.title}
                          </span>
                          <span
                            className={`font-['JetBrains_Mono'] text-[9.5px] px-2 py-0.5 rounded-full border ${toneClasses}`}
                          >
                            {node.statusLabel(policies)}
                          </span>
                        </div>
                        <p className="text-xs text-[#C7CBD6] leading-relaxed">
                          {node.detail(policies)}
                        </p>
                        <div className="mt-2.5 flex items-center justify-between font-['JetBrains_Mono'] text-[10px] text-[#8E94A4]">
                          <span>{executed ? "EXECUTED" : "QUEUED"}</span>
                          <span>{node.latencyMs > 0 ? `${node.latencyMs}ms` : "HUMAN CHECK"}</span>
                        </div>
                      </motion.button>
                    );
                  })}
                </div>

                {/* Live JSON Payload View */}
                <div className="rounded-2xl bg-[#0D0E12] border border-white/10 overflow-hidden">
                  <div className="px-4 py-2.5 border-b border-white/10 flex flex-wrap items-center justify-between gap-2 bg-[#111318]">
                    <div className="inline-flex items-center gap-2 font-['JetBrains_Mono'] text-[10.5px] uppercase tracking-wider text-[#A1A6B3]">
                      <Terminal size={13} className="text-[#CD5E33]" />
                      <span>LIVE AUDITED JSON PAYLOAD</span>
                    </div>
                    <span className="font-['JetBrains_Mono'] text-[10px] text-emerald-400">
                      SCHEMA VALIDATED · ZERO UNBOUNDED WRITES
                    </span>
                  </div>
                  <pre tabIndex={0} className="p-4 md:p-5 font-['JetBrains_Mono'] text-[11.5px] leading-relaxed text-[#E5E7EB] overflow-x-auto max-h-[340px]">
                    {JSON.stringify(livePayload, null, 2)}
                  </pre>
                </div>
              </div>
            </div>

            {/* Bottom Section inside Control Tower: Human Review Queue & Audit Log */}
            <div className="border-t border-white/10 bg-[#15171D] p-5 md:p-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Pending Human Review Queue */}
                <div className="lg:col-span-7 space-y-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <ShieldCheck size={16} className="text-[#CD5E33]" />
                      <h2 className="font-['JetBrains_Mono'] text-xs uppercase tracking-[0.12em] text-white font-semibold">
                        PENDING HUMAN REVIEW QUEUE ({pendingQueue.length})
                      </h2>
                    </div>
                    <span className="text-[11px] text-[#A1A6B3]">
                      Operator sign-off moves items to immutable audit log
                    </span>
                  </div>

                  {pendingQueue.length === 0 ? (
                    <div className="rounded-2xl bg-[#1A1C23] border border-white/10 p-6 text-center space-y-3">
                      <CheckCircle2 size={24} className="text-emerald-400 mx-auto" />
                      <div className="text-sm font-medium text-white">
                        Pending queue cleared
                      </div>
                      <p className="text-xs text-[#A1A6B3] max-w-md mx-auto">
                        Every flagged item has been either approved for dispatch or escalated to the Founder and recorded in the Completed Audit Log.
                      </p>
                      <button
                        type="button"
                        onClick={handleResetQueue}
                        className="px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-xs font-medium text-white inline-flex items-center gap-1.5"
                      >
                        <RotateCcw size={13} />
                        <span>Reset Sandbox Queue</span>
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <AnimatePresence initial={false}>
                        {pendingQueue.map((item) => (
                          <motion.div
                            key={item.id}
                            layout={!reduceMotion}
                            initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, x: 18 }}
                            transition={{ duration: 0.2 }}
                            className="rounded-2xl bg-[#1A1C23] border border-white/10 p-4 space-y-3"
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="font-['JetBrains_Mono'] text-[10.5px] px-2 py-0.5 rounded bg-white/10 text-white">
                                  {item.id}
                                </span>
                                <span className="font-['JetBrains_Mono'] text-[10.5px] text-[#F4A282]">
                                  {item.triggerLabel}
                                </span>
                              </div>
                              <span className="font-['JetBrains_Mono'] text-[10.5px] text-[#A1A6B3]">
                                {item.timestamp} · CONF {(item.confidence * 100).toFixed(0)}%
                              </span>
                            </div>

                            <div>
                              <h3 className="text-sm font-medium text-white">{item.title}</h3>
                              <p className="text-xs text-[#C7CBD6] mt-1 leading-relaxed">
                                {item.summary}
                              </p>
                            </div>

                            <div className="rounded-xl bg-[#111318] border border-white/10 px-3 py-2 text-[11.5px] text-[#A1A6B3]">
                              <span className="text-white font-medium">Staged Action: </span>
                              {item.proposedAction}
                            </div>

                            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                              <span className="inline-flex items-center gap-1.5 text-[11px] font-['JetBrains_Mono'] text-amber-300">
                                <Lock size={12} />
                                <span>{item.riskFlag}</span>
                              </span>

                              <div className="flex flex-wrap items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() => handleQueueDecision(item, "Approve & Dispatch")}
                                  className="px-3.5 py-1.5 rounded-full bg-emerald-700 hover:bg-emerald-500 text-white text-xs font-medium inline-flex items-center gap-1.5 transition-colors"
                                >
                                  <UserCheck size={13} />
                                  <span>Approve &amp; Dispatch</span>
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleQueueDecision(item, "Escalate to Founder")}
                                  className="px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white text-xs font-medium inline-flex items-center gap-1.5 transition-colors"
                                >
                                  <AlertTriangle size={13} className="text-[#F4A282]" />
                                  <span>Escalate to Founder</span>
                                </button>
                              </div>
                            </div>
                          </motion.div>
                        ))}
                      </AnimatePresence>
                    </div>
                  )}
                </div>

                {/* Completed Audit Log */}
                <div className="lg:col-span-5 space-y-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Clock size={16} className="text-emerald-400" />
                      <h2 className="font-['JetBrains_Mono'] text-xs uppercase tracking-[0.12em] text-white font-semibold">
                        COMPLETED AUDIT LOG ({auditLog.length})
                      </h2>
                    </div>
                    {auditLog.length > 0 && (
                      <button
                        type="button"
                        onClick={handleResetQueue}
                        className="text-[11px] font-['JetBrains_Mono'] text-[#A1A6B3] hover:text-white inline-flex items-center gap-1"
                      >
                        <RotateCcw size={11} />
                        <span>Reset</span>
                      </button>
                    )}
                  </div>

                  <div className="rounded-2xl bg-[#0D0E12] border border-white/10 p-4 min-h-[260px] space-y-2.5">
                    {auditLog.length === 0 ? (
                      <div className="h-full min-h-[220px] flex flex-col items-center justify-center text-center px-4">
                        <div className="font-['JetBrains_Mono'] text-xs text-[#8E94A4] mb-1">
                          NO DECISIONS LOGGED YET
                        </div>
                        <p className="text-xs text-[#9CA3AF] max-w-xs">
                          Click &ldquo;Approve &amp; Dispatch&rdquo; or &ldquo;Escalate to Founder&rdquo; on any pending item to record an audited entry.
                        </p>
                      </div>
                    ) : (
                      <AnimatePresence initial={false}>
                        {auditLog.map((entry) => {
                          const approved = entry.decision === "Approve & Dispatch";
                          return (
                            <motion.div
                              key={`${entry.id}-${entry.decidedAt}`}
                              initial={reduceMotion ? false : { opacity: 0, y: -6 }}
                              animate={{ opacity: 1, y: 0 }}
                              className="rounded-xl bg-[#16181F] border border-white/10 p-3.5 space-y-1.5"
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span className="font-['JetBrains_Mono'] text-[10.5px] text-white">
                                  {entry.id} · {entry.title}
                                </span>
                                <span
                                  className={`font-['JetBrains_Mono'] text-[9.5px] px-2 py-0.5 rounded-full shrink-0 ${
                                    approved
                                      ? "bg-emerald-500/20 text-emerald-300"
                                      : "bg-[rgba(205,94,51,0.22)] text-[#F4A282]"
                                  }`}
                                >
                                  {approved ? "APPROVED" : "ESCALATED"}
                                </span>
                              </div>
                              <div className="text-[11px] text-[#A1A6B3]">
                                Decision: <span className="text-white">{entry.decision}</span> at{" "}
                                {entry.decidedAt}
                              </div>
                              <div className="font-['JetBrains_Mono'] text-[10px] text-[#8E94A4]">
                                Policy snapshot: SQL=
                                {entry.policySnapshot.readOnlySqlGuard ? "RO" : "OFF"} · PII=
                                {entry.policySnapshot.piiRedaction ? "MASKED" : "RAW"} · Gate=
                                {entry.policySnapshot.humanGateBeforeSend ? "ON" : "OFF"}
                              </div>
                            </motion.div>
                          );
                        })}
                      </AnimatePresence>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Warm Architecture & Delivery Note */}
          <div className="rounded-2xl bg-[#FAF6F3] border border-[rgba(205,94,51,0.2)] p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-2xl space-y-1.5">
              <div className="font-['JetBrains_Mono'] text-[11px] font-semibold uppercase tracking-[0.14em] text-[#B54D25]">
                ARCH COMPUTING · AURA AI (BETA) SPRINT MODEL
              </div>
              <p className="text-sm md:text-[15px] text-[#121317] leading-relaxed">
                Built in Kampala &amp; Mukono (3 years engineering experience). Aura AI (Beta) sprints deliver in 1–2 weeks (2–4 weeks for full custom systems), billed by milestone via Mobile Money (MTN MoMo &amp; Airtel Money) or Card, with 100% Source Code &amp; Design ownership on full payment.
              </p>
            </div>
            <Link
              to="/contact"
              className="px-6 py-3 rounded-full bg-[#121317] hover:bg-[#2F3034] text-white text-sm font-medium inline-flex items-center gap-2 shrink-0 self-start md:self-center transition-colors"
            >
              <span>Scope an Aura AI Pilot</span>
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
