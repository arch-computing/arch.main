import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  AlertTriangle,
  Bot,
  CheckCircle2,
  Database,
  FileSearch,
  Lock,
  MessageSquare,
  Pause,
  Play,
  RotateCcw,
  Send,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Terminal,
  UserCheck,
} from "lucide-react";
import { useAutoShowcase } from "../../hooks/useAutoShowcase";

/* ============================================================================
 * 1. AgenticWorkflowsWidget
 * ========================================================================== */

type WorkflowScenarioKey = "fee_reminder" | "lead_intake";

interface WorkflowStepSpec {
  id: string;
  label: string;
  detail: string;
  status: string;
}

interface WorkflowScenario {
  label: string;
  triggerLabel: string;
  triggerPayload: string;
  guardrail: string;
  steps: WorkflowStepSpec[];
  validatedOutput: Record<string, unknown>;
}

const WORKFLOW_SCENARIOS: Record<WorkflowScenarioKey, WorkflowScenario> = {
  fee_reminder: {
    label: "Fee Reminder",
    triggerLabel: "Term 3 Scheduled Ledger Sweep · Bursar Queue",
    triggerPayload: "Cohort S.3A · 14 guardians with verified Term 3 balance > UGX 100,000",
    guardrail: "Requires Bursar approval before sending WhatsApp/SMS reminders; zero direct ledger writes.",
    steps: [
      {
        id: "01",
        label: "01 Classify",
        detail: "Grouped overdue vs partial MoMo settlements from read-only fee view.",
        status: "CLASSIFIED",
      },
      {
        id: "02",
        label: "02 Tool Call",
        detail: "Fetched exact UGX balances and last MoMo reference via parameterized query.",
        status: "FETCHED",
      },
      {
        id: "03",
        label: "03 Schema Validate",
        detail: "Verified guardian phone format, UGX currency bounds & approved template ID.",
        status: "VALIDATED",
      },
      {
        id: "04",
        label: "04 Human Handoff",
        detail: "Queued 14 personalized reminder drafts in Bursar Control Tower for sign-off.",
        status: "GATED",
      },
    ],
    validatedOutput: {
      workflow: "aura_fee_reminder_beta",
      schema_version: "v1.2",
      cohort: "S.3A",
      matched_guardians: 14,
      skipped_disputed_refs: 2,
      template_id: "term_balance_notice_ug",
      requires_bursar_approval: true,
    },
  },
  lead_intake: {
    label: "Lead Intake",
    triggerLabel: "Inbound WhatsApp Business Enquiry · Kampala SME",
    triggerPayload: '"We run 3 hardware shops in Kampala & Mukono and need stock + MoMo tracking."',
    guardrail: "Grounded in Arch Computing delivery windows (1–4 wks); never fabricates custom pricing.",
    steps: [
      {
        id: "01",
        label: "01 Classify",
        detail: "Detected multi-branch inventory + Mobile Money reconciliation intent.",
        status: "CLASSIFIED",
      },
      {
        id: "02",
        label: "02 Tool Call",
        detail: "Retrieved Software & Database scope brief + Kampala/Mukono onboarding flow.",
        status: "GROUNDED",
      },
      {
        id: "03",
        label: "03 Schema Validate",
        detail: "Validated JSON lead record: branch_count, location, payment_rails & urgency.",
        status: "VALIDATED",
      },
      {
        id: "04",
        label: "04 Human Handoff",
        detail: "Drafted scope reply and routed structured lead card to engineering desk.",
        status: "GATED",
      },
    ],
    validatedOutput: {
      workflow: "aura_lead_intake_beta",
      schema_version: "v1.2",
      location: "Kampala & Mukono",
      branches: 3,
      required_rails: ["MTN_MOMO", "AIRTEL_MONEY"],
      suggested_track: "Custom Operations Portal + DB",
      requires_staff_review: true,
    },
  },
};

export function AgenticWorkflowsWidget() {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const [scenario, setScenario] = useState<WorkflowScenarioKey>("fee_reminder");
  const [activeStep, setActiveStep] = useState<number>(4);
  const [handoffState, setHandoffState] = useState<"awaiting" | "approved" | "held">("awaiting");
  const timersRef = useRef<number[]>([]);
  const tickRef = useRef(0);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    return () => clearTimers();
  }, []);

  const current = WORKFLOW_SCENARIOS[scenario];

  const triggerStepTrace = (targetScenario: WorkflowScenarioKey) => {
    clearTimers();
    setScenario(targetScenario);
    setHandoffState("awaiting");
    if (reduceMotion) {
      setActiveStep(4);
      return;
    }
    setActiveStep(1);
    const t1 = window.setTimeout(() => setActiveStep(2), 240);
    const t2 = window.setTimeout(() => setActiveStep(3), 480);
    const t3 = window.setTimeout(() => setActiveStep(4), 720);
    timersRef.current = [t1, t2, t3];
  };

  const { isAutoPlaying, pause, toggleAutoPlay, hoverHandlers } = useAutoShowcase({
    containerRef,
    firstDelayMs: 1700,
    intervalMs: 4200,
    onTick: () => {
      const s = (tickRef.current + 1) % 4;
      tickRef.current = s;
      if (s === 0) triggerStepTrace("fee_reminder");
      else if (s === 1) setHandoffState("approved");
      else if (s === 2) triggerStepTrace("lead_intake");
      else setHandoffState("approved");
    },
  });

  const handleReplay = (targetScenario: WorkflowScenarioKey = scenario) => {
    pause();
    triggerStepTrace(targetScenario);
  };

  const handleScenarioSwitch = (next: WorkflowScenarioKey) => {
    pause();
    triggerStepTrace(next);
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
            AURA WORKFLOW EXECUTOR · 4-STEP ORCHESTRATION
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleAutoPlay}
            aria-label={isAutoPlaying ? "Pause workflow auto-play" : "Resume workflow auto-play"}
            className="px-2.5 py-1 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 font-['JetBrains_Mono'] text-[10px] uppercase inline-flex items-center gap-1 text-white"
          >
            {isAutoPlaying ? <Pause size={10} className="text-emerald-400" /> : <Play size={10} className="text-[#F4A282]" />}
            <span>{isAutoPlaying ? "Live" : "Paused"}</span>
          </button>
          <span className="px-2.5 py-0.5 rounded-full bg-[rgba(205,94,51,0.2)] border border-[rgba(205,94,51,0.45)] font-['JetBrains_Mono'] text-[10px] font-semibold text-[#F4A282]">
            BETA RUNTIME
          </span>
        </div>
      </div>

      <div className="p-5 md:p-8 space-y-6">
        {/* Scenario Switcher & Replay Control */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex rounded-full bg-[#1B1C22] border border-white/10 p-1">
            {(["fee_reminder", "lead_intake"] as const).map((key) => {
              const active = scenario === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => handleScenarioSwitch(key)}
                  className={`px-4 py-1.5 rounded-full text-xs font-medium transition-colors ${
                    active ? "bg-white text-[#121317]" : "text-[#A1A6B3] hover:text-white"
                  }`}
                >
                  {WORKFLOW_SCENARIOS[key].label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => handleReplay(scenario)}
            className="px-4 py-2 rounded-full bg-[#CD5E33] hover:bg-[#B54D25] text-white text-xs font-medium inline-flex items-center gap-2 transition-colors"
          >
            <RotateCcw size={13} />
            <span>Replay Steps</span>
          </button>
        </div>

        {/* Trigger Context */}
        <div className="rounded-2xl bg-[#1B1C22] border border-white/10 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="font-['JetBrains_Mono'] text-[10px] uppercase tracking-[0.14em] text-[#F4A282] mb-1">
              {current.triggerLabel}
            </div>
            <p className="text-sm text-[#E5E7EB]">{current.triggerPayload}</p>
          </div>
          <div className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 font-['JetBrains_Mono'] text-[10px] text-emerald-300">
            <ShieldCheck size={12} />
            <span>SCHEMA ENFORCED</span>
          </div>
        </div>

        {/* 4-Step Pipeline */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {current.steps.map((step, index) => {
            const reached = index < activeStep;
            const isCurrent = index === activeStep - 1;
            return (
              <motion.div
                key={scenario + step.id}
                initial={reduceMotion ? false : { opacity: 0.35, y: 6 }}
                animate={{ opacity: reached ? 1 : 0.35, y: reached ? 0 : 6 }}
                transition={{ duration: 0.2 }}
                className={`rounded-2xl border p-4 flex flex-col justify-between transition-colors ${
                  isCurrent
                    ? "bg-[#1F2129] border-[rgba(205,94,51,0.65)]"
                    : "bg-[#1B1C22] border-white/10"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="font-['JetBrains_Mono'] text-[11px] font-semibold text-white">
                      {step.label}
                    </span>
                    <span
                      className={`font-['JetBrains_Mono'] text-[9.5px] px-2 py-0.5 rounded-full ${
                        reached
                          ? "bg-emerald-500/15 text-emerald-300"
                          : "bg-white/5 text-[#6B7280]"
                      }`}
                    >
                      {reached ? step.status : "QUEUED"}
                    </span>
                  </div>
                  <p className="text-xs text-[#A1A6B3] leading-relaxed">{step.detail}</p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Grid: Validated JSON + Human Handoff Gate */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          <div className="lg:col-span-7 rounded-2xl bg-[#0D0E12] border border-white/10 p-4">
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="font-['JetBrains_Mono'] text-[10px] uppercase tracking-[0.12em] text-[#A1A6B3]">
                VALIDATED TOOL PAYLOAD (STRICT JSON)
              </span>
              <span className="font-['JetBrains_Mono'] text-[10px] text-emerald-400">
                0 SCHEMA ERRORS
              </span>
            </div>
            <pre className="font-['JetBrains_Mono'] text-[11.5px] text-[#E5E7EB] overflow-x-auto leading-relaxed">
              {JSON.stringify(
                {
                  ...current.validatedOutput,
                  handoff_decision: handoffState.toUpperCase(),
                },
                null,
                2
              )}
            </pre>
          </div>

          <div className="lg:col-span-5 rounded-2xl bg-[#1B1C22] border border-white/10 p-4 flex flex-col justify-between gap-4">
            <div className="space-y-2">
              <div className="flex items-center gap-1.5 font-['JetBrains_Mono'] text-[10px] uppercase tracking-[0.12em] text-[#F4A282]">
                <UserCheck size={13} />
                <span>STEP 04 · HUMAN HANDOFF GATE</span>
              </div>
              <p className="text-xs text-[#D1D5DB] leading-relaxed">{current.guardrail}</p>
              <div className="pt-1 text-xs">
                <span className="text-[#A1A6B3]">Queue state: </span>
                <span className="font-medium text-white">
                  {handoffState === "approved"
                    ? "Approved by Operator"
                    : handoffState === "held"
                    ? "Held for Manual Edit"
                    : "Waiting on Staff Sign-Off"}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setHandoffState("approved")}
                className="px-3.5 py-2 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-medium inline-flex items-center gap-1.5 transition-colors"
              >
                <CheckCircle2 size={13} />
                <span>Approve Dispatch</span>
              </button>
              <button
                type="button"
                onClick={() => setHandoffState("held")}
                className="px-3.5 py-2 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-medium inline-flex items-center gap-1.5 transition-colors"
              >
                <AlertTriangle size={13} className="text-[#F4A282]" />
                <span>Hold &amp; Edit</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * 2. RagKnowledgeWidget
 * ========================================================================== */

type RagQuestionKey = "learners_s3a" | "source_ownership" | "pending_momo";

interface RagInspectionCase {
  question: string;
  mode: "READ_ONLY_SQL" | "PRIVATE_DOC_RAG";
  sourceTarget: string;
  sqlOrSnippet: string;
  groundedAnswer: string;
  citationTags: string[];
  executionNote: string;
}

const RAG_CASES: Record<RagQuestionKey, RagInspectionCase> = {
  learners_s3a: {
    question: "How many learners in S.3A?",
    mode: "READ_ONLY_SQL",
    sourceTarget: "public.cohort_enrollment_ro_vw",
    sqlOrSnippet: `-- Parameterized query via ro_aura_analyst role
SELECT cohort_code,
       COUNT(*) FILTER (WHERE enrollment_status = 'ACTIVE') AS active_learners,
       MAX(updated_at) AS last_synced
FROM public.cohort_enrollment_ro_vw
WHERE cohort_code = $1
GROUP BY cohort_code;
-- Params: ["S.3A"] | DML (INSERT/UPDATE/DELETE): DENIED`,
    groundedAnswer:
      "Sandbox view reports 44 active learners in cohort S.3A (read directly from public.cohort_enrollment_ro_vw with zero LLM guesswork).",
    citationTags: ["View: cohort_enrollment_ro_vw", "Role: ro_aura_analyst", "Rows scanned: 44"],
    executionNote: "Executed against isolated read-only PostgreSQL view (11ms).",
  },
  source_ownership: {
    question: "What is your source ownership policy?",
    mode: "PRIVATE_DOC_RAG",
    sourceTarget: "kb/arch-commercial-terms.md · Section 3.1",
    sqlOrSnippet: `[RETRIEVED CHUNK · SIMILARITY 0.94]
Source: kb/arch-commercial-terms.md#L42-L54
"Upon completion of all agreed milestone payments (MTN MoMo, Airtel Money,
or Card), Arch Computing transfers 100% of custom Source Code, database
migrations, and editable Design Files directly to the client repository."`,
    groundedAnswer:
      "Upon full milestone payment via Mobile Money (MTN MoMo & Airtel Money) or Card, Arch Computing transfers 100% of custom Source Code and Design Files with zero recurring license lock-in.",
    citationTags: ["Doc: arch-commercial-terms.md", "Section 3.1", "Verified Policy"],
    executionNote: "Retrieved from approved private knowledge store; out-of-scope claims blocked.",
  },
  pending_momo: {
    question: "Show pending MoMo refs",
    mode: "READ_ONLY_SQL",
    sourceTarget: "public.momo_reconciliation_ro_vw",
    sqlOrSnippet: `-- Strict SELECT-only reconciliation view (PII phone digits masked)
SELECT provider_rail,
       tx_ref,
       amount_ugx,
       masked_payer_phone,
       match_status
FROM public.momo_reconciliation_ro_vw
WHERE match_status = 'PENDING_REVIEW'
ORDER BY received_at DESC
LIMIT 5;`,
    groundedAnswer:
      "Found 2 pending sandbox Mobile Money references awaiting bursar review: MTN-849201 (UGX 350,000, +256 77* *** *18) and AIR-773190 (UGX 180,000, +256 70* *** *42).",
    citationTags: ["View: momo_reconciliation_ro_vw", "PII Masked", "Auto-Post: Blocked"],
    executionNote: "Read-only query returned masked payer phones; ledger updates remain bursar-only.",
  },
};

export function RagKnowledgeWidget() {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const [selectedKey, setSelectedKey] = useState<RagQuestionKey>("learners_s3a");

  const { isAutoPlaying, pause, toggleAutoPlay, hoverHandlers } = useAutoShowcase({
    containerRef,
    firstDelayMs: 1750,
    intervalMs: 4400,
    onTick: () => {
      const keys = Object.keys(RAG_CASES) as RagQuestionKey[];
      setSelectedKey((prev) => keys[(keys.indexOf(prev) + 1) % keys.length]);
    },
  });

  const current = RAG_CASES[selectedKey];

  return (
    <div
      ref={containerRef}
      {...hoverHandlers}
      className="rounded-3xl bg-white border border-[rgba(18,19,23,0.09)] shadow-sm overflow-hidden"
    >
      {/* Top Window Chrome */}
      <div className="px-5 md:px-7 py-3.5 bg-[#121317] text-white flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 text-xs font-medium">
          <Database size={15} className="text-[#CD5E33]" />
          <span className="font-['JetBrains_Mono'] uppercase tracking-wider">
            NL-TO-SQL &amp; PRIVATE RAG GROUNDING INSPECTOR
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-400/35 font-['JetBrains_Mono'] text-[10px] font-semibold text-emerald-300 inline-flex items-center gap-1.5">
            <Lock size={11} />
            <span>READ_ONLY_VIEW</span>
          </span>
          <button
            type="button"
            onClick={toggleAutoPlay}
            aria-label={isAutoPlaying ? "Pause RAG grounding tour" : "Resume RAG grounding tour"}
            className="px-2.5 py-0.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 font-['JetBrains_Mono'] text-[10px] uppercase inline-flex items-center gap-1 text-white"
          >
            {isAutoPlaying ? <Pause size={10} className="text-emerald-400" /> : <Play size={10} className="text-[#F4A282]" />}
            <span>{isAutoPlaying ? "Live" : "Paused"}</span>
          </button>
        </div>
      </div>

      <div className="p-5 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Sample Questions */}
        <div className="lg:col-span-5 space-y-4">
          <div className="font-['JetBrains_Mono'] text-[10.5px] uppercase tracking-[0.14em] text-[#6B7280]">
            CLICK A SAMPLE QUESTION TO INSPECT GROUNDING
          </div>

          <div className="space-y-2.5">
            {(Object.keys(RAG_CASES) as RagQuestionKey[]).map((key) => {
              const item = RAG_CASES[key];
              const active = selectedKey === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    pause();
                    setSelectedKey(key);
                  }}
                  className={`w-full text-left p-4 rounded-2xl border transition-colors ${
                    active
                      ? "bg-[#FAF6F3] border-[#CD5E33] text-[#121317]"
                      : "bg-[#F8F9FC] border-[rgba(18,19,23,0.08)] text-[#45474D] hover:border-[rgba(18,19,23,0.22)]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="font-['JetBrains_Mono'] text-[10px] uppercase tracking-[0.12em] text-[#CD5E33] font-semibold">
                      {item.mode === "READ_ONLY_SQL" ? "SQL VIEW QUERY" : "PRIVATE DOC RAG"}
                    </span>
                    <span className="font-['JetBrains_Mono'] text-[10px] text-[#6B7280]">
                      READ_ONLY_VIEW
                    </span>
                  </div>
                  <div className="text-sm font-medium text-[#121317]">{item.question}</div>
                </button>
              );
            })}
          </div>

          <div className="rounded-2xl bg-[#F8F9FC] border border-[rgba(18,19,23,0.08)] p-4 space-y-1.5">
            <div className="flex items-center gap-1.5 font-['JetBrains_Mono'] text-[10px] uppercase tracking-[0.12em] text-[#121317] font-semibold">
              <ShieldCheck size={13} className="text-emerald-600" />
              <span>ZERO-MUTATION BOUNDARY</span>
            </div>
            <p className="text-xs text-[#45474D] leading-relaxed">
              Aura AI connects solely to explicit read-only database views and approved document chunks. Core tables never accept AI writes.
            </p>
          </div>
        </div>

        {/* Right: Generated SQL / Citation + Grounded Output */}
        <motion.div
          key={selectedKey}
          initial={reduceMotion ? false : { opacity: 0.45, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.18 }}
          className="lg:col-span-7 space-y-4"
        >
          {/* SQL / Citation Inspector */}
          <div className="rounded-2xl bg-[#121317] text-white border border-white/10 p-4 md:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div className="inline-flex items-center gap-2 font-['JetBrains_Mono'] text-[10.5px] uppercase tracking-[0.12em] text-[#F4A282]">
                <Terminal size={13} />
                <span>{current.sourceTarget}</span>
              </div>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 font-['JetBrains_Mono'] text-[10px] font-semibold text-emerald-300">
                READ_ONLY_VIEW
              </span>
            </div>
            <pre className="font-['JetBrains_Mono'] text-[11.5px] text-[#E5E7EB] overflow-x-auto leading-relaxed">
              {current.sqlOrSnippet}
            </pre>
          </div>

          {/* Grounded Response Card */}
          <div className="rounded-2xl bg-[#FAF6F3] border border-[rgba(205,94,51,0.22)] p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-['JetBrains_Mono'] text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#CD5E33]">
                <FileSearch size={13} />
                <span>GROUNDED RESPONSE</span>
              </span>
              <span className="font-['JetBrains_Mono'] text-[10.5px] text-[#45474D]">
                {current.executionNote}
              </span>
            </div>
            <p className="text-[15px] text-[#121317] leading-relaxed font-medium">
              {current.groundedAnswer}
            </p>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {current.citationTags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 rounded-full bg-white border border-[rgba(18,19,23,0.08)] font-['JetBrains_Mono'] text-[10.5px] text-[#45474D]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

/* ============================================================================
 * 3. WhatsappTriageWidget
 * ========================================================================== */

type WhatsappPromptKey = "school_portal" | "mtn_momo";

interface WhatsappScenario {
  prompt: string;
  timestamp: string;
  draftReply: string;
  policyNote: string;
  extractedLead: Record<string, unknown>;
}

const WHATSAPP_SCENARIOS: Record<WhatsappPromptKey, WhatsappScenario> = {
  school_portal: {
    prompt: "How much for a school portal?",
    timestamp: "09:42 EAT",
    draftReply:
      "Thanks for reaching out to Arch Computing (Kampala & Mukono). We build custom school portals in 2–4 week milestone sprints — scoped around learner cohorts, marks pipelines, and Mobile Money (MTN MoMo & Airtel Money) fee tracking. Because exact cost depends on your module count, would you like a 15-minute scope call to prepare a written milestone quote? Full Source Code is handed over on final payment.",
    policyNote: "Grounded in Arch Computing delivery & ownership policy · No invented flat price",
    extractedLead: {
      channel: "whatsapp_business",
      intent: "quote_request_school_portal",
      sector: "Education",
      estimated_sprint: "2-4 weeks (milestone scoped)",
      payment_options: ["MTN_MOMO", "AIRTEL_MONEY", "CARD"],
      ownership_clause: "100% Source Code on full payment",
      handoff_queue: "Engineering Discovery Desk",
      requires_human_send: true,
    },
  },
  mtn_momo: {
    prompt: "I paid via MTN MoMo",
    timestamp: "09:45 EAT",
    draftReply:
      "Thank you! Please share your MTN MoMo transaction reference ID (e.g. MOMO-XXXXXX) or forward the SMS confirmation. Our Aura reconciliation queue will cross-check it against your open invoice and route it directly to our finance desk for verified receipt confirmation.",
    policyNote: "Payment claims never auto-mark invoices PAID without human bursar/finance sign-off",
    extractedLead: {
      channel: "whatsapp_business",
      intent: "payment_confirmation_claim",
      payment_rail: "MTN_MOMO_UG",
      next_required_field: "momo_transaction_ref",
      auto_reconcile_write: false,
      handoff_queue: "Finance Verification Queue",
      requires_human_send: true,
    },
  },
};

export function WhatsappTriageWidget() {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const [selectedPrompt, setSelectedPrompt] = useState<WhatsappPromptKey>("school_portal");
  const [replyApproved, setReplyApproved] = useState(false);
  const beatRef = useRef(0);

  const { isAutoPlaying, pause, toggleAutoPlay, hoverHandlers } = useAutoShowcase({
    containerRef,
    firstDelayMs: 1750,
    intervalMs: 4200,
    onTick: () => {
      const s = (beatRef.current + 1) % 4;
      beatRef.current = s;
      if (s === 0) {
        setSelectedPrompt("school_portal");
        setReplyApproved(false);
      } else if (s === 1) {
        setReplyApproved(true);
      } else if (s === 2) {
        setSelectedPrompt("mtn_momo");
        setReplyApproved(false);
      } else {
        setReplyApproved(true);
      }
    },
  });

  const current = WHATSAPP_SCENARIOS[selectedPrompt];

  const handleSelectPrompt = (key: WhatsappPromptKey) => {
    pause();
    setSelectedPrompt(key);
    setReplyApproved(false);
  };

  return (
    <div
      ref={containerRef}
      {...hoverHandlers}
      className="rounded-3xl bg-white border border-[rgba(18,19,23,0.09)] shadow-sm overflow-hidden"
    >
      {/* Top Bar */}
      <div className="px-5 md:px-7 py-3.5 bg-[#121317] text-white flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 text-xs font-medium">
          <MessageSquare size={15} className="text-[#CD5E33]" />
          <span className="font-['JetBrains_Mono'] uppercase tracking-wider">
            WHATSAPP BUSINESS TRIAGE &amp; LEAD CAPTURE PREVIEW
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-0.5 rounded-full bg-[rgba(205,94,51,0.2)] border border-[rgba(205,94,51,0.45)] font-['JetBrains_Mono'] text-[10px] font-semibold text-[#F4A282]">
            GROUNDED DRAFT + JSON CAPTURE
          </span>
          <button
            type="button"
            onClick={toggleAutoPlay}
            aria-label={isAutoPlaying ? "Pause WhatsApp triage tour" : "Resume WhatsApp triage tour"}
            className="px-2.5 py-0.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 font-['JetBrains_Mono'] text-[10px] uppercase inline-flex items-center gap-1 text-white"
          >
            {isAutoPlaying ? <Pause size={10} className="text-emerald-400" /> : <Play size={10} className="text-[#F4A282]" />}
            <span>{isAutoPlaying ? "Live" : "Paused"}</span>
          </button>
        </div>
      </div>

      <div className="p-5 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: WhatsApp Chat Preview */}
        <div className="lg:col-span-6 space-y-4">
          <div>
            <div className="font-['JetBrains_Mono'] text-[10.5px] uppercase tracking-[0.14em] text-[#6B7280] mb-2.5">
              SIMULATE INCOMING CUSTOMER PROMPT
            </div>
            <div className="flex flex-wrap gap-2">
              {(["school_portal", "mtn_momo"] as const).map((key) => {
                const active = selectedPrompt === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => handleSelectPrompt(key)}
                    className={`px-4 py-2 rounded-full text-xs font-medium border transition-colors ${
                      active
                        ? "bg-[#121317] text-white border-[#121317]"
                        : "bg-[#F8F9FC] text-[#121317] border-[rgba(18,19,23,0.12)] hover:border-[#CD5E33]"
                    }`}
                  >
                    &ldquo;{WHATSAPP_SCENARIOS[key].prompt}&rdquo;
                  </button>
                );
              })}
            </div>
          </div>

          {/* Chat Surface */}
          <div className="rounded-2xl bg-[#FAF6F3] border border-[rgba(18,19,23,0.09)] overflow-hidden">
            <div className="px-4 py-3 bg-[#121317] text-white flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                <span className="font-medium">WhatsApp Business · Triage Inbox</span>
              </div>
              <span className="font-['JetBrains_Mono'] text-[10px] text-[#A1A6B3]">UGANDA (+256)</span>
            </div>

            <motion.div
              key={selectedPrompt}
              initial={reduceMotion ? false : { opacity: 0.5, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.18 }}
              className="p-4 space-y-3"
            >
              {/* Inbound Customer Bubble */}
              <div className="flex justify-start">
                <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-white border border-[rgba(18,19,23,0.08)] px-4 py-2.5 shadow-2xs">
                  <div className="font-['JetBrains_Mono'] text-[9.5px] uppercase text-[#6B7280] mb-1">
                    PROSPECT · {current.timestamp}
                  </div>
                  <p className="text-sm text-[#121317]">{current.prompt}</p>
                </div>
              </div>

              {/* Grounded Draft Reply Bubble */}
              <div className="flex justify-end">
                <div className="max-w-[90%] rounded-2xl rounded-tr-sm bg-[#121317] text-white px-4 py-3">
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="inline-flex items-center gap-1 font-['JetBrains_Mono'] text-[9.5px] uppercase text-[#F4A282]">
                      <Sparkles size={11} />
                      <span>AURA GROUNDED DRAFT</span>
                    </span>
                    <span className="font-['JetBrains_Mono'] text-[9.5px] px-2 py-0.5 rounded-full bg-white/10 text-emerald-300">
                      {replyApproved ? "SENT BY STAFF" : "AWAITING REVIEW"}
                    </span>
                  </div>
                  <p className="text-xs sm:text-[13px] text-[#E5E7EB] leading-relaxed">
                    {current.draftReply}
                  </p>
                </div>
              </div>

              {/* Operator Approve / Send */}
              <div className="pt-1 flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] text-[#45474D]">{current.policyNote}</span>
                <button
                  type="button"
                  onClick={() => setReplyApproved(true)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium inline-flex items-center gap-1.5 transition-colors ${
                    replyApproved
                      ? "bg-emerald-600 text-white"
                      : "bg-[#CD5E33] hover:bg-[#B54D25] text-white"
                  }`}
                >
                  {replyApproved ? <CheckCircle2 size={13} /> : <Send size={13} />}
                  <span>{replyApproved ? "Approved & Dispatched" : "Approve & Send Reply"}</span>
                </button>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Right: Structured Extracted JSON Lead Fields */}
        <div className="lg:col-span-6 space-y-3">
          <div className="rounded-2xl bg-[#121317] text-white border border-white/10 p-5">
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="font-['JetBrains_Mono'] text-[10.5px] uppercase tracking-[0.14em] text-[#A1A6B3]">
                CAPTURED CRM / INTAKE JSON PAYLOAD
              </span>
              <span className="font-['JetBrains_Mono'] text-[10px] text-emerald-400">
                SCHEMA VALID
              </span>
            </div>
            <pre className="font-['JetBrains_Mono'] text-[11.5px] text-[#E5E7EB] overflow-x-auto leading-relaxed">
              {JSON.stringify(
                {
                  ...current.extractedLead,
                  draft_status: replyApproved ? "DISPATCHED" : "HELD_FOR_STAFF_CONFIRM",
                },
                null,
                2
              )}
            </pre>
          </div>

          <div className="rounded-2xl bg-[#F8F9FC] border border-[rgba(18,19,23,0.08)] p-4 flex items-start gap-3">
            <ShieldCheck size={16} className="text-[#CD5E33] shrink-0 mt-0.5" />
            <p className="text-xs text-[#45474D] leading-relaxed">
              Every inbound WhatsApp message is classified against your approved catalog and routed with structured fields — preventing silent hallucinations or unapproved discounts.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * 4. AiGovernanceWidget
 * ========================================================================== */

interface GovernanceControls {
  piiRedaction: boolean;
  readOnlySql: boolean;
  humanGateOver200k: boolean;
  monthlyTokenCeiling: boolean;
}

const CONTROL_ITEMS: {
  key: keyof GovernanceControls;
  label: string;
  desc: string;
}[] = [
  {
    key: "piiRedaction",
    label: "Strict PII Redaction",
    desc: "Masks +256 phone numbers, NINs & emails before LLM prompt dispatch.",
  },
  {
    key: "readOnlySql",
    label: "Read-Only SQL Mode",
    desc: "Restricts DB agent credentials strictly to SELECT on approved views.",
  },
  {
    key: "humanGateOver200k",
    label: "Human Gate > UGX 200k",
    desc: "Holds fee/MoMo actions above UGX 200,000 for manual bursar confirmation.",
  },
  {
    key: "monthlyTokenCeiling",
    label: "Monthly Token Ceiling",
    desc: "Enforces hard API spend cap and alerts at 80% budget utilization.",
  },
];

export function AiGovernanceWidget() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [controls, setControls] = useState<GovernanceControls>({
    piiRedaction: true,
    readOnlySql: true,
    humanGateOver200k: true,
    monthlyTokenCeiling: true,
  });
  const beatRef = useRef(0);

  const { isAutoPlaying, pause, toggleAutoPlay, hoverHandlers } = useAutoShowcase({
    containerRef,
    firstDelayMs: 1850,
    intervalMs: 4400,
    onTick: () => {
      const s = (beatRef.current + 1) % 3;
      beatRef.current = s;
      if (s === 0) {
        setControls({ piiRedaction: true, readOnlySql: true, humanGateOver200k: true, monthlyTokenCeiling: true });
      } else if (s === 1) {
        setControls({ piiRedaction: true, readOnlySql: true, humanGateOver200k: false, monthlyTokenCeiling: true });
      } else {
        setControls({ piiRedaction: false, readOnlySql: true, humanGateOver200k: true, monthlyTokenCeiling: true });
      }
    },
  });

  const enabledCount = Object.values(controls).filter(Boolean).length;

  const readiness =
    enabledCount === 4
      ? {
          label: "COMPLIANT · PRODUCTION READY (4/4)",
          tone: "bg-emerald-500/15 border-emerald-400/40 text-emerald-300",
          summary: "All core Aura Control Tower guardrails are active and logged.",
        }
      : enabledCount >= 2
      ? {
          label: `PARTIAL GUARDRAILS · STAGING ONLY (${enabledCount}/4)`,
          tone: "bg-[rgba(205,94,51,0.22)] border-[rgba(205,94,51,0.5)] text-[#F4A282]",
          summary: "Disabled controls expose operational risk; blocked from autonomous production.",
        }
      : {
          label: `UNSAFE CONFIGURATION (${enabledCount}/4)`,
          tone: "bg-red-500/20 border-red-400/45 text-red-300",
          summary: "Critical guardrails disabled. Aura Control Tower halts automated execution.",
        };

  const toggleControl = (key: keyof GovernanceControls) => {
    pause();
    setControls((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const auditRows = [
    {
      id: "aud_9914",
      actor: "whatsapp_triage_agent",
      event: controls.piiRedaction
        ? "Masked +256 77* *** *18 before model call"
        : "WARN: Raw guardian phone passed in prompt context",
      status: controls.piiRedaction ? "REDACTED" : "RISK_FLAG",
      safe: controls.piiRedaction,
    },
    {
      id: "aud_9915",
      actor: "sql_reporting_agent",
      event: controls.readOnlySql
        ? "SELECT cohort_enrollment_ro_vw (DML blocked)"
        : "WARN: Elevated DB role permitted outside read-only view",
      status: controls.readOnlySql ? "RO_ENFORCED" : "UNRESTRICTED",
      safe: controls.readOnlySql,
    },
    {
      id: "aud_9916",
      actor: "momo_reconcile_agent",
      event: controls.humanGateOver200k
        ? "Held MTN ref UGX 350,000 for Bursar approval"
        : "WARN: UGX 350,000 item bypassed monetary threshold gate",
      status: controls.humanGateOver200k ? "GATED_HUMAN" : "BYPASSED",
      safe: controls.humanGateOver200k,
    },
    {
      id: "aud_9917",
      actor: "budget_guard_daemon",
      event: controls.monthlyTokenCeiling
        ? "Token budget check passed (cap enforcement active)"
        : "WARN: Unbounded monthly LLM spend ceiling disabled",
      status: controls.monthlyTokenCeiling ? "CAP_ACTIVE" : "UNBOUNDED",
      safe: controls.monthlyTokenCeiling,
    },
  ];

  return (
    <div
      ref={containerRef}
      {...hoverHandlers}
      className="rounded-3xl bg-[#121317] text-white border border-white/10 overflow-hidden shadow-xl"
    >
      {/* Header */}
      <div className="px-5 md:px-7 py-4 border-b border-white/10 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <ShieldCheck size={17} className="text-[#CD5E33]" />
          <span className="font-['JetBrains_Mono'] text-xs font-medium tracking-wider uppercase">
            AI CONTROL TOWER · POLICY &amp; AUDIT MATRIX
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className={`px-3 py-1 rounded-full border font-['JetBrains_Mono'] text-[10px] font-semibold ${readiness.tone}`}>
            {readiness.label}
          </span>
          <button
            type="button"
            onClick={toggleAutoPlay}
            aria-label={isAutoPlaying ? "Pause policy matrix tour" : "Resume policy matrix tour"}
            className="px-2.5 py-1 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 font-['JetBrains_Mono'] text-[10px] uppercase inline-flex items-center gap-1 text-white"
          >
            {isAutoPlaying ? <Pause size={10} className="text-emerald-400" /> : <Play size={10} className="text-[#F4A282]" />}
            <span>{isAutoPlaying ? "Live" : "Paused"}</span>
          </button>
        </div>
      </div>

      <div className="p-5 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Interactive Policy Toggles */}
        <div className="lg:col-span-5 space-y-3">
          <div className="font-['JetBrains_Mono'] text-[10.5px] uppercase tracking-[0.14em] text-[#A1A6B3] mb-1">
            TOGGLE GOVERNANCE CONTROLS
          </div>

          {CONTROL_ITEMS.map((item) => {
            const active = controls[item.key];
            return (
              <button
                key={item.key}
                type="button"
                role="switch"
                aria-checked={active}
                onClick={() => toggleControl(item.key)}
                className={`w-full text-left rounded-2xl border p-4 flex items-start justify-between gap-3 transition-colors ${
                  active
                    ? "bg-[#1B1C22] border-emerald-500/35"
                    : "bg-[#181517] border-[rgba(205,94,51,0.45)]"
                }`}
              >
                <div>
                  <div className="text-sm font-medium text-white mb-1">{item.label}</div>
                  <p className="text-xs text-[#A1A6B3] leading-relaxed">{item.desc}</p>
                </div>
                <span
                  className={`shrink-0 mt-0.5 w-11 h-6 rounded-full p-0.5 transition-colors flex items-center ${
                    active ? "bg-emerald-500 justify-end" : "bg-white/15 justify-start"
                  }`}
                >
                  <span className="w-5 h-5 rounded-full bg-white shadow-xs block" />
                </span>
              </button>
            );
          })}
        </div>

        {/* Right: Compliance Readiness + Live Audit Log */}
        <div className="lg:col-span-7 space-y-4">
          <div className="rounded-2xl bg-[#1B1C22] border border-white/10 p-4 flex items-start gap-3">
            {enabledCount === 4 ? (
              <CheckCircle2 size={18} className="text-emerald-400 shrink-0 mt-0.5" />
            ) : (
              <ShieldAlert size={18} className="text-[#F4A282] shrink-0 mt-0.5" />
            )}
            <div>
              <div className="font-['JetBrains_Mono'] text-[10.5px] uppercase tracking-[0.12em] text-white mb-1">
                LIVE COMPLIANCE READINESS
              </div>
              <p className="text-xs text-[#D1D5DB] leading-relaxed">{readiness.summary}</p>
            </div>
          </div>

          <div className="rounded-2xl bg-[#0D0E12] border border-white/10 overflow-hidden">
            <div className="px-4 py-3 border-b border-white/10 flex items-center justify-between">
              <span className="font-['JetBrains_Mono'] text-[10.5px] uppercase tracking-[0.12em] text-[#A1A6B3]">
                SAMPLE IMMUTABLE AUDIT LOG STREAM
              </span>
              <span className="font-['JetBrains_Mono'] text-[10px] text-[#6B7280]">
                4 RECENT EVENTS
              </span>
            </div>

            <div className="divide-y divide-white/5">
              {auditRows.map((row) => (
                <div
                  key={row.id}
                  className="px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                >
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2 font-['JetBrains_Mono'] text-[10.5px] text-[#A1A6B3]">
                      <span className="text-[#F4A282]">{row.id}</span>
                      <span>·</span>
                      <span>{row.actor}</span>
                    </div>
                    <p className="text-xs text-[#E5E7EB]">{row.event}</p>
                  </div>
                  <span
                    className={`self-start sm:self-center shrink-0 px-2.5 py-0.5 rounded-full font-['JetBrains_Mono'] text-[9.5px] font-semibold ${
                      row.safe
                        ? "bg-emerald-500/15 text-emerald-300"
                        : "bg-[rgba(205,94,51,0.25)] text-[#F4A282]"
                    }`}
                  >
                    {row.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
