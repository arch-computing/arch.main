import { FormEvent, useState } from "react";
import { Link } from "react-router";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  Activity,
  AlertCircle,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronRight,
  ClipboardList,
  Clock,
  FileText,
  Lock,
  MessageSquare,
  RotateCcw,
  ShieldCheck,
  Stethoscope,
  UserPlus,
} from "lucide-react";
import { CTASection } from "../../components/CTASection";
import { HeroAtmosphere } from "../../components/shared/HeroAtmosphere";

type RoleMode = "reception" | "clinician";
type TriagePriority = "Routine" | "Urgent";
type PatientStage = "Waiting" | "In Consultation" | "Discharged";
type QueueFilter = "All" | PatientStage;

interface ClinicalNote {
  id: string;
  author: string;
  timestamp: string;
  text: string;
}

interface PatientRecord {
  id: string;
  ticket: string;
  fullName: string;
  visitReason: string;
  priority: TriagePriority;
  stage: PatientStage;
  checkedInAt: string;
  syntheticPhone: string;
  notes: ClinicalNote[];
}

const INITIAL_PATIENTS: PatientRecord[] = [
  {
    id: "pat-101",
    ticket: "Q-101",
    fullName: "Kato Emmanuel",
    visitReason: "High fever (39.1°C) & suspected malaria RDT",
    priority: "Urgent",
    stage: "In Consultation",
    checkedInAt: "09:42 EAT",
    syntheticPhone: "+256 772 *** 218",
    notes: [
      {
        id: "note-1",
        author: "Duty Clinician",
        timestamp: "09:50 EAT",
        text: "Temp 39.1°C, BP 114/76. Ordered rapid malaria test & CBC; oral paracetamol administered.",
      },
    ],
  },
  {
    id: "pat-102",
    ticket: "Q-102",
    fullName: "Nakato Sylvia",
    visitReason: "Antenatal clinic follow-up (Week 28)",
    priority: "Routine",
    stage: "Waiting",
    checkedInAt: "10:05 EAT",
    syntheticPhone: "+256 704 *** 519",
    notes: [],
  },
  {
    id: "pat-103",
    ticket: "Q-103",
    fullName: "Mugisha Brian",
    visitReason: "Acute asthma wheeze & nebulizer review",
    priority: "Urgent",
    stage: "Waiting",
    checkedInAt: "10:14 EAT",
    syntheticPhone: "+256 782 *** 804",
    notes: [
      {
        id: "note-2",
        author: "Duty Clinician",
        timestamp: "10:16 EAT",
        text: "SpO2 94% on room air at triage; prioritized for immediate Room 2 nebulization.",
      },
    ],
  },
  {
    id: "pat-104",
    ticket: "Q-104",
    fullName: "Achieng Beatrice",
    visitReason: "Blood pressure refill & glucose check",
    priority: "Routine",
    stage: "Discharged",
    checkedInAt: "09:10 EAT",
    syntheticPhone: "+256 751 *** 390",
    notes: [
      {
        id: "note-3",
        author: "Duty Clinician",
        timestamp: "09:34 EAT",
        text: "BP 126/80, fasting glucose 5.4 mmol/L. 30-day prescription issued; review in 4 weeks.",
      },
    ],
  },
];

const QUICK_WALKIN_PRESETS: { fullName: string; visitReason: string; priority: TriagePriority }[] = [
  {
    fullName: "Namukasa Grace",
    visitReason: "Paediatric cough & earache (4 yrs)",
    priority: "Urgent",
  },
  {
    fullName: "Okello David",
    visitReason: "Annual medical fitness checkup",
    priority: "Routine",
  },
];

const STAGE_ORDER: PatientStage[] = ["Waiting", "In Consultation", "Discharged"];

export function ClinicPatientOpsDemo() {
  const reduceMotion = useReducedMotion();
  const [role, setRole] = useState<RoleMode>("reception");
  const [patients, setPatients] = useState<PatientRecord[]>(INITIAL_PATIENTS);
  const [selectedPatientId, setSelectedPatientId] = useState<string>("pat-102");
  const [queueFilter, setQueueFilter] = useState<QueueFilter>("All");

  // Reception intake form state
  const [fullName, setFullName] = useState<string>("");
  const [visitReason, setVisitReason] = useState<string>("");
  const [priority, setPriority] = useState<TriagePriority>("Routine");
  const [formError, setFormError] = useState<string>("");
  const [whatsappDispatchedId, setWhatsappDispatchedId] = useState<string | null>(null);

  // Clinician note editor state
  const [noteDraft, setNoteDraft] = useState<string>("");

  const counts = {
    All: patients.length,
    Waiting: patients.filter((p) => p.stage === "Waiting").length,
    "In Consultation": patients.filter((p) => p.stage === "In Consultation").length,
    Discharged: patients.filter((p) => p.stage === "Discharged").length,
    Urgent: patients.filter((p) => p.priority === "Urgent" && p.stage !== "Discharged").length,
  };

  const filteredPatients = patients.filter((p) =>
    queueFilter === "All" ? true : p.stage === queueFilter
  );

  const selectedPatient =
    patients.find((p) => p.id === selectedPatientId) ?? patients[0] ?? null;

  const handleAddWalkIn = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = fullName.trim();
    const trimmedReason = visitReason.trim();

    if (!trimmedName || !trimmedReason) {
      setFormError("Enter both a synthetic Full Name and Visit Reason to queue a walk-in.");
      return;
    }

    const nextNumber = 101 + patients.length;
    const now = new Date();
    const timeStr = `${now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })} EAT`;

    const newPatient: PatientRecord = {
      id: `pat-${Date.now()}`,
      ticket: `Q-${nextNumber}`,
      fullName: trimmedName,
      visitReason: trimmedReason,
      priority,
      stage: "Waiting",
      checkedInAt: timeStr,
      syntheticPhone: `+256 77${(nextNumber % 8) + 1} *** ${120 + (nextNumber % 80)}`,
      notes: [],
    };

    setPatients((prev) => [newPatient, ...prev]);
    setSelectedPatientId(newPatient.id);
    setFullName("");
    setVisitReason("");
    setPriority("Routine");
    setFormError("");
    setWhatsappDispatchedId(null);
  };

  const handleStageChange = (patientId: string, nextStage: PatientStage) => {
    if (role !== "clinician") return;
    setPatients((prev) =>
      prev.map((p) => (p.id === patientId ? { ...p, stage: nextStage } : p))
    );
  };

  const handleAddClinicalNote = (e: FormEvent) => {
    e.preventDefault();
    if (role !== "clinician" || !selectedPatient) return;
    const trimmed = noteDraft.trim();
    if (!trimmed) return;

    const now = new Date();
    const timestamp = `${now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })} EAT`;

    const newNote: ClinicalNote = {
      id: `note-${Date.now()}`,
      author: "Duty Clinician",
      timestamp,
      text: trimmed,
    };

    setPatients((prev) =>
      prev.map((p) =>
        p.id === selectedPatient.id ? { ...p, notes: [newNote, ...p.notes] } : p
      )
    );
    setNoteDraft("");
  };

  const handleResetDemo = () => {
    setPatients(INITIAL_PATIENTS);
    setSelectedPatientId("pat-102");
    setQueueFilter("All");
    setFullName("");
    setVisitReason("");
    setPriority("Routine");
    setNoteDraft("");
    setFormError("");
    setWhatsappDispatchedId(null);
  };

  const previewTarget = selectedPatient;
  const whatsappPreviewText = previewTarget
    ? `Kampala Care Clinic (Demo)\nHello ${previewTarget.fullName},\nYour walk-in check-in is confirmed.\n• Ticket: ${previewTarget.ticket}\n• Triage: ${previewTarget.priority}\n• Reason: ${previewTarget.visitReason}\n• Est. Wait: ${
        previewTarget.priority === "Urgent" ? "5–10 mins (Priority)" : "20–30 mins"
      }\nPlease present ${previewTarget.ticket} at Triage Desk 1.`
    : "";

  return (
    <div className="bg-white text-[#121317]">
      {/* Header & Breadcrumb */}
      <section className="relative overflow-hidden pt-28 md:pt-32 pb-10 md:pb-12">
        <HeroAtmosphere variant="healthcare" />
        <div className="relative z-10 px-6 md:px-12 max-w-7xl mx-auto">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 text-xs text-[#6B7280] mb-6"
        >
          <Link to="/" className="hover:text-[#121317] transition-colors">
            Home
          </Link>
          <ChevronRight size={12} className="opacity-50" />
          <Link to="/#interactive-demos" className="hover:text-[#121317] transition-colors">
            Live Demos
          </Link>
          <ChevronRight size={12} className="opacity-50" />
          <span className="text-[#121317] font-medium">Clinic Intake &amp; Patient Queue</span>
        </nav>

        <div className="flex flex-wrap items-center gap-2.5 mb-5">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F8F9FC] border border-[rgba(18,19,23,0.08)] font-['JetBrains_Mono'] text-[11px] font-medium uppercase tracking-[0.14em] text-[#45474D]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#CD5E33]" />
            HEALTHCARE OPERATIONS · LIVE SANDBOX
          </span>
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-[rgba(205,94,51,0.1)] border border-[rgba(205,94,51,0.22)] font-['JetBrains_Mono'] text-[11px] font-semibold uppercase tracking-[0.12em] text-[#B54D25]">
            Role-Scoped Access
          </span>
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#EFF2F7] text-[12px] font-medium text-[#121317]">
            2–4 weeks standard · 1–2 weeks Aura AI Beta WhatsApp triage
          </span>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <h1 className="text-3xl sm:text-4xl md:text-[50px] font-[450] tracking-[-0.03em] leading-[1.08] text-[#121317] mb-4">
              Clinic Intake, Triage &amp; Patient Queue Sandbox
            </h1>
            <p className="text-base md:text-lg text-[#45474D] leading-[1.6]">
              Switch between Front Desk Reception and Duty Clinician views to test walk-in registration, triage prioritization, WhatsApp confirmation previews, consultation stage updates, and role-locked clinical notes.
            </p>
          </div>

          <button
            type="button"
            onClick={handleResetDemo}
            className="px-4 py-2.5 rounded-full bg-[#F8F9FC] hover:bg-[#EFF2F7] border border-[rgba(18,19,23,0.1)] text-xs font-medium text-[#121317] inline-flex items-center gap-2 shrink-0 self-start lg:self-auto transition-colors"
          >
            <RotateCcw size={13} />
            <span>Reset Synthetic Queue</span>
          </button>
        </div>
        </div>
      </section>

      {/* Interactive Healthcare Sandbox */}
      <section className="py-10 md:py-14 bg-[#F8F9FC] border-t border-[rgba(18,19,23,0.08)]">
        <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-6">
          {/* Role Switcher & Queue Metrics Bar */}
          <div className="rounded-3xl bg-[#121317] text-white p-5 md:p-6 border border-white/10 shadow-xl">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
              {/* Role Switcher */}
              <div className="space-y-2">
                <div className="font-['JetBrains_Mono'] text-[10.5px] uppercase tracking-[0.14em] text-[#A1A6B3]">
                  ACTIVE OPERATOR ROLE (RBAC BOUNDARY)
                </div>
                <div
                  role="tablist"
                  aria-label="Operator Role Switcher"
                  className="inline-flex flex-wrap p-1 rounded-2xl bg-[#1D1F27] border border-white/10 gap-1"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={role === "reception"}
                    onClick={() => setRole("reception")}
                    className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium inline-flex items-center gap-2 active:scale-[0.98] transition-all ${
                      role === "reception"
                        ? "bg-[#CD5E33] text-white shadow-sm"
                        : "text-[#C7CBD6] hover:text-white"
                    }`}
                  >
                    <ClipboardList size={15} className="shrink-0" />
                    <span>Front Desk Reception</span>
                  </button>

                  <button
                    type="button"
                    role="tab"
                    aria-selected={role === "clinician"}
                    onClick={() => setRole("clinician")}
                    className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium inline-flex items-center gap-2 active:scale-[0.98] transition-all ${
                      role === "clinician"
                        ? "bg-[#CD5E33] text-white shadow-sm"
                        : "text-[#C7CBD6] hover:text-white"
                    }`}
                  >
                    <Stethoscope size={15} className="shrink-0" />
                    <span>Duty Clinician</span>
                  </button>
                </div>
              </div>

              {/* Live Queue Counters */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="rounded-2xl bg-[#1A1C23] border border-white/10 px-4 py-2.5">
                  <div className="font-['JetBrains_Mono'] text-[10px] text-[#A1A6B3] uppercase">
                    WAITING
                  </div>
                  <div className="text-xl font-semibold text-white mt-0.5">{counts.Waiting}</div>
                </div>
                <div className="rounded-2xl bg-[#1A1C23] border border-white/10 px-4 py-2.5">
                  <div className="font-['JetBrains_Mono'] text-[10px] text-[#A1A6B3] uppercase">
                    IN CONSULT
                  </div>
                  <div className="text-xl font-semibold text-white mt-0.5">
                    {counts["In Consultation"]}
                  </div>
                </div>
                <div className="rounded-2xl bg-[#1A1C23] border border-white/10 px-4 py-2.5">
                  <div className="font-['JetBrains_Mono'] text-[10px] text-[#A1A6B3] uppercase">
                    DISCHARGED
                  </div>
                  <div className="text-xl font-semibold text-emerald-400 mt-0.5">
                    {counts.Discharged}
                  </div>
                </div>
                <div className="rounded-2xl bg-[#1A1C23] border border-[rgba(205,94,51,0.35)] px-4 py-2.5">
                  <div className="font-['JetBrains_Mono'] text-[10px] text-[#F4A282] uppercase">
                    ACTIVE URGENT
                  </div>
                  <div className="text-xl font-semibold text-[#F4A282] mt-0.5">
                    {counts.Urgent}
                  </div>
                </div>
              </div>
            </div>

            {/* Active Role Scope Strip */}
            <div className="mt-4 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs">
              <div className="inline-flex items-center gap-2 text-[#D1D5DB]">
                <ShieldCheck size={14} className="text-emerald-400 shrink-0" />
                {role === "reception" ? (
                  <span>
                    <strong className="text-white">Reception Scope:</strong> Register walk-ins, assign triage priority, and preview WhatsApp confirmations.{" "}
                    <span className="text-[#F4A282]">Clinical notes &amp; diagnosis records are locked.</span>
                  </span>
                ) : (
                  <span>
                    <strong className="text-white">Clinician Scope:</strong> Filter patient queue, transition consultation stages, and view or log encrypted clinical notes.
                  </span>
                )}
              </div>
              <span className="font-['JetBrains_Mono'] text-[10.5px] text-[#A1A6B3]">
                SYNTHETIC DEMO DATA ONLY · NO REAL PHI
              </span>
            </div>
          </div>

          {/* Role-Specific Workspace */}
          <AnimatePresence mode="wait">
            {role === "reception" ? (
              <motion.div
                key="reception-view"
                initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                transition={{ duration: 0.18 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6"
              >
                {/* Left: Add Synthetic Walk-In Form */}
                <div className="lg:col-span-5 rounded-3xl bg-white border border-[rgba(18,19,23,0.08)] p-6 md:p-7 shadow-sm space-y-5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-xl bg-[#FAF6F3] border border-[rgba(205,94,51,0.25)] flex items-center justify-center">
                        <UserPlus size={17} className="text-[#CD5E33]" />
                      </div>
                      <div>
                        <h2 className="text-base font-semibold text-[#121317]">
                          Register Walk-In Patient
                        </h2>
                        <p className="text-xs text-[#6B7280]">
                          Front Desk Intake &amp; Triage Assignment
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Quick-Fill Synthetic Chips */}
                  <div className="space-y-1.5">
                    <div className="font-['JetBrains_Mono'] text-[10px] uppercase tracking-wider text-[#6B7280]">
                      QUICK SYNTHETIC SAMPLES
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {QUICK_WALKIN_PRESETS.map((preset) => (
                        <button
                          key={preset.fullName}
                          type="button"
                          onClick={() => {
                            setFullName(preset.fullName);
                            setVisitReason(preset.visitReason);
                            setPriority(preset.priority);
                            setFormError("");
                          }}
                          className="px-3 py-1.5 rounded-full bg-[#F8F9FC] hover:bg-[#EFF2F7] border border-[rgba(18,19,23,0.08)] text-xs text-[#121317] transition-colors"
                        >
                          + {preset.fullName} ({preset.priority})
                        </button>
                      ))}
                    </div>
                  </div>

                  <form onSubmit={handleAddWalkIn} className="space-y-4">
                    <div>
                      <label
                        htmlFor="walkin-full-name"
                        className="block text-xs font-medium text-[#121317] mb-1.5"
                      >
                        Full Name (Synthetic)
                      </label>
                      <input
                        id="walkin-full-name"
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="e.g. Ssentongo Moses"
                        className="w-full px-4 py-2.5 rounded-xl bg-[#F8F9FC] border border-[rgba(18,19,23,0.12)] text-sm text-[#121317] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#CD5E33]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="walkin-visit-reason"
                        className="block text-xs font-medium text-[#121317] mb-1.5"
                      >
                        Visit Reason
                      </label>
                      <textarea
                        id="walkin-visit-reason"
                        rows={2}
                        value={visitReason}
                        onChange={(e) => setVisitReason(e.target.value)}
                        placeholder="e.g. Persistent fever since yesterday & headache"
                        className="w-full px-4 py-2.5 rounded-xl bg-[#F8F9FC] border border-[rgba(18,19,23,0.12)] text-sm text-[#121317] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#CD5E33]"
                      />
                    </div>

                    <div>
                      <span className="block text-xs font-medium text-[#121317] mb-2">
                        Triage Priority
                      </span>
                      <div className="grid grid-cols-2 gap-2.5">
                        {(["Routine", "Urgent"] as const).map((level) => {
                          const selected = priority === level;
                          return (
                            <button
                              key={level}
                              type="button"
                              onClick={() => setPriority(level)}
                              className={`py-2.5 px-4 rounded-xl border text-xs font-medium inline-flex items-center justify-center gap-2 transition-all ${
                                selected
                                  ? level === "Urgent"
                                    ? "bg-[#CD5E33] text-white border-[#CD5E33]"
                                    : "bg-[#121317] text-white border-[#121317]"
                                  : "bg-[#F8F9FC] text-[#45474D] border-[rgba(18,19,23,0.1)] hover:border-[rgba(18,19,23,0.25)]"
                              }`}
                            >
                              {level === "Urgent" ? (
                                <AlertCircle size={14} />
                              ) : (
                                <Clock size={14} />
                              )}
                              <span>{level}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {formError && (
                      <div className="rounded-xl bg-[rgba(205,94,51,0.1)] border border-[rgba(205,94,51,0.3)] px-3.5 py-2 text-xs text-[#B54D25]">
                        {formError}
                      </div>
                    )}

                    <button
                      type="submit"
                      className="w-full py-3 px-5 rounded-full bg-[#CD5E33] hover:bg-[#B54D25] text-white text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors"
                    >
                      <UserPlus size={15} />
                      <span>Add Walk-In to Queue</span>
                    </button>
                  </form>

                  {/* Locked Clinical Notes Notice in Reception */}
                  <div className="rounded-2xl bg-[#FAF6F3] border border-[rgba(205,94,51,0.22)] p-4 flex items-start gap-3">
                    <Lock size={16} className="text-[#CD5E33] shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <div className="text-xs font-semibold text-[#121317]">
                        Clinical Notes Locked for Front Desk Reception
                      </div>
                      <p className="text-[11.5px] text-[#45474D] leading-relaxed">
                        Reception staff can check patients in and confirm queue tickets, but consultation notes remain hidden unless switched to{" "}
                        <button
                          type="button"
                          onClick={() => setRole("clinician")}
                          className="font-semibold text-[#CD5E33] underline underline-offset-2"
                        >
                          Duty Clinician
                        </button>
                        .
                      </p>
                    </div>
                  </div>
                </div>

                {/* Right: Structured WhatsApp Preview + Reception Queue List */}
                <div className="lg:col-span-7 space-y-6">
                  {/* WhatsApp Confirmation Preview */}
                  <div className="rounded-3xl bg-white border border-[rgba(18,19,23,0.08)] p-6 md:p-7 shadow-sm space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center">
                          <MessageSquare size={17} className="text-emerald-700" />
                        </div>
                        <div>
                          <h2 className="text-base font-semibold text-[#121317]">
                            Structured WhatsApp Appointment Confirmation
                          </h2>
                          <p className="text-xs text-[#6B7280]">
                            Click any patient below to preview their automated WhatsApp ticket
                          </p>
                        </div>
                      </div>

                      {previewTarget && (
                        <span className="font-['JetBrains_Mono'] text-[10.5px] px-2.5 py-1 rounded-full bg-[#F8F9FC] border border-[rgba(18,19,23,0.08)] text-[#45474D]">
                          TO: {previewTarget.syntheticPhone}
                        </span>
                      )}
                    </div>

                    {previewTarget && (
                      <div className="rounded-2xl bg-[#121317] text-white p-5 space-y-3">
                        <div className="flex items-center justify-between text-[11px] font-['JetBrains_Mono'] text-[#A1A6B3]">
                          <span>WHATSAPP BUSINESS TEMPLATE · TICKET {previewTarget.ticket}</span>
                          <span
                            className={
                              previewTarget.priority === "Urgent"
                                ? "text-[#F4A282]"
                                : "text-emerald-400"
                            }
                          >
                            {previewTarget.priority.toUpperCase()}
                          </span>
                        </div>

                        <pre className="whitespace-pre-wrap font-sans text-xs sm:text-[13px] text-[#E5E7EB] leading-relaxed bg-[#1A1C23] border border-white/10 rounded-xl p-4">
                          {whatsappPreviewText}
                        </pre>

                        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                          <span className="text-[11px] text-[#A1A6B3]">
                            Structured payload ready for WhatsApp Business API dispatch
                          </span>
                          <button
                            type="button"
                            onClick={() => setWhatsappDispatchedId(previewTarget.id)}
                            className={`px-4 py-2 rounded-full text-xs font-medium inline-flex items-center gap-1.5 transition-colors ${
                              whatsappDispatchedId === previewTarget.id
                                ? "bg-emerald-600 text-white"
                                : "bg-[#CD5E33] hover:bg-[#B54D25] text-white"
                            }`}
                          >
                            {whatsappDispatchedId === previewTarget.id ? (
                              <>
                                <Check size={13} />
                                <span>Confirmation Queued (Demo)</span>
                              </>
                            ) : (
                              <>
                                <MessageSquare size={13} />
                                <span>Simulate WhatsApp Send</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Reception Queue Roster (Stages Visible, Notes Locked) */}
                  <div className="rounded-3xl bg-white border border-[rgba(18,19,23,0.08)] p-6 shadow-sm space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-sm font-semibold text-[#121317]">
                        Live Reception Queue ({patients.length})
                      </h3>
                      <span className="font-['JetBrains_Mono'] text-[10.5px] text-[#6B7280]">
                        SELECT ROW TO PREVIEW WHATSAPP TICKET
                      </span>
                    </div>

                    <div className="space-y-2.5">
                      {patients.map((patient) => {
                        const isSelected = selectedPatient?.id === patient.id;
                        return (
                          <button
                            key={patient.id}
                            type="button"
                            onClick={() => setSelectedPatientId(patient.id)}
                            className={`w-full text-left rounded-2xl p-3.5 border transition-all ${
                              isSelected
                                ? "bg-[#FAF6F3] border-[#CD5E33]"
                                : "bg-[#F8F9FC] border-[rgba(18,19,23,0.08)] hover:border-[rgba(18,19,23,0.2)]"
                            }`}
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="font-['JetBrains_Mono'] text-[11px] font-semibold px-2 py-0.5 rounded bg-[#121317] text-white">
                                  {patient.ticket}
                                </span>
                                <span className="text-sm font-medium text-[#121317]">
                                  {patient.fullName}
                                </span>
                                <span
                                  className={`font-['JetBrains_Mono'] text-[10px] px-2 py-0.5 rounded-full font-medium ${
                                    patient.priority === "Urgent"
                                      ? "bg-[rgba(205,94,51,0.14)] text-[#B54D25]"
                                      : "bg-slate-200/80 text-[#45474D]"
                                  }`}
                                >
                                  {patient.priority}
                                </span>
                              </div>

                              <div className="flex items-center gap-2">
                                <span className="font-['JetBrains_Mono'] text-[10px] px-2.5 py-0.5 rounded-full bg-white border border-[rgba(18,19,23,0.1)] text-[#121317]">
                                  {patient.stage}
                                </span>
                                <span className="inline-flex items-center gap-1 text-[10.5px] text-[#6B7280]">
                                  <Lock size={11} />
                                  <span>Notes Locked</span>
                                </span>
                              </div>
                            </div>
                            <p className="text-xs text-[#45474D] mt-1.5">{patient.visitReason}</p>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="clinician-view"
                initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                transition={{ duration: 0.18 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6"
              >
                {/* Left: Queue Filter + Patient Stage Controls */}
                <div className="lg:col-span-7 rounded-3xl bg-white border border-[rgba(18,19,23,0.08)] p-6 md:p-7 shadow-sm space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-xl bg-[#FAF6F3] border border-[rgba(205,94,51,0.25)] flex items-center justify-center">
                        <Activity size={17} className="text-[#CD5E33]" />
                      </div>
                      <div>
                        <h2 className="text-base font-semibold text-[#121317]">
                          Clinician Patient Queue
                        </h2>
                        <p className="text-xs text-[#6B7280]">
                          Filter by stage, advance patients, or select to document clinical notes
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Queue Filter Pills */}
                  <div className="flex flex-wrap gap-2">
                    {(["All", "Waiting", "In Consultation", "Discharged"] as const).map((f) => {
                      const active = queueFilter === f;
                      return (
                        <button
                          key={f}
                          type="button"
                          onClick={() => setQueueFilter(f)}
                          className={`px-3.5 py-1.5 rounded-full text-xs font-medium inline-flex items-center gap-1.5 transition-colors ${
                            active
                              ? "bg-[#121317] text-white"
                              : "bg-[#F8F9FC] text-[#45474D] border border-[rgba(18,19,23,0.1)] hover:bg-[#EFF2F7]"
                          }`}
                        >
                          <span>{f}</span>
                          <span
                            className={`font-['JetBrains_Mono'] text-[10px] px-1.5 py-0.2 rounded-full ${
                              active ? "bg-white/20 text-white" : "bg-white text-[#121317]"
                            }`}
                          >
                            {counts[f]}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Filtered Queue List */}
                  <div className="space-y-3">
                    {filteredPatients.length === 0 ? (
                      <div className="rounded-2xl bg-[#F8F9FC] border border-[rgba(18,19,23,0.08)] p-8 text-center text-xs text-[#6B7280]">
                        No patients currently in the &ldquo;{queueFilter}&rdquo; stage.
                      </div>
                    ) : (
                      filteredPatients.map((patient) => {
                        const isSelected = selectedPatient?.id === patient.id;
                        return (
                          <div
                            key={patient.id}
                            onClick={() => setSelectedPatientId(patient.id)}
                            role="button"
                            tabIndex={0}
                            onKeyDown={(e) => {
                              if (e.key === "Enter" || e.key === " ") {
                                e.preventDefault();
                                setSelectedPatientId(patient.id);
                              }
                            }}
                            className={`rounded-2xl p-4 border transition-all cursor-pointer ${
                              isSelected
                                ? "bg-[#FAF6F3] border-[#CD5E33] shadow-sm"
                                : "bg-[#F8F9FC] border-[rgba(18,19,23,0.08)] hover:border-[rgba(18,19,23,0.22)]"
                            }`}
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="font-['JetBrains_Mono'] text-[11px] font-semibold px-2 py-0.5 rounded bg-[#121317] text-white">
                                  {patient.ticket}
                                </span>
                                <span className="text-sm font-semibold text-[#121317]">
                                  {patient.fullName}
                                </span>
                                <span
                                  className={`font-['JetBrains_Mono'] text-[10px] px-2 py-0.5 rounded-full font-medium ${
                                    patient.priority === "Urgent"
                                      ? "bg-[rgba(205,94,51,0.16)] text-[#B54D25]"
                                      : "bg-slate-200/80 text-[#45474D]"
                                  }`}
                                >
                                  {patient.priority}
                                </span>
                              </div>
                              <span className="font-['JetBrains_Mono'] text-[10.5px] text-[#6B7280]">
                                Checked in {patient.checkedInAt} · {patient.notes.length} note(s)
                              </span>
                            </div>

                            <p className="text-xs text-[#45474D] mb-3">{patient.visitReason}</p>

                            {/* Stage Transition Buttons */}
                            <div
                              className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-[rgba(18,19,23,0.07)]"
                              onClick={(e) => e.stopPropagation()}
                            >
                              <span className="font-['JetBrains_Mono'] text-[10px] uppercase text-[#6B7280] mr-1">
                                STAGE:
                              </span>
                              {STAGE_ORDER.map((stage) => {
                                const activeStage = patient.stage === stage;
                                return (
                                  <button
                                    key={stage}
                                    type="button"
                                    onClick={() => handleStageChange(patient.id, stage)}
                                    className={`px-3 py-1 rounded-full text-[11px] font-medium transition-colors ${
                                      activeStage
                                        ? stage === "Discharged"
                                          ? "bg-emerald-600 text-white"
                                          : stage === "In Consultation"
                                          ? "bg-[#CD5E33] text-white"
                                          : "bg-[#121317] text-white"
                                        : "bg-white text-[#45474D] border border-[rgba(18,19,23,0.12)] hover:border-[#121317]"
                                    }`}
                                  >
                                    {stage}
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        );
                      })
                    )}
                  </div>
                </div>

                {/* Right: Role-Scoped Clinical Notes Panel */}
                <div className="lg:col-span-5 rounded-3xl bg-[#121317] text-white border border-white/10 p-6 md:p-7 shadow-xl space-y-5 self-start">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <FileText size={17} className="text-[#CD5E33]" />
                      <div>
                        <h2 className="text-base font-semibold text-white">
                          Role-Scoped Clinical Notes
                        </h2>
                        <p className="text-xs text-[#A1A6B3]">
                          Visible &amp; editable only to Duty Clinician
                        </p>
                      </div>
                    </div>
                    <span className="font-['JetBrains_Mono'] text-[10px] px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-300">
                      CLINICIAN UNLOCKED
                    </span>
                  </div>

                  {selectedPatient ? (
                    <>
                      <div className="rounded-2xl bg-[#1A1C23] border border-white/10 p-4 space-y-1.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-['JetBrains_Mono'] text-xs text-[#F4A282]">
                            {selectedPatient.ticket} · {selectedPatient.priority.toUpperCase()}
                          </span>
                          <span className="font-['JetBrains_Mono'] text-[10.5px] px-2 py-0.5 rounded bg-white/10 text-white">
                            {selectedPatient.stage}
                          </span>
                        </div>
                        <div className="text-sm font-medium text-white">
                          {selectedPatient.fullName}
                        </div>
                        <div className="text-xs text-[#A1A6B3]">
                          Presenting complaint: {selectedPatient.visitReason}
                        </div>
                      </div>

                      <form onSubmit={handleAddClinicalNote} className="space-y-3">
                        <div className="flex flex-wrap gap-1.5">
                          {[
                            "Vitals stable · Lab tests ordered",
                            "Rx dispensed · Review in 7 days",
                            "Observation complete · Cleared for discharge",
                          ].map((snippet) => (
                            <button
                              key={snippet}
                              type="button"
                              onClick={() => setNoteDraft(snippet)}
                              className="px-2.5 py-1 rounded-full bg-white/5 hover:bg-white/15 border border-white/10 text-[11px] text-[#D1D5DB] transition-colors"
                            >
                              + {snippet}
                            </button>
                          ))}
                        </div>

                        <textarea
                          rows={3}
                          value={noteDraft}
                          onChange={(e) => setNoteDraft(e.target.value)}
                          placeholder={`Log clinical note for ${selectedPatient.fullName}...`}
                          className="w-full px-4 py-3 rounded-xl bg-[#0D0E12] border border-white/15 text-xs sm:text-sm text-white placeholder:text-[#6B7280] focus:outline-none focus:border-[#CD5E33]"
                        />

                        <button
                          type="submit"
                          disabled={!noteDraft.trim()}
                          className="w-full py-2.5 px-4 rounded-full bg-[#CD5E33] hover:bg-[#B54D25] disabled:opacity-45 disabled:cursor-not-allowed text-white text-xs sm:text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors"
                        >
                          <CheckCircle2 size={15} />
                          <span>Save Clinical Note</span>
                        </button>
                      </form>

                      <div className="space-y-2.5 pt-2 border-t border-white/10">
                        <div className="font-['JetBrains_Mono'] text-[10.5px] uppercase tracking-wider text-[#A1A6B3]">
                          CLINICAL LOG ({selectedPatient.notes.length})
                        </div>

                        {selectedPatient.notes.length === 0 ? (
                          <div className="rounded-xl bg-[#1A1C23] border border-white/10 p-4 text-xs text-[#8E94A4]">
                            No clinical notes recorded yet for {selectedPatient.ticket}.
                          </div>
                        ) : (
                          <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                            {selectedPatient.notes.map((note) => (
                              <div
                                key={note.id}
                                className="rounded-xl bg-[#1A1C23] border border-white/10 p-3 space-y-1"
                              >
                                <div className="flex items-center justify-between font-['JetBrains_Mono'] text-[10px] text-[#F4A282]">
                                  <span>{note.author}</span>
                                  <span className="text-[#8E94A4]">{note.timestamp}</span>
                                </div>
                                <p className="text-xs text-[#E5E7EB] leading-relaxed">{note.text}</p>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </>
                  ) : null}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Arch Computing Architecture & Delivery Banner */}
          <div className="rounded-2xl bg-[#FAF6F3] border border-[rgba(205,94,51,0.2)] p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-2xl space-y-1.5">
              <div className="font-['JetBrains_Mono'] text-[11px] font-semibold uppercase tracking-[0.14em] text-[#CD5E33]">
                ARCH COMPUTING · HEALTHCARE &amp; INTERNAL OPS ARCHITECTURE
              </div>
              <p className="text-sm md:text-[15px] text-[#121317] leading-relaxed">
                Engineered in Kampala &amp; Mukono (3 years experience). Role-scoped clinical &amp; clinic queue platforms ship in 2–4 weeks (with optional 1–2 week Aura AI Beta WhatsApp intake triage), milestone-billed via Mobile Money (MTN MoMo &amp; Airtel Money) or Card, with 100% Source Code &amp; Design ownership.
              </p>
            </div>
            <Link
              to="/contact"
              className="px-6 py-3 rounded-full bg-[#121317] hover:bg-[#2F3034] text-white text-sm font-medium inline-flex items-center gap-2 shrink-0 self-start md:self-center transition-colors"
            >
              <span>Scope a Clinic System</span>
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
