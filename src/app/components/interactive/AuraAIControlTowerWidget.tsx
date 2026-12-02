import { useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  Bot,
  Database,
  ShieldCheck,
  UserCheck,
  AlertTriangle,
  Play,
  Pause,
  MessageSquare,
  FileCheck,
} from "lucide-react";
import { useAutoShowcase } from "../../hooks/useAutoShowcase";

type WorkflowId = "whatsapp" | "receipts" | "sql";

interface WorkflowSpec {
  title: string;
  trigger: string;
  guardrail: string;
  steps: { label: string; detail: string; status: string }[];
  payload: Record<string, unknown>;
}

const WORKFLOWS: Record<WorkflowId, WorkflowSpec> = {
  whatsapp: {
    title: "WhatsApp Lead Triage & Structured Intake",
    trigger: "Inbound WhatsApp Business webhook",
    guardrail: "Grounded only in verified pricing/delivery facts + instant human takeover",
    steps: [
      { label: "01 Ingest & PII Scrub", detail: "Normalized enquiry message & contact ID", status: "PASS" },
      { label: "02 RAG Context Lookup", detail: "Matched service catalog & 2–4 wk delivery policy", status: "GROUNDED" },
      { label: "03 Structured Extraction", detail: "Extracted org type, timeline & MoMo requirement", status: "VALIDATED" },
      { label: "04 Human Handoff Gate", detail: "Queued draft quote summary for founder confirmation", status: "GATED" },
    ],
    payload: {
      workflow: "aura_whatsapp_triage_beta",
      confidence: 0.94,
      extracted_scope: {
        sector: "Retail SME",
        need: "Multi-branch POS + MTN MoMo",
        delivery_estimate: "2-4 weeks",
      },
      policy_check: "NO_UNAPPROVED_PROMISES",
      requires_human_approval: true,
    },
  },
  receipts: {
    title: "MoMo & Bank Receipt Reconciliation Agent",
    trigger: "Admin upload or SMS confirmation stream",
    guardrail: "Never auto-writes ledger balances without bursar/finance sign-off",
    steps: [
      { label: "01 OCR / SMS Parse", detail: "Extracted payer name, UGX amount & MoMo ref", status: "PASS" },
      { label: "02 Invoice Cross-Match", detail: "Matched against open student/order ledger view", status: "MATCHED" },
      { label: "03 Exception Check", detail: "Verified exact UGX figure & timestamp window", status: "VERIFIED" },
      { label: "04 Finance Approval Queue", detail: "Staged settlement entry for one-click confirm", status: "GATED" },
    ],
    payload: {
      workflow: "aura_receipt_matcher_beta",
      rail: "AIRTEL_MONEY_UG",
      reference: "AM-7731902",
      matched_invoice: "INV-2026-418",
      amount_ugx: 350000,
      auto_post_blocked: true,
    },
  },
  sql: {
    title: "Private RAG & Read-Only Live DB Assistant",
    trigger: "Authenticated manager question",
    guardrail: "Read-only Postgres role (`SELECT` on approved views only, zero DML)",
    steps: [
      { label: "01 Role Scope Check", detail: "Confirmed Principal / Finance JWT permissions", status: "PASS" },
      { label: "02 Schema Grounding", detail: "Mapped question to cohort_marks_summary_vw", status: "GROUNDED" },
      { label: "03 Read-Only SQL Run", detail: "Executed parameterized query (14ms latency)", status: "VERIFIED" },
      { label: "04 Audited Summary", detail: "Returned cited counts with zero hallucinated rows", status: "LOGGED" },
    ],
    payload: {
      workflow: "aura_sql_analyst_beta",
      db_role: "ro_reporting_assistant",
      query_view: "cohort_marks_summary_vw",
      rows_scanned: 207,
      dml_blocked: true,
      audit_log_id: "aud_9821f",
    },
  },
};

export function AuraAIControlTowerWidget() {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const [activeId, setActiveId] = useState<WorkflowId>("whatsapp");
  const [stepCursor, setStepCursor] = useState(4);
  const [gateStatus, setGateStatus] = useState<"pending" | "approved" | "escalated">("pending");
  const beatRef = useRef(0);

  const { isAutoPlaying, pause, toggleAutoPlay, hoverHandlers } = useAutoShowcase({
    containerRef,
    firstDelayMs: 1700,
    intervalMs: 4200,
    onTick: () => {
      const s = (beatRef.current + 1) % 6;
      beatRef.current = s;
      if (s === 0) {
        setActiveId("whatsapp");
        setStepCursor(4);
        setGateStatus("pending");
      } else if (s === 1) {
        setGateStatus("approved");
      } else if (s === 2) {
        setActiveId("receipts");
        setStepCursor(3);
        setGateStatus("pending");
      } else if (s === 3) {
        setStepCursor(4);
        setGateStatus("approved");
      } else if (s === 4) {
        setActiveId("sql");
        setStepCursor(4);
        setGateStatus("pending");
      } else {
        setGateStatus("approved");
      }
    },
  });

  const wf = WORKFLOWS[activeId];

  const handleRunTrace = () => {
    pause();
    setGateStatus("pending");
    if (reduceMotion) {
      setStepCursor(4);
      return;
    }
    setStepCursor(1);
    setTimeout(() => setStepCursor(2), 220);
    setTimeout(() => setStepCursor(3), 440);
    setTimeout(() => setStepCursor(4), 660);
  };

  return (
    <div
      ref={containerRef}
      {...hoverHandlers}
      className="rounded-3xl bg-[#121317] text-white border border-white/10 overflow-hidden shadow-xl"
    >
      {/* Header Bar */}
      <div className="px-5 md:px-7 py-4 border-b border-white/10 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <Bot size={17} className="text-[#CD5E33]" />
          <span className="font-['JetBrains_Mono'] text-xs font-medium tracking-wider uppercase">
            AURA AI CONTROL TOWER · ORCHESTRATION &amp; GOVERNANCE
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-0.5 rounded-full bg-[rgba(205,94,51,0.2)] border border-[rgba(205,94,51,0.45)] font-['JetBrains_Mono'] text-[10px] font-semibold text-[#F4A282]">
            BETA GOVERNANCE ACTIVE
          </span>
          <button
            type="button"
            onClick={toggleAutoPlay}
            aria-label={isAutoPlaying ? "Pause Aura AI workflow playback" : "Resume Aura AI workflow playback"}
            className="px-2.5 py-0.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 font-['JetBrains_Mono'] text-[10px] uppercase inline-flex items-center gap-1 text-white"
          >
            {isAutoPlaying ? <Pause size={10} className="text-emerald-400" /> : <Play size={10} className="text-[#F4A282]" />}
            <span>{isAutoPlaying ? "Live" : "Paused"}</span>
          </button>
        </div>
      </div>

      <div className="p-5 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Controls */}
        <div className="lg:col-span-5 space-y-4">
          <div className="font-['JetBrains_Mono'] text-[10.5px] uppercase tracking-[0.14em] text-[#A1A6B3]">
            SELECT ORCHESTRATED WORKFLOW
          </div>

          <div className="space-y-2">
            {(
              [
                { id: "whatsapp", label: "WhatsApp Lead Triage", Icon: MessageSquare },
                { id: "receipts", label: "MoMo Receipt Matcher", Icon: FileCheck },
                { id: "sql", label: "Read-Only SQL & RAG Assistant", Icon: Database },
              ] as const
            ).map(({ id, label, Icon }) => {
              const active = activeId === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => {
                    pause();
                    setActiveId(id);
                    setStepCursor(4);
                    setGateStatus("pending");
                  }}
                  className={`w-full px-4 py-3 rounded-xl border text-left flex items-center justify-between transition-all active:scale-[0.98] cursor-pointer ${
                    active
                      ? "bg-white text-[#121317] border-white shadow-xs"
                      : "bg-[#1B1C22] text-[#D1D5DB] border-white/10 hover:border-white/25"
                  }`}
                >
                  <span className="inline-flex items-center gap-2.5 text-sm font-medium">
                    <Icon size={15} className={active ? "text-[#CD5E33]" : "text-[#F4A282]"} />
                    <span>{label}</span>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="rounded-xl bg-[#1B1C22] border border-white/10 p-4 space-y-2">
            <div className="flex items-center gap-1.5 font-['JetBrains_Mono'] text-[10px] uppercase tracking-[0.12em] text-emerald-400">
              <ShieldCheck size={13} />
              <span>POLICY BOUNDARY</span>
            </div>
            <p className="text-xs text-[#D1D5DB] leading-relaxed">{wf.guardrail}</p>
          </div>

          <button
            type="button"
            onClick={handleRunTrace}
            className="w-full py-2.5 px-4 rounded-full bg-[#CD5E33] hover:bg-[#B54D25] text-white text-xs font-medium inline-flex items-center justify-center gap-2"
          >
            <Play size={13} />
            <span>Replay Execution &amp; Policy Trace</span>
          </button>
        </div>

        {/* Right Execution Graph & Payload */}
        <div className="lg:col-span-7 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {wf.steps.map((step, i) => {
              const visible = i < stepCursor;
              return (
                <motion.div
                  key={step.label + activeId}
                  initial={reduceMotion ? false : { opacity: 0.35, y: 4 }}
                  animate={{ opacity: visible ? 1 : 0.35, y: visible ? 0 : 4 }}
                  transition={{ duration: 0.18 }}
                  className="rounded-xl bg-[#1B1C22] border border-white/10 p-3.5"
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="font-['JetBrains_Mono'] text-[10.5px] font-medium text-white">
                      {step.label}
                    </span>
                    <span className="font-['JetBrains_Mono'] text-[9.5px] px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300">
                      {step.status}
                    </span>
                  </div>
                  <p className="text-[11.5px] text-[#A1A6B3] leading-snug">{step.detail}</p>
                </motion.div>
              );
            })}
          </div>

          {/* Live Tool Payload */}
          <div className="rounded-xl bg-[#0D0E12] border border-white/10 p-4">
            <div className="font-['JetBrains_Mono'] text-[10px] text-[#A1A6B3] uppercase mb-2">
              AUDITED TOOL PAYLOAD &amp; POLICY RESULT
            </div>
            <pre className="font-['JetBrains_Mono'] text-[11.5px] text-[#E5E7EB] overflow-x-auto leading-relaxed">
              {JSON.stringify(
                {
                  ...wf.payload,
                  operator_gate: gateStatus.toUpperCase(),
                },
                null,
                2
              )}
            </pre>
          </div>

          {/* Human Gate Controls */}
          <div className="rounded-xl bg-[#1B1C22] border border-white/10 p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="text-xs">
              <span className="text-[#A1A6B3]">Human-in-the-Loop Gate: </span>
              <span className="font-medium text-white">
                {gateStatus === "approved"
                  ? "Approved & Committed"
                  : gateStatus === "escalated"
                  ? "Escalated to Staff Queue"
                  : "Awaiting Operator Decision"}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setGateStatus("approved")}
                className="px-3.5 py-1.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-medium inline-flex items-center gap-1.5"
              >
                <UserCheck size={13} />
                <span>Approve Action</span>
              </button>
              <button
                type="button"
                onClick={() => setGateStatus("escalated")}
                className="px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-medium inline-flex items-center gap-1.5"
              >
                <AlertTriangle size={13} className="text-[#F4A282]" />
                <span>Escalate</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
