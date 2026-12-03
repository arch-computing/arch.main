import { FormEvent, useState } from "react";
import { Link } from "react-router";
import {
  Activity,
  AlertCircle,
  Calendar,
  CheckCircle2,
  ChevronRight,
  ClipboardList,
  Clock,
  FileText,
  FlaskConical,
  Lock,
  MessageSquare,
  Pill,
  RotateCcw,
  ShieldCheck,
  Stethoscope,
  UserCheck,
  UserPlus,
} from "lucide-react";
import { CTASection } from "../../components/CTASection";

type RoleMode = "reception" | "clinician" | "patient" | "pharmacy";
type TriagePriority = "Routine" | "Urgent";
type PatientStage = "Waiting" | "In Consultation" | "Discharged";
type QueueFilter = "All" | PatientStage;

interface ClinicalNote {
  id: string;
  author: string;
  timestamp: string;
  text: string;
}

interface PrescriptionItem {
  id: string;
  patientName: string;
  medication: string;
  dosage: string;
  costUgx: number;
  dispensed: boolean;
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

const CARE_DEPARTMENTS = [
  {
    title: "Outpatient Consultations",
    specialist: "Dr. M. Ssemogerere · UMDPC Verified",
    desc: "Private consultation rooms with vitals logging, diagnosis coding, and strict RBAC access lock.",
    image: "/assets/arch/demos/clinic-consultation.jpg",
    badge: "GENERAL & INTERNAL MED",
  },
  {
    title: "Rapid Diagnostics & Lab",
    specialist: "Dr. S. Namono · Paediatrics & Antenatal",
    desc: "Same-visit Malaria RDT, CBC hematology, fasting glucose & antenatal screening tracked cleanly.",
    image: "/assets/arch/demos/clinic-diagnostics-lab.jpg",
    badge: "POINT-OF-CARE LAB",
  },
  {
    title: "Clinical Pharmacy & Billing",
    specialist: "Pharm. D. Kizza · NDA Licensed",
    desc: "Clinician e-prescriptions flow straight to pharmacy dispensing with MoMo, Airtel & insurance billing.",
    image: "/assets/arch/demos/clinic-pharmacy.jpg",
    badge: "DISPENSARY SYNC",
  },
];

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

const INITIAL_RX: PrescriptionItem[] = [
  {
    id: "rx-1",
    patientName: "Kato Emmanuel (Q-101)",
    medication: "Coartem 80/480mg + Paracetamol 500mg",
    dosage: "1 tab twice daily × 3 days",
    costUgx: 38000,
    dispensed: false,
  },
  {
    id: "rx-2",
    patientName: "Achieng Beatrice (Q-104)",
    medication: "Amlodipine 5mg (30-Day Refill)",
    dosage: "1 tab every morning",
    costUgx: 24000,
    dispensed: true,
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

  // Clinician & Pharmacy state
  const [noteDraft, setNoteDraft] = useState<string>("");
  const [prescriptions, setPrescriptions] = useState<PrescriptionItem[]>(INITIAL_RX);
  const [newRxMed, setNewRxMed] = useState("Amoxicillin 500mg Caps");
  const [labOrdered, setLabOrdered] = useState(false);

  // Patient self-service booking
  const [bookedSlot, setBookedSlot] = useState<string | null>(null);
  const [patientPaidCopay, setPatientPaidCopay] = useState(false);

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
        p.id === selectedPatient.id ? { ...p, notes: [...p.notes, newNote] } : p
      )
    );
    setNoteDraft("");
  };

  const handleSendRxToPharmacy = () => {
    if (!selectedPatient) return;
    setPrescriptions((prev) => [
      {
        id: `rx-${Date.now()}`,
        patientName: `${selectedPatient.fullName} (${selectedPatient.ticket})`,
        medication: newRxMed,
        dosage: "1 dose three times daily × 5 days",
        costUgx: 32000,
        dispensed: false,
      },
      ...prev,
    ]);
  };

  const handleResetDemo = () => {
    setPatients(INITIAL_PATIENTS);
    setSelectedPatientId("pat-102");
    setPrescriptions(INITIAL_RX);
    setQueueFilter("All");
    setFullName("");
    setVisitReason("");
    setPriority("Routine");
    setFormError("");
    setWhatsappDispatchedId(null);
    setBookedSlot(null);
    setPatientPaidCopay(false);
  };

  return (
    <div className="min-h-screen bg-[#F8F9FC] text-[#121317]">
      {/* Reassuring Full-Bleed Private Clinic Hero */}
      <section className="relative overflow-hidden pt-28 md:pt-36 pb-12 md:pb-16 bg-[#0F2420] text-white border-b border-white/10">
        <img
          src="/assets/arch/demos/clinic-hero.jpg"
          alt="Contemporary Private Clinic Care Lounge"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0B1D1A]/94 via-[#0B1D1A]/82 to-[#0B1D1A]/52"
        />
        <div className="relative z-10 px-6 md:px-12 max-w-7xl mx-auto">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs text-emerald-100/80 font-['JetBrains_Mono'] mb-6"
          >
            <Link to="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight size={12} className="opacity-50" />
            <Link to="/demos" className="hover:text-white transition-colors">
              Live Demos
            </Link>
            <ChevronRight size={12} className="opacity-50" />
            <span className="text-emerald-300 font-medium">Clinic Patient Ops</span>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <div className="flex flex-wrap items-center gap-2.5 mb-4">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/50 backdrop-blur-xs border border-emerald-400/50 font-['JetBrains_Mono'] text-[11px] font-semibold uppercase tracking-[0.12em] text-emerald-300">
                  <Activity size={13} /> HEALTHCARE RBAC &amp; CARE CONTINUITY
                </span>
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/10 backdrop-blur-xs text-xs font-medium text-emerald-50">
                  Reception · Clinician · Patient Portal · Pharmacy
                </span>
              </div>

              <h1 className="arch-display-xl text-white mb-4">
                Modern Outpatient Care — From Appointment to Pharmacy Dispensing.
              </h1>

              <p className="text-base md:text-[17px] text-emerald-50/90 leading-[1.6] max-w-2xl">
                Designed to build patient confidence from the first welcome screen: book UMDPC-verified specialists, register walk-ins cleanly, enforce strict clinician note privacy locks, and dispense prescriptions via MoMo or Card.
              </p>
            </div>

            <button
              type="button"
              onClick={handleResetDemo}
              className="px-4 py-2.5 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/20 text-xs font-medium text-white inline-flex items-center gap-2 shrink-0 self-start lg:self-auto transition-colors cursor-pointer"
            >
              <RotateCcw size={13} />
              <span>Reset Synthetic Queue</span>
            </button>
          </div>
        </div>
      </section>

      {/* Care Departments Visual Trust Strip */}
      <section className="py-10 bg-white border-b border-[rgba(18,19,23,0.08)] px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CARE_DEPARTMENTS.map((dept) => (
              <div
                key={dept.title}
                className="rounded-3xl bg-[#F8F9FC] border border-[rgba(18,19,23,0.08)] overflow-hidden flex flex-col"
              >
                <div className="relative aspect-[4/3] bg-slate-200 overflow-hidden">
                  <img
                    src={dept.image}
                    alt={dept.title}
                    loading="lazy"
                    className="w-full h-full object-cover object-center"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#0F2420]/90 text-emerald-300 font-['JetBrains_Mono'] text-[9.5px] font-semibold">
                    {dept.badge}
                  </span>
                </div>
                <div className="p-5 space-y-1.5">
                  <div className="text-xs font-medium text-emerald-800">{dept.specialist}</div>
                  <h2 className="text-base font-semibold text-[#121317]">{dept.title}</h2>
                  <p className="text-xs text-[#45474D] leading-relaxed">{dept.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive 4-Role Healthcare Sandbox */}
      <section className="py-10 md:py-14 bg-[#F8F9FC]">
        <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-6">
          {/* Role Switcher & Queue Metrics Bar */}
          <div className="rounded-3xl bg-[#121317] text-white p-5 md:p-6 border border-white/10 shadow-xl">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
              <div className="space-y-2">
                <div className="font-['JetBrains_Mono'] text-[10.5px] uppercase tracking-[0.14em] text-[#A1A6B3]">
                  TWO-SIDED CARE WORKSPACE (4 ROLE VIEWS)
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
                    className={`px-3.5 py-2.5 rounded-xl text-xs font-medium inline-flex items-center gap-2 cursor-pointer transition-all ${
                      role === "reception"
                        ? "bg-[#CD5E33] text-white"
                        : "text-[#C7CBD6] hover:text-white"
                    }`}
                  >
                    <ClipboardList size={14} />
                    <span>Front Desk Reception</span>
                  </button>

                  <button
                    type="button"
                    role="tab"
                    aria-selected={role === "clinician"}
                    onClick={() => setRole("clinician")}
                    className={`px-3.5 py-2.5 rounded-xl text-xs font-medium inline-flex items-center gap-2 cursor-pointer transition-all ${
                      role === "clinician"
                        ? "bg-[#CD5E33] text-white"
                        : "text-[#C7CBD6] hover:text-white"
                    }`}
                  >
                    <Stethoscope size={14} />
                    <span>Duty Clinician</span>
                  </button>

                  <button
                    type="button"
                    role="tab"
                    aria-selected={role === "patient"}
                    onClick={() => setRole("patient")}
                    className={`px-3.5 py-2.5 rounded-xl text-xs font-medium inline-flex items-center gap-2 cursor-pointer transition-all ${
                      role === "patient"
                        ? "bg-emerald-600 text-white"
                        : "text-[#C7CBD6] hover:text-white"
                    }`}
                  >
                    <UserCheck size={14} />
                    <span>Patient Portal</span>
                  </button>

                  <button
                    type="button"
                    role="tab"
                    aria-selected={role === "pharmacy"}
                    onClick={() => setRole("pharmacy")}
                    className={`px-3.5 py-2.5 rounded-xl text-xs font-medium inline-flex items-center gap-2 cursor-pointer transition-all ${
                      role === "pharmacy"
                        ? "bg-emerald-600 text-white"
                        : "text-[#C7CBD6] hover:text-white"
                    }`}
                  >
                    <Pill size={14} />
                    <span>Pharmacy &amp; Billing</span>
                  </button>
                </div>
              </div>

              {/* Live Queue Counters */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="rounded-2xl bg-[#1A1C23] border border-white/10 px-4 py-2.5">
                  <div className="font-['JetBrains_Mono'] text-[10px] text-[#A1A6B3]">WAITING</div>
                  <div className="text-xl font-semibold text-white mt-0.5">{counts.Waiting}</div>
                </div>
                <div className="rounded-2xl bg-[#1A1C23] border border-white/10 px-4 py-2.5">
                  <div className="font-['JetBrains_Mono'] text-[10px] text-[#A1A6B3]">IN CONSULT</div>
                  <div className="text-xl font-semibold text-white mt-0.5">{counts["In Consultation"]}</div>
                </div>
                <div className="rounded-2xl bg-[#1A1C23] border border-white/10 px-4 py-2.5">
                  <div className="font-['JetBrains_Mono'] text-[10px] text-[#A1A6B3]">DISCHARGED</div>
                  <div className="text-xl font-semibold text-emerald-400 mt-0.5">{counts.Discharged}</div>
                </div>
                <div className="rounded-2xl bg-[#1A1C23] border border-[rgba(205,94,51,0.35)] px-4 py-2.5">
                  <div className="font-['JetBrains_Mono'] text-[10px] text-[#F4A282]">ACTIVE URGENT</div>
                  <div className="text-xl font-semibold text-[#F4A282] mt-0.5">{counts.Urgent}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Patient Portal Role */}
          {role === "patient" && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-7 rounded-3xl bg-white border border-[rgba(18,19,23,0.08)] p-6 space-y-5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 font-semibold text-base">
                    <Calendar size={17} className="text-emerald-700" />
                    <span>Book Specialist Slot (Patient Portal)</span>
                  </div>
                  <span className="font-['JetBrains_Mono'] text-xs text-emerald-700">No waiting in line</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    "Today 14:30 EAT · Dr. M. Ssemogerere (Internal Med)",
                    "Today 15:15 EAT · Dr. S. Namono (Paediatrics)",
                    "Tomorrow 09:00 EAT · Antenatal + Lab Panel",
                    "Tomorrow 11:00 EAT · Chronic BP Review",
                  ].map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setBookedSlot(slot)}
                      className={`p-3.5 rounded-2xl border text-left text-xs font-medium cursor-pointer transition-colors ${
                        bookedSlot === slot
                          ? "bg-emerald-50 border-emerald-500 text-emerald-950"
                          : "bg-[#F8F9FC] border-slate-200 text-[#121317] hover:border-slate-300"
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
                {bookedSlot && (
                  <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 text-xs text-emerald-900 flex items-center gap-2">
                    <CheckCircle2 size={16} className="text-emerald-700 shrink-0" />
                    <span>Appointment confirmed: <strong>{bookedSlot}</strong>. WhatsApp reminder queued.</span>
                  </div>
                )}
              </div>

              <div className="lg:col-span-5 rounded-3xl bg-white border border-[rgba(18,19,23,0.08)] p-6 space-y-4">
                <div className="font-['JetBrains_Mono'] text-[10.5px] uppercase text-emerald-700 font-semibold">
                  MY VISIT SUMMARY &amp; CO-PAY
                </div>
                <div className="rounded-2xl bg-[#F8F9FC] p-4 space-y-2 text-xs">
                  <div className="flex justify-between"><span>Consultation Co-Pay</span><strong>UGX 45,000</strong></div>
                  <div className="flex justify-between"><span>Lab Screening (CBC)</span><strong>UGX 35,000</strong></div>
                  <div className="pt-2 border-t border-slate-200 flex justify-between text-sm font-bold"><span>Total</span><span>UGX 80,000</span></div>
                </div>
                <button
                  type="button"
                  onClick={() => setPatientPaidCopay(true)}
                  className="w-full py-3 rounded-full bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-semibold cursor-pointer"
                >
                  {patientPaidCopay ? "✓ Co-Pay Settled via MTN MoMo" : "Settle Co-Pay via MTN MoMo / Insurance →"}
                </button>
              </div>
            </div>
          )}

          {/* Pharmacy & Billing Role */}
          {role === "pharmacy" && (
            <div className="rounded-3xl bg-white border border-[rgba(18,19,23,0.08)] p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 font-semibold text-base">
                  <Pill size={18} className="text-emerald-700" />
                  <span>Pharmacy e-Prescription Queue &amp; MoMo Billing</span>
                </div>
                <span className="font-['JetBrains_Mono'] text-xs text-slate-500">
                  {prescriptions.filter((p) => !p.dispensed).length} Pending Dispense
                </span>
              </div>
              <div className="divide-y divide-slate-100">
                {prescriptions.map((rx) => (
                  <div key={rx.id} className="py-4 flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <div className="text-sm font-semibold text-[#121317]">{rx.patientName}</div>
                      <div className="text-xs text-[#45474D]">{rx.medication} · <span className="text-emerald-800">{rx.dosage}</span></div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-['JetBrains_Mono'] text-xs font-bold">UGX {rx.costUgx.toLocaleString()}</span>
                      <button
                        type="button"
                        onClick={() =>
                          setPrescriptions((prev) =>
                            prev.map((item) =>
                              item.id === rx.id ? { ...item, dispensed: !item.dispensed } : item
                            )
                          )
                        }
                        className={`px-3.5 py-1.5 rounded-full text-xs font-semibold cursor-pointer ${
                          rx.dispensed
                            ? "bg-emerald-100 hover:bg-emerald-200 text-emerald-900 transition-colors"
                            : "bg-[#121317] hover:bg-[#2F3034] text-white transition-colors"
                        }`}
                      >
                        {rx.dispensed ? "✓ Dispensed & Settled" : "Dispense & Log MoMo →"}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Reception & Clinician Split Grid */}
          {(role === "reception" || role === "clinician") && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Left Column */}
              <div className="lg:col-span-5 space-y-5">
                {role === "reception" ? (
                  <div className="rounded-3xl bg-white border border-[rgba(18,19,23,0.08)] p-6 space-y-4 shadow-xs">
                    <div className="flex items-center gap-2.5">
                      <UserPlus size={18} className="text-[#CD5E33]" />
                      <h2 className="text-lg font-medium text-[#121317]">Register Walk-In Patient</h2>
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
                          }}
                          className="px-2.5 py-1 rounded-full bg-[#F8F9FC] hover:bg-[#EFF2F7] border border-[rgba(18,19,23,0.1)] hover:border-[rgba(18,19,23,0.28)] text-[11px] font-medium cursor-pointer transition-colors"
                        >
                          + {preset.fullName}
                        </button>
                      ))}
                    </div>
                    <form onSubmit={handleAddWalkIn} className="space-y-3">
                      <input
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="e.g. Ssentongo Faridah"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F9FC] border border-[rgba(18,19,23,0.12)] text-sm"
                      />
                      <textarea
                        rows={2}
                        value={visitReason}
                        onChange={(e) => setVisitReason(e.target.value)}
                        placeholder="e.g. Persistent fever & body aches (2 days)"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F9FC] border border-[rgba(18,19,23,0.12)] text-sm resize-none"
                      />
                      <div className="grid grid-cols-2 gap-2">
                        {(["Routine", "Urgent"] as TriagePriority[]).map((level) => (
                          <button
                            key={level}
                            type="button"
                            onClick={() => setPriority(level)}
                            className={`py-2 rounded-xl border text-xs font-medium cursor-pointer ${
                              priority === level
                                ? "bg-[#121317] text-white border-[#121317]"
                                : "bg-[#F8F9FC] hover:bg-white text-[#45474D] hover:text-[#121317] border-[rgba(18,19,23,0.1)] hover:border-[rgba(18,19,23,0.28)] transition-colors"
                            }`}
                          >
                            {level}
                          </button>
                        ))}
                      </div>
                      {formError && (
                        <div className="text-xs text-red-600 flex items-center gap-1.5">
                          <AlertCircle size={13} /> {formError}
                        </div>
                      )}
                      <button
                        type="submit"
                        className="w-full py-3 rounded-full bg-[#CD5E33] hover:bg-[#B54D25] text-white text-sm font-medium cursor-pointer transition-colors"
                      >
                        Assign Ticket &amp; Check In
                      </button>
                    </form>
                  </div>
                ) : (
                  <div className="rounded-3xl bg-white border border-[rgba(18,19,23,0.08)] p-6 space-y-5 shadow-xs">
                    <div className="flex items-center gap-2.5">
                      <FileText size={18} className="text-[#CD5E33]" />
                      <h2 className="text-lg font-medium text-[#121317]">Clinician Assessment &amp; Rx</h2>
                    </div>

                    {selectedPatient && (
                      <>
                        <div className="rounded-2xl bg-[#F8F9FC] p-3.5 border border-[rgba(18,19,23,0.08)]">
                          <div className="text-sm font-semibold">{selectedPatient.fullName}</div>
                          <div className="text-xs text-[#45474D]">{selectedPatient.visitReason}</div>
                        </div>

                        <div className="grid grid-cols-3 gap-1.5">
                          {STAGE_ORDER.map((stage) => (
                            <button
                              key={stage}
                              type="button"
                              onClick={() => handleStageChange(selectedPatient.id, stage)}
                              className={`py-2 rounded-lg text-[11px] font-medium border cursor-pointer ${
                                selectedPatient.stage === stage
                                  ? "bg-[#121317] text-white border-[#121317]"
                                  : "bg-white hover:bg-slate-50 text-[#45474D] hover:text-[#121317] border-slate-200 hover:border-slate-400 transition-colors"
                              }`}
                            >
                              {stage}
                            </button>
                          ))}
                        </div>

                        <form onSubmit={handleAddClinicalNote} className="space-y-2.5">
                          <textarea
                            rows={2}
                            value={noteDraft}
                            onChange={(e) => setNoteDraft(e.target.value)}
                            placeholder="Record vital signs or consultation notes..."
                            className="w-full px-3.5 py-2 rounded-xl bg-[#F8F9FC] border border-[rgba(18,19,23,0.12)] text-xs"
                          />
                          <button
                            type="submit"
                            className="w-full py-2.5 rounded-full bg-[#121317] hover:bg-[#2F3034] text-white text-xs font-semibold cursor-pointer transition-colors"
                          >
                            Save Protected Clinical Note
                          </button>
                        </form>

                        <div className="pt-3 border-t border-slate-100 space-y-2">
                          <div className="flex gap-2">
                            <input
                              value={newRxMed}
                              onChange={(e) => setNewRxMed(e.target.value)}
                              className="flex-1 rounded-xl border border-slate-200 px-3 py-1.5 text-xs"
                            />
                            <button
                              type="button"
                              onClick={handleSendRxToPharmacy}
                              className="px-3 py-1.5 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-medium cursor-pointer transition-colors"
                            >
                              Send to Pharmacy
                            </button>
                          </div>
                          <button
                            type="button"
                            onClick={() => setLabOrdered(true)}
                            className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-800 hover:text-emerald-600 hover:underline cursor-pointer transition-colors"
                          >
                            <FlaskConical size={13} /> {labOrdered ? "✓ Malaria RDT + CBC Ordered" : "Order Malaria RDT + CBC"}
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                )}

                <div className="rounded-2xl bg-white border border-[rgba(18,19,23,0.08)] p-4 text-xs text-[#45474D] flex items-center gap-2.5">
                  <ShieldCheck size={16} className="text-emerald-600 shrink-0" />
                  <span>
                    PostgreSQL Row-Level Security isolates Reception triage from protected Clinical Notes.
                  </span>
                </div>
              </div>

              {/* Right Column: Live Patient Queue */}
              <div className="lg:col-span-7 rounded-3xl bg-white border border-[rgba(18,19,23,0.08)] p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Clock size={16} className="text-[#CD5E33]" />
                    <h2 className="text-lg font-medium">Live Outpatient Triage Queue</h2>
                  </div>
                  <div className="flex gap-1.5">
                    {(["All", "Waiting", "In Consultation", "Discharged"] as QueueFilter[]).map((tab) => (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => setQueueFilter(tab)}
                        className={`px-2.5 py-1 rounded-full text-[11px] font-medium cursor-pointer ${
                          queueFilter === tab ? "bg-[#121317] text-white" : "bg-[#F8F9FC] hover:bg-slate-200 text-[#45474D] transition-colors"
                        }`}
                      >
                        {tab}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  {filteredPatients.map((patient) => {
                    const isSelected = patient.id === selectedPatient?.id;
                    return (
                      <div
                        key={patient.id}
                        onClick={() => setSelectedPatientId(patient.id)}
                        className={`rounded-2xl border p-4 cursor-pointer transition-all ${
                          isSelected
                            ? "border-[#CD5E33] bg-[#FFFDFB]"
                            : "border-[rgba(18,19,23,0.08)] bg-[#F8F9FC]/60"
                        }`}
                      >
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <span className="font-['JetBrains_Mono'] text-xs font-semibold text-[#CD5E33]">
                                {patient.ticket}
                              </span>
                              <span className="text-sm font-semibold text-[#121317]">{patient.fullName}</span>
                              <span className="text-[10px] font-['JetBrains_Mono'] px-2 py-0.5 rounded-full bg-white border border-slate-200">
                                {patient.priority}
                              </span>
                            </div>
                            <div className="text-xs text-[#45474D]">{patient.visitReason}</div>
                          </div>
                          <span className="px-2.5 py-1 rounded-full bg-white border border-slate-200 text-[11px] font-medium">
                            {patient.stage}
                          </span>
                        </div>

                        {role === "reception" ? (
                          <div className="mt-3 pt-2.5 border-t border-slate-200/70 flex items-center justify-between text-[11px]">
                            <span className="text-[#6B7280] flex items-center gap-1.5">
                              <Lock size={12} /> Clinical notes hidden to Reception role
                            </span>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setWhatsappDispatchedId(patient.id);
                              }}
                              className="inline-flex items-center gap-1 text-emerald-700 hover:text-emerald-900 hover:underline font-medium cursor-pointer transition-colors"
                            >
                              <MessageSquare size={12} />
                              {whatsappDispatchedId === patient.id ? "WhatsApp SMS Sent" : "Notify Queue SMS"}
                            </button>
                          </div>
                        ) : (
                          patient.notes.length > 0 && (
                            <div className="mt-3 pt-2.5 border-t border-slate-200/70 space-y-1 text-xs text-[#121317]">
                              {patient.notes.map((n) => (
                                <div key={n.id} className="bg-white rounded-lg p-2 border border-slate-200">
                                  <strong>{n.author}:</strong> {n.text}
                                </div>
                              ))}
                            </div>
                          )
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      <CTASection />
    </div>
  );
}
