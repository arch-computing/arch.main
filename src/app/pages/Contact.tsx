import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  Bot,
  CalendarClock,
  Check,
  CheckCircle2,
  Compass,
  Copy,
  Database,
  Film,
  Globe,
  Layers,
  Mail,
  MapPin,
  MessageCircle,
  Palette,
  Phone,
  RotateCcw,
  ShieldCheck,
} from "lucide-react";
import { BRAND } from "../brand";
import { getMailtoHref, getPhoneHref, getWhatsAppHref } from "../utils/contactLinks";
import { HeroAtmosphere } from "../components/shared/HeroAtmosphere";
import { WhatsAppIcon } from "../components/shared/ChannelBrandIcons";
import { WhatHappensNextSection } from "../components/shared/WhatHappensNextSection";
import { FAQAccordionSection, FAQItem } from "../components/shared/FAQAccordionSection";

type StepId = 1 | 2 | 3;

interface CapabilityOption {
  label: string;
  summary: string;
  accentHex: string;
  softBgHex: string;
  borderRgba: string;
  icon: typeof Database;
}

const CAPABILITY_OPTIONS: CapabilityOption[] = [
  {
    label: "Software & Data Systems",
    summary: "Operational portals, school/clinic systems, POS & custom ERPs.",
    accentHex: "#CD5E33",
    softBgHex: "#FAF6F3",
    borderRgba: "rgba(205, 94, 51, 0.35)",
    icon: Layers,
  },
  {
    label: "Web & E-Commerce",
    summary: "High-trust websites, booking portals & Mobile Money storefronts.",
    accentHex: "#0F766E",
    softBgHex: "#F0FDFA",
    borderRgba: "rgba(15, 118, 110, 0.35)",
    icon: Globe,
  },
  {
    label: "Database Architecture",
    summary: "PostgreSQL schema design, spreadsheet migration & audit trails.",
    accentHex: "#2563EB",
    softBgHex: "#EFF6FF",
    borderRgba: "rgba(37, 99, 235, 0.35)",
    icon: Database,
  },
  {
    label: "Automation & Aura AI (Beta)",
    summary: "WhatsApp intake routing, read-only SQL Q&A & human guardrails.",
    accentHex: "#5B4CE6",
    softBgHex: "#F4F3FF",
    borderRgba: "rgba(91, 76, 230, 0.35)",
    icon: Bot,
  },
  {
    label: "Brand & Product Design",
    summary: "Brand identity systems, UI/UX prototypes & Figma component specs.",
    accentHex: "#BE185D",
    softBgHex: "#FDF2F8",
    borderRgba: "rgba(190, 24, 93, 0.35)",
    icon: Palette,
  },
  {
    label: "Digital Ads, Motion & Content",
    summary: "Launch films, 9:16 paid social creatives & ongoing content management.",
    accentHex: "#CD5E33",
    softBgHex: "#FAF6F3",
    borderRgba: "rgba(205, 94, 51, 0.35)",
    icon: Film,
  },
  {
    label: "Not sure yet — need advice",
    summary: "Bring the workflow bottleneck and we’ll map the cleanest architecture.",
    accentHex: "#334155",
    softBgHex: "#F8FAFC",
    borderRgba: "rgba(51, 65, 85, 0.35)",
    icon: Compass,
  },
];

const SERVICE_OPTIONS = CAPABILITY_OPTIONS.map((item) => item.label);

const SPECIALTY_CHIPS = [
  "Operational Dashboard / ERP",
  "POS & Inventory",
  "E-Commerce Storefront",
  "Mobile Money Checkout",
  "Spreadsheet Migration",
  "WhatsApp Triage (Aura AI Beta)",
  "Read-Only SQL Assistant",
  "UI/UX Prototype Sprint",
  "Launch Film & Paid Social",
] as const;

const INTEGRATION_OPTIONS = [
  {
    label: "MTN MoMo & Airtel Money",
    detail: "Collection, reconciliation & milestone receipts",
  },
  {
    label: "Card Payments",
    detail: "Visa / Mastercard gateway checkout",
  },
  {
    label: "Excel/CSV Migration",
    detail: "Validated import from legacy sheets",
  },
  {
    label: "Offline Sync (IndexedDB)",
    detail: "Resilient local capture on low connectivity",
  },
  {
    label: "Aura AI Human Guardrails",
    detail: "Audit logs, PII filtering & staff approval",
  },
] as const;

const TIMELINE_OPTIONS = [
  {
    label: "Automation Sprint (1–2 weeks)",
    detail: "Focused Aura AI Beta workflow, WhatsApp routing, or single automation module.",
  },
  {
    label: "Standard Build (2–4 weeks)",
    detail: "Production web platform, operational portal, or storefront with core integrations.",
  },
  {
    label: "Custom Multi-Module System",
    detail: "Phased architecture spanning multiple departments, roles, and data migrations.",
  },
  {
    label: "Need scoping advice first",
    detail: "Start with a technical walkthrough to size milestones and priorities cleanly.",
  },
] as const;

const ENGAGEMENT_MODELS = [
  {
    label: "Fixed-Milestone Scope",
    detail: "Written deliverables tied to M1–M4 milestone sign-offs via MoMo, Airtel, or Card.",
  },
  {
    label: "Focused Automation Sprint",
    detail: "1–2 week pilot to prove an Aura AI Beta or operational workflow in staging.",
  },
  {
    label: "Discovery & Prototype Sprint",
    detail: "1–3 week architecture blueprint, database schema, and clickable UI/UX prototype.",
  },
  {
    label: "Post-Launch SLA Continuity",
    detail: "Full M1–M4 delivery plus ongoing uptime monitoring, backups, and feature iterations.",
  },
] as const;

const GUARANTEES = [
  "2–4 weeks standard · 1–2 weeks Aura AI Beta · 1–3 weeks Design sprints",
  "MTN MoMo, Airtel Money & Card milestone payments",
  "100% Source Code & Design Files handed over upon full payment",
  "3 years engineering experience · Direct founder-led team",
  "Weekly walkthroughs & milestone sign-off before next payment",
];

const CONTACT_FAQS: FAQItem[] = [
  {
    q: "What should I include in my first message?",
    a: "A few sentences explaining what your team does today, where manual work or spreadsheets are slowing you down, and any target date is plenty. We will help structure the technical scope during our discovery call.",
  },
  {
    q: "How quickly will Arch Computing respond?",
    a: "Enquiries sent via WhatsApp or email are answered directly by our engineering team—typically the same working day—so we can schedule a focused discovery walkthrough.",
  },
  {
    q: "How do milestone payments work with Mobile Money or Card?",
    a: "Before any engineering starts, we agree on written milestones. You can pay each milestone via MTN MoMo, Airtel Money, or Card after reviewing working progress from the stage.",
  },
  {
    q: "Do we keep the Source Code and Design Files?",
    a: "Yes. Upon full payment, 100% of the Source Code and Design Files are handed over directly to your organization so you can host, extend, and operate independently.",
  },
  {
    q: "Can we work together if we are outside Kampala or outside Uganda?",
    a: "Yes. While we are based in Mukono and Kampala, Uganda, we collaborate smoothly with teams across East Africa and remote international clients using live staging links and scheduled video check-ins.",
  },
];

const STEP_META: Array<{ id: StepId; code: string; label: string; shortLabel: string }> = [
  { id: 1, code: "01", label: "Capability & Specialties", shortLabel: "Capability" },
  { id: 2, code: "02", label: "Integrations & Model", shortLabel: "Readiness" },
  { id: 3, code: "03", label: "Schedule & Send", shortLabel: "Schedule & Send" },
];

function resolveServiceOption(raw: string | null): string | null {
  if (!raw) return null;
  const cleaned = raw.trim().toLowerCase();
  if (!cleaned) return null;

  const exact = SERVICE_OPTIONS.find((opt) => opt.toLowerCase() === cleaned);
  if (exact) return exact;

  const partial = SERVICE_OPTIONS.find(
    (opt) => opt.toLowerCase().includes(cleaned) || cleaned.includes(opt.toLowerCase())
  );
  if (partial) return partial;

  if (
    cleaned.includes("aura") ||
    cleaned.includes("automation") ||
    cleaned.includes("ai") ||
    cleaned.includes("whatsapp") ||
    cleaned.includes("triage")
  ) {
    return "Automation & Aura AI (Beta)";
  }
  if (
    cleaned.includes("database") ||
    cleaned.includes("sql") ||
    cleaned.includes("schema") ||
    cleaned.includes("postgres")
  ) {
    return "Database Architecture";
  }
  if (
    cleaned.includes("web") ||
    cleaned.includes("commerce") ||
    cleaned.includes("store") ||
    cleaned.includes("checkout") ||
    cleaned.includes("site")
  ) {
    return "Web & E-Commerce";
  }
  if (
    cleaned.includes("brand") ||
    cleaned.includes("design") ||
    cleaned.includes("ui") ||
    cleaned.includes("ux") ||
    cleaned.includes("figma")
  ) {
    return "Brand & Product Design";
  }
  if (
    cleaned.includes("software") ||
    cleaned.includes("system") ||
    cleaned.includes("erp") ||
    cleaned.includes("pos") ||
    cleaned.includes("data") ||
    cleaned.includes("clinic") ||
    cleaned.includes("school")
  ) {
    return "Software & Data Systems";
  }
  if (cleaned.includes("advice") || cleaned.includes("not sure") || cleaned.includes("consult")) {
    return "Not sure yet — need advice";
  }

  return null;
}

interface MilestoneItem {
  code: string;
  title: string;
  window: string;
  deliverable: string;
}

function buildMilestoneSchedule({
  service,
  timeline,
  engagementModel,
  integrations,
}: {
  service: string;
  timeline: string;
  engagementModel: string;
  integrations: string[];
}): MilestoneItem[] {
  const isAutomationSprint =
    timeline === "Automation Sprint (1–2 weeks)" ||
    engagementModel === "Focused Automation Sprint" ||
    service === "Automation & Aura AI (Beta)";
  const isDesignFocus =
    service === "Brand & Product Design" ||
    engagementModel === "Discovery & Prototype Sprint";
  const isMultiModule = timeline === "Custom Multi-Module System";
  const isAdviceFirst = timeline === "Need scoping advice first";
  const hasSLA = engagementModel === "Post-Launch SLA Continuity";

  let windows = ["Week 1", "Weeks 2–3", "Week 3–4", "Week 4"];
  if (isAdviceFirst) {
    windows = ["Day 1–2", "Week 1", "Weeks 2–3", "Launch Week"];
  } else if (isAutomationSprint && timeline === "Automation Sprint (1–2 weeks)") {
    windows = ["Days 1–2", "Days 3–7", "Days 8–10", "Days 11–14"];
  } else if (isDesignFocus && timeline !== "Custom Multi-Module System") {
    windows = ["Days 1–3", "Week 1–2", "Week 2–3", "Week 3"];
  } else if (isMultiModule) {
    windows = ["Week 1", "Sprints 1–2", "Pre-Rollout", "Go-Live"];
  }

  const integrationNote =
    integrations.length > 0
      ? ` including ${integrations.slice(0, 2).join(" & ")}${
          integrations.length > 2 ? ` (+${integrations.length - 2} more)` : ""
        }`
      : "";

  const m1Deliverable = isAdviceFirst
    ? "Discovery workshop, workflow audit, and written technical scope before engineering begins."
    : isDesignFocus
      ? "Brand/UX audit, information architecture, wireframes, and interactive prototype structure."
      : isAutomationSprint
        ? "Workflow triggers, guardrails, and staging schema mapped for your 1–2 week Aura AI Beta sprint."
        : "Written scope sign-off, database schema, and clickable Figma/system architecture blueprint.";

  const m2Deliverable = isDesignFocus
    ? `Full visual system, responsive UI screens, and design tokens built in Figma${integrationNote}.`
    : isAutomationSprint
      ? `Core automation & routing workflows built in staging${integrationNote} with human-in-the-loop controls.`
      : `Production frontend, API, and database modules shipped to staging${integrationNote} with weekly walkthroughs.`;

  const m3Deliverable = isDesignFocus
    ? "Usability walkthrough, responsive breakpoints audit, accessibility checks, and developer handoff prep."
    : "End-to-end testing, role/permission checks, payment or guardrail verification, and team UAT sign-off.";

  const m4Deliverable = hasSLA
    ? "Production cutover, 100% Source Code & Design Files handover, plus ongoing Post-Launch SLA continuity."
    : "Production deployment, staff walkthrough, and 100% Source Code & Design Files handed over upon final milestone.";

  return [
    {
      code: "M1",
      title: "Kickoff & Schema/Prototype",
      window: windows[0],
      deliverable: m1Deliverable,
    },
    {
      code: "M2",
      title: "Core Build",
      window: windows[1],
      deliverable: m2Deliverable,
    },
    {
      code: "M3",
      title: "QA & Security",
      window: windows[2],
      deliverable: m3Deliverable,
    },
    {
      code: "M4",
      title: "Launch & Source Handover",
      window: windows[3],
      deliverable: m4Deliverable,
    },
  ];
}

export function Contact() {
  const [searchParams] = useSearchParams();
  const preselectedService = searchParams.get("service");
  const shouldReduceMotion = useReducedMotion();
  const step3FormRef = useRef<HTMLFormElement>(null);

  const [currentStep, setCurrentStep] = useState<StepId>(1);
  const [service, setService] = useState<string>(SERVICE_OPTIONS[0]);
  const [specialties, setSpecialties] = useState<string[]>([]);
  const [integrations, setIntegrations] = useState<string[]>(["MTN MoMo & Airtel Money"]);
  const [timeline, setTimeline] = useState<string>(TIMELINE_OPTIONS[1].label);
  const [engagementModel, setEngagementModel] = useState<string>(ENGAGEMENT_MODELS[0].label);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("+256 ");
  const [organization, setOrganization] = useState("");
  const [brief, setBrief] = useState("");

  const [submittedVia, setSubmittedVia] = useState<"whatsapp" | "email" | null>(null);
  const [copiedField, setCopiedField] = useState<"email" | "phone" | "brief" | null>(null);

  useEffect(() => {
    const resolved = resolveServiceOption(preselectedService);
    if (resolved) {
      setService(resolved);
      if (resolved === "Automation & Aura AI (Beta)") {
        setTimeline("Automation Sprint (1–2 weeks)");
        setEngagementModel("Focused Automation Sprint");
      } else if (resolved === "Brand & Product Design") {
        setEngagementModel("Discovery & Prototype Sprint");
      }
    }
  }, [preselectedService]);

  const milestones = useMemo(
    () =>
      buildMilestoneSchedule({
        service,
        timeline,
        engagementModel,
        integrations,
      }),
    [service, timeline, engagementModel, integrations]
  );

  const toggleSpecialty = (chip: string) => {
    setSpecialties((prev) =>
      prev.includes(chip) ? prev.filter((item) => item !== chip) : [...prev, chip]
    );
  };

  const toggleIntegration = (itemLabel: string) => {
    setIntegrations((prev) =>
      prev.includes(itemLabel) ? prev.filter((item) => item !== itemLabel) : [...prev, itemLabel]
    );
  };

  const buildSummary = () => {
    const milestoneLines = milestones.map(
      (m) => `  - ${m.code} (${m.window}): ${m.title}`
    );

    return [
      "Hello Arch Computing, I would like to scope a project.",
      "",
      `Primary Capability: ${service}`,
      `Specialties: ${specialties.length > 0 ? specialties.join(", ") : "To be scoped together"}`,
      `Integrations & Readiness: ${
        integrations.length > 0 ? integrations.join(", ") : "Standard setup / none selected"
      }`,
      `Timeline: ${timeline}`,
      `Engagement Model: ${engagementModel}`,
      "",
      "Projected Milestone Plan:",
      ...milestoneLines,
      "",
      `Name: ${name || "Not provided"}`,
      `Organization: ${organization || "Not provided"}`,
      `Email: ${email || "Not provided"}`,
      `Phone/WhatsApp: ${phone || "Not provided"}`,
      `Brief: ${brief || "Would like to schedule a discovery call."}`,
    ].join("\n");
  };

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const url = `${BRAND.whatsappUrl}?text=${encodeURIComponent(buildSummary())}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setSubmittedVia("whatsapp");
  };

  const handleEmailSubmit = () => {
    if (step3FormRef.current && !step3FormRef.current.reportValidity()) {
      return;
    }
    const subject = encodeURIComponent(
      `Project Scope — ${service}${name ? ` (${name})` : ""}`
    );
    const body = encodeURIComponent(buildSummary());
    window.location.href = `mailto:${BRAND.contactEmail}?subject=${subject}&body=${body}`;
    setSubmittedVia("email");
  };

  const copyToClipboard = (value: string, field: "email" | "phone" | "brief") => {
    navigator.clipboard?.writeText(value);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const stepMotionProps = shouldReduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 8 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: -8 },
        transition: { duration: 0.2, ease: "easeOut" as const },
      };

  return (
    <div className="min-h-screen bg-white text-[#121317] overflow-x-clip">
      {/* Hero Header */}
      <section className="relative overflow-hidden pt-24 sm:pt-28 md:pt-34 pb-7 md:pb-12 bg-white">
        <HeroAtmosphere variant="brand" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2.5 mb-4 md:mb-5">
              <span className="w-5 h-px bg-[#CD5E33]" aria-hidden="true" />
              <span className="font-['JetBrains_Mono'] text-[10.5px] sm:text-[11px] font-medium uppercase tracking-[0.16em] text-[#45474D]">
                INTERACTIVE PROJECT SCOPING
              </span>
            </div>

            <h1 className="text-[clamp(1.85rem,6.8vw,3.375rem)] sm:text-5xl md:text-[54px] font-[450] tracking-[-0.03em] leading-[1.08] break-words text-[#121317] mb-4 md:mb-5">
              Scope your build in 3 clear steps.
            </h1>

            <p className="text-[15px] sm:text-base md:text-[18px] text-[#45474D] leading-[1.6] md:leading-[1.65] max-w-2xl">
              Choose your capability, integrations, and engagement model below to preview a realistic M1–M4 milestone schedule—then send your structured brief directly to our engineering team.
            </p>
          </div>
        </div>
      </section>

      {/* Main 2-Column Consultation Grid */}
      <section className="pb-14 md:pb-28 overflow-x-clip bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8 items-start">
            {/* Left Column: 3-Step Guided Scope Builder */}
            <div className="lg:col-span-7 min-w-0 bg-[#F8F9FC] rounded-2xl sm:rounded-3xl border border-[rgba(18,19,23,0.08)] p-4 sm:p-8 md:p-9">
              {submittedVia ? (
                <div className="py-4">
                  <div className="w-12 h-12 rounded-[14px] bg-[#FAF6F3] border border-[rgba(205,94,51,0.22)] text-[#CD5E33] flex items-center justify-center mb-5">
                    <CheckCircle2 size={24} strokeWidth={1.65} />
                  </div>

                  <h2 className="text-2xl md:text-3xl font-[450] tracking-[-0.02em] text-[#121317] mb-2">
                    {submittedVia === "whatsapp"
                      ? "Your WhatsApp scope brief is ready"
                      : "Your email draft has been opened"}
                  </h2>
                  <p className="text-[15px] text-[#45474D] leading-relaxed mb-6">
                    We prepared your structured brief for{" "}
                    <span className="font-medium text-[#121317]">{service}</span> ({timeline}). If the window didn’t open automatically, copy the brief below or reach us directly at{" "}
                    <a
                      href={getMailtoHref(service, `Project Brief — ${service}`)}
                      className="font-medium text-[#121317] underline decoration-[#CD5E33]/50 hover:text-[#CD5E33] hover:decoration-[#CD5E33] transition-colors"
                    >
                      {BRAND.contactEmail}
                    </a>{" "}
                    or{" "}
                    <a
                      href={getWhatsAppHref(service)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-[#121317] underline decoration-[#CD5E33]/50 hover:text-[#CD5E33] hover:decoration-[#CD5E33] transition-colors"
                    >
                      WhatsApp {BRAND.phoneDisplay}
                    </a>{" "}
                    or call{" "}
                    <a
                      href={getPhoneHref()}
                      className="font-medium text-[#121317] underline decoration-[#CD5E33]/50 hover:text-[#CD5E33] hover:decoration-[#CD5E33] transition-colors"
                    >
                      {BRAND.phoneDisplay}
                    </a>
                    .
                  </p>

                  <div className="rounded-2xl bg-white border border-[rgba(18,19,23,0.08)] p-5 mb-6">
                    <div className="flex items-center justify-between gap-3 mb-2.5">
                      <span className="font-['JetBrains_Mono'] text-[10.5px] uppercase tracking-[0.14em] text-[#6B7280]">
                        PREPARED STRUCTURED BRIEF
                      </span>
                      <button
                        type="button"
                        onClick={() => copyToClipboard(buildSummary(), "brief")}
                        className="min-h-[44px] px-3 rounded-full inline-flex items-center gap-1.5 text-xs font-medium text-[#121317] hover:text-[#CD5E33] active:scale-[0.97] transition-all"
                      >
                        {copiedField === "brief" ? (
                          <>
                            <Check size={13} className="text-[#CD5E33]" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy size={13} />
                            <span>Copy brief</span>
                          </>
                        )}
                      </button>
                    </div>
                    <pre className="whitespace-pre-wrap font-sans text-sm text-[#45474D] leading-relaxed">
                      {buildSummary()}
                    </pre>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setSubmittedVia(null)}
                      className="min-h-[44px] px-5 py-2.5 rounded-full bg-[#121317] hover:bg-[#CD5E33] active:scale-[0.97] text-white text-sm font-medium inline-flex items-center gap-2 transition-all"
                    >
                      <RotateCcw size={14} />
                      <span>Edit scope or resend</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div>
                  {/* Clickable Step Pills Header */}
                  <div className="pb-5 mb-6 border-b border-[rgba(18,19,23,0.08)]">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                      <div>
                        <div className="font-['JetBrains_Mono'] text-[11px] font-medium uppercase tracking-[0.14em] text-[#CD5E33]">
                          GUIDED SCOPE BUILDER
                        </div>
                        <h2 className="text-xl md:text-2xl font-[450] tracking-[-0.02em] text-[#121317] mt-0.5">
                          {currentStep === 1 && "1. Capability & Specialties"}
                          {currentStep === 2 && "2. Integrations, Readiness & Model"}
                          {currentStep === 3 && "3. Contact, Milestone Preview & Send"}
                        </h2>
                      </div>
                      <span className="font-['JetBrains_Mono'] text-[11px] px-2.5 py-1 rounded-full bg-white border border-[rgba(18,19,23,0.1)] text-[#45474D]">
                        Step {currentStep} of 3
                      </span>
                    </div>

                    <nav
                      aria-label="Scoping steps"
                      className="grid grid-cols-3 gap-2"
                    >
                      {STEP_META.map((step) => {
                        const isActive = currentStep === step.id;
                        const isCompleted = currentStep > step.id;
                        return (
                          <button
                            key={step.id}
                            type="button"
                            onClick={() => setCurrentStep(step.id)}
                            aria-current={isActive ? "step" : undefined}
                            className={`min-h-[48px] text-left px-2.5 sm:px-3 py-2.5 rounded-xl border active:scale-[0.97] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#CD5E33] ${
                              isActive
                                ? "bg-[#121317] text-white border-[#121317] shadow-xs"
                                : isCompleted
                                  ? "bg-[#FAF6F3] text-[#121317] border-[rgba(205,94,51,0.3)] hover:border-[#CD5E33]"
                                  : "bg-white text-[#45474D] border-[rgba(18,19,23,0.1)] hover:border-[rgba(18,19,23,0.28)]"
                            }`}
                          >
                            <div className="flex items-center justify-between gap-1.5">
                              <span
                                className={`font-['JetBrains_Mono'] text-[10.5px] font-semibold ${
                                  isActive
                                    ? "text-[#CD5E33]"
                                    : isCompleted
                                      ? "text-[#B54D25]"
                                      : "text-[#6B7280]"
                                }`}
                              >
                                {step.code}
                              </span>
                              {isCompleted && (
                                <Check size={12} className="text-[#CD5E33] shrink-0" />
                              )}
                            </div>
                            <div className="text-[11px] sm:text-xs font-medium mt-0.5 truncate">
                              <span className="hidden sm:inline">{step.label}</span>
                              <span className="sm:hidden">{step.shortLabel}</span>
                            </div>
                          </button>
                        );
                      })}
                    </nav>
                  </div>

                  {/* Step Content */}
                  <AnimatePresence mode="wait">
                    {currentStep === 1 && (
                      <motion.div key="step-1" {...stepMotionProps} className="space-y-5 sm:space-y-6">
                        {/* Primary Capability */}
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-3">
                            <span className="text-xs font-medium uppercase tracking-[0.08em] text-[#45474D]">
                              Primary Capability
                            </span>
                            <span className="font-['JetBrains_Mono'] text-[11px] text-[#6B7280]">
                              Select 1
                            </span>
                          </div>

                          <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                            {CAPABILITY_OPTIONS.map((option, idx) => {
                              const Icon = option.icon;
                              const selected = service === option.label;
                              return (
                                <button
                                  key={option.label}
                                  type="button"
                                  aria-pressed={selected}
                                  onClick={() => setService(option.label)}
                                  style={
                                    selected
                                      ? {
                                          backgroundColor: option.softBgHex,
                                          borderColor: option.accentHex,
                                          boxShadow: `0 8px 24px rgba(18, 19, 23, 0.05), 0 0 0 1px ${option.borderRgba}`,
                                        }
                                      : undefined
                                  }
                                  className={`text-left p-3.5 sm:p-5 rounded-2xl border min-h-[44px] active:scale-[0.97] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#CD5E33] ${
                                    idx === CAPABILITY_OPTIONS.length - 1 ? "col-span-2 sm:col-span-1" : ""
                                  } ${
                                    selected
                                      ? ""
                                      : "bg-white border-[rgba(18,19,23,0.1)] hover:border-[rgba(18,19,23,0.24)] md:hover:-translate-y-0.5 md:hover:shadow-[0_8px_24px_rgba(18,19,23,0.06)]"
                                  }`}
                                >
                                  <div className="flex items-center justify-between gap-2 mb-2 sm:mb-3">
                                    <Icon
                                      size={20}
                                      strokeWidth={1.65}
                                      style={{ color: option.accentHex }}
                                      aria-hidden="true"
                                    />
                                    {selected && (
                                      <Check
                                        size={15}
                                        strokeWidth={2}
                                        style={{ color: option.accentHex }}
                                        aria-hidden="true"
                                      />
                                    )}
                                  </div>
                                  <div className="text-[13px] sm:text-sm font-semibold text-[#121317] mb-1 leading-snug">
                                    {option.label}
                                  </div>
                                  <p className="text-[11px] sm:text-xs text-[#45474D] leading-snug sm:leading-relaxed">
                                    {option.summary}
                                  </p>
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {/* Sub-service Specialty Chips */}
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-3">
                            <span className="text-xs font-medium uppercase tracking-[0.08em] text-[#45474D]">
                              Relevant Specialties (Optional)
                            </span>
                            <span className="font-['JetBrains_Mono'] text-[11px] text-[#6B7280]">
                              {specialties.length} selected
                            </span>
                          </div>

                          <div className="flex flex-wrap gap-2">
                            {SPECIALTY_CHIPS.map((chip) => {
                              const active = specialties.includes(chip);
                              return (
                                <button
                                  key={chip}
                                  type="button"
                                  aria-pressed={active}
                                  onClick={() => toggleSpecialty(chip)}
                                  className={`px-3.5 py-2.5 min-h-[44px] rounded-full text-xs font-medium border inline-flex items-center gap-1.5 active:scale-[0.97] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#CD5E33] ${
                                    active
                                      ? "bg-[#121317] text-white border-[#121317]"
                                      : "bg-white text-[#45474D] border-[rgba(18,19,23,0.12)] hover:border-[#CD5E33] hover:text-[#121317]"
                                  }`}
                                >
                                  {active && <Check size={12} className="text-[#CD5E33] shrink-0" />}
                                  <span>{chip}</span>
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {/* Step 1 Footer */}
                        <div className="pt-3 border-t border-[rgba(18,19,23,0.08)] flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
                          <div className="text-xs text-[#45474D] truncate">
                            Selected:{" "}
                            <span className="font-medium text-[#121317]">{service}</span>
                          </div>
                          <button
                            type="button"
                            onClick={() => setCurrentStep(2)}
                            className="w-full sm:w-auto px-5 py-3 min-h-[46px] rounded-full bg-[#121317] hover:bg-[#CD5E33] active:scale-[0.97] text-white text-sm font-medium inline-flex items-center justify-center gap-2 transition-all shrink-0"
                          >
                            <span>Next: Integrations</span>
                            <ArrowRight size={15} className="shrink-0" />
                          </button>
                        </div>
                      </motion.div>
                    )}

                    {currentStep === 2 && (
                      <motion.div key="step-2" {...stepMotionProps} className="space-y-5 sm:space-y-6">
                        {/* Integrations & Readiness */}
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-3">
                            <span className="text-xs font-medium uppercase tracking-[0.08em] text-[#45474D]">
                              Required Integrations &amp; Readiness
                            </span>
                            <span className="font-['JetBrains_Mono'] text-[11px] text-[#6B7280]">
                              Multi-select
                            </span>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                            {INTEGRATION_OPTIONS.map((item) => {
                              const active = integrations.includes(item.label);
                              return (
                                <button
                                  key={item.label}
                                  type="button"
                                  aria-pressed={active}
                                  onClick={() => toggleIntegration(item.label)}
                                  className={`min-h-[48px] text-left p-3.5 rounded-xl border flex items-start gap-3 active:scale-[0.97] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#CD5E33] ${
                                    active
                                      ? "bg-[#FAF6F3] border-[#CD5E33]"
                                      : "bg-white border-[rgba(18,19,23,0.1)] hover:border-[rgba(18,19,23,0.25)]"
                                  }`}
                                >
                                  <span
                                    className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 mt-0.5 ${
                                      active
                                        ? "bg-[#CD5E33] border-[#CD5E33] text-white"
                                        : "bg-white border-[rgba(18,19,23,0.2)]"
                                    }`}
                                  >
                                    {active && <Check size={12} />}
                                  </span>
                                  <div>
                                    <div className="text-xs font-semibold text-[#121317]">
                                      {item.label}
                                    </div>
                                    <div className="text-[11.5px] text-[#45474D] mt-0.5 leading-snug">
                                      {item.detail}
                                    </div>
                                  </div>
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {/* Timeline Selection */}
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-3">
                            <span className="text-xs font-medium uppercase tracking-[0.08em] text-[#45474D]">
                              Target Timeline
                            </span>
                            <span className="font-['JetBrains_Mono'] text-[11px] text-[#6B7280]">
                              Adapts milestone schedule
                            </span>
                          </div>

                          <div className="grid grid-cols-1 min-[360px]:grid-cols-2 gap-2.5">
                            {TIMELINE_OPTIONS.map((opt) => {
                              const active = timeline === opt.label;
                              return (
                                <button
                                  key={opt.label}
                                  type="button"
                                  aria-pressed={active}
                                  onClick={() => setTimeline(opt.label)}
                                  className={`min-h-[48px] text-left p-3 sm:p-3.5 rounded-xl border active:scale-[0.97] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#CD5E33] ${
                                    active
                                      ? "bg-[#121317] text-white border-[#121317]"
                                      : "bg-white text-[#121317] border-[rgba(18,19,23,0.1)] hover:border-[rgba(18,19,23,0.28)]"
                                  }`}
                                >
                                  <div className="flex items-center justify-between gap-2 mb-1">
                                    <span className="text-xs font-semibold">{opt.label}</span>
                                    <CalendarClock
                                      size={14}
                                      className={`shrink-0 ${active ? "text-[#CD5E33]" : "text-[#6B7280]"}`}
                                    />
                                  </div>
                                  <p
                                    className={`text-[11px] sm:text-[11.5px] leading-snug ${
                                      active ? "text-[#D1D5DB]" : "text-[#45474D]"
                                    }`}
                                  >
                                    {opt.detail}
                                  </p>
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {/* Engagement Model */}
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-3">
                            <span className="text-xs font-medium uppercase tracking-[0.08em] text-[#45474D]">
                              Engagement Model
                            </span>
                            <span className="font-['JetBrains_Mono'] text-[11px] text-[#6B7280]">
                              MoMo / Airtel / Card milestones
                            </span>
                          </div>

                          <div className="grid grid-cols-1 min-[360px]:grid-cols-2 gap-2.5">
                            {ENGAGEMENT_MODELS.map((model) => {
                              const active = engagementModel === model.label;
                              return (
                                <button
                                  key={model.label}
                                  type="button"
                                  aria-pressed={active}
                                  onClick={() => setEngagementModel(model.label)}
                                  className={`min-h-[48px] text-left p-3 sm:p-3.5 rounded-xl border active:scale-[0.97] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#CD5E33] ${
                                    active
                                      ? "bg-[#FAF6F3] border-[#CD5E33]"
                                      : "bg-white border-[rgba(18,19,23,0.1)] hover:border-[rgba(18,19,23,0.25)]"
                                  }`}
                                >
                                  <div className="flex items-center justify-between gap-2 mb-1">
                                    <span className="text-xs font-semibold text-[#121317]">
                                      {model.label}
                                    </span>
                                    {active && <Check size={13} className="text-[#CD5E33] shrink-0" />}
                                  </div>
                                  <p className="text-[11px] sm:text-[11.5px] text-[#45474D] leading-snug">
                                    {model.detail}
                                  </p>
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {/* Step 2 Footer */}
                        <div className="pt-3 border-t border-[rgba(18,19,23,0.08)] flex items-center justify-between gap-3">
                          <button
                            type="button"
                            onClick={() => setCurrentStep(1)}
                            className="px-4 py-2.5 min-h-[46px] rounded-full bg-white hover:bg-[#EFF2F7] active:scale-[0.97] border border-[rgba(18,19,23,0.12)] text-[#121317] text-sm font-medium inline-flex items-center gap-1.5 transition-all"
                          >
                            <ArrowLeft size={14} className="shrink-0" />
                            <span>Back</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setCurrentStep(3)}
                            className="px-5 py-2.5 min-h-[46px] rounded-full bg-[#121317] hover:bg-[#CD5E33] active:scale-[0.97] text-white text-sm font-medium inline-flex items-center gap-2 transition-all"
                          >
                            <span>Preview Schedule &amp; Send</span>
                            <ArrowRight size={15} className="shrink-0" />
                          </button>
                        </div>
                      </motion.div>
                    )}

                    {currentStep === 3 && (
                      <motion.div key="step-3" {...stepMotionProps}>
                        <form
                          ref={step3FormRef}
                          onSubmit={handleWhatsAppSubmit}
                          className="space-y-5"
                        >
                          {/* Live Milestone Schedule Preview */}
                          <div className="rounded-2xl bg-white border border-[rgba(18,19,23,0.1)] p-4 sm:p-5">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3.5 border-b border-[rgba(18,19,23,0.07)]">
                              <div>
                                <div className="font-['JetBrains_Mono'] text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#CD5E33]">
                                  LIVE MILESTONE SCHEDULE PREVIEW
                                </div>
                                <div className="text-sm font-medium text-[#121317] mt-0.5">
                                  {service} · {engagementModel}
                                </div>
                              </div>
                              <span className="font-['JetBrains_Mono'] text-[11px] px-2.5 py-1 rounded-full bg-[#FAF6F3] border border-[rgba(205,94,51,0.22)] text-[#B54D25]">
                                {timeline}
                              </span>
                            </div>

                            <div className="grid grid-cols-2 gap-2 sm:gap-2.5">
                              {milestones.map((m) => (
                                <div
                                  key={m.code}
                                  className="rounded-xl bg-[#F8F9FC] border border-[rgba(18,19,23,0.07)] p-2.5 sm:p-3"
                                >
                                  <div className="flex items-center justify-between gap-1.5 mb-1">
                                    <span className="font-['JetBrains_Mono'] text-[10.5px] sm:text-[11px] font-semibold text-[#CD5E33]">
                                      {m.code}
                                    </span>
                                    <span className="font-['JetBrains_Mono'] text-[10px] sm:text-[10.5px] text-[#6B7280] truncate">
                                      {m.window}
                                    </span>
                                  </div>
                                  <div className="text-[11.5px] sm:text-xs font-semibold text-[#121317] mb-1 leading-snug">
                                    {m.title}
                                  </div>
                                  <p className="text-[11px] sm:text-[11.5px] text-[#45474D] leading-snug sm:leading-relaxed">
                                    {m.deliverable}
                                  </p>
                                </div>
                              ))}
                            </div>

                            <div className="mt-3 pt-3 border-t border-[rgba(18,19,23,0.07)] flex flex-wrap items-center justify-between gap-2 text-[11.5px] text-[#45474D]">
                              <span className="inline-flex items-center gap-1.5">
                                <ShieldCheck size={14} className="text-[#CD5E33] shrink-0" />
                                <span>
                                  MTN MoMo, Airtel Money &amp; Card milestones · 100% Source Code &amp; Design Files on M4
                                </span>
                              </span>
                              <button
                                type="button"
                                onClick={() => setCurrentStep(2)}
                                className="min-h-[44px] px-3.5 py-2 rounded-full bg-[#F8F9FC] hover:bg-[#FAF6F3] border border-[rgba(18,19,23,0.1)] active:scale-[0.97] font-medium text-[#121317] hover:text-[#CD5E33] inline-flex items-center transition-all"
                              >
                                Adjust scope
                              </button>
                            </div>
                          </div>

                          {/* Contact Details */}
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                            <div>
                              <label
                                htmlFor="contact-name"
                                className="block text-xs font-medium text-[#45474D] mb-1.5"
                              >
                                Your Name *
                              </label>
                              <input
                                id="contact-name"
                                type="text"
                                required
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Full name"
                                className="w-full min-h-[46px] px-4 py-3 rounded-xl bg-white border border-[rgba(18,19,23,0.12)] text-base sm:text-sm text-[#121317] placeholder:text-[#6B7280]/60 focus:outline-none focus:border-[#CD5E33]"
                              />
                            </div>

                            <div>
                              <label
                                htmlFor="contact-org"
                                className="block text-xs font-medium text-[#45474D] mb-1.5"
                              >
                                Organization / Business
                              </label>
                              <input
                                id="contact-org"
                                type="text"
                                value={organization}
                                onChange={(e) => setOrganization(e.target.value)}
                                placeholder="School, clinic, company, or NGO"
                                className="w-full min-h-[46px] px-4 py-3 rounded-xl bg-white border border-[rgba(18,19,23,0.12)] text-base sm:text-sm text-[#121317] placeholder:text-[#6B7280]/60 focus:outline-none focus:border-[#CD5E33]"
                              />
                            </div>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                            <div>
                              <label
                                htmlFor="contact-email"
                                className="block text-xs font-medium text-[#45474D] mb-1.5"
                              >
                                Email Address *
                              </label>
                              <input
                                id="contact-email"
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="you@organization.com"
                                className="w-full min-h-[46px] px-4 py-3 rounded-xl bg-white border border-[rgba(18,19,23,0.12)] text-base sm:text-sm text-[#121317] placeholder:text-[#6B7280]/60 focus:outline-none focus:border-[#CD5E33]"
                              />
                            </div>

                            <div>
                              <label
                                htmlFor="contact-phone"
                                className="block text-xs font-medium text-[#45474D] mb-1.5"
                              >
                                Phone / WhatsApp
                              </label>
                              <input
                                id="contact-phone"
                                type="tel"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                                placeholder="+256 7XX XXX XXX"
                                className="w-full min-h-[46px] px-4 py-3 rounded-xl bg-white border border-[rgba(18,19,23,0.12)] text-base sm:text-sm text-[#121317] placeholder:text-[#6B7280]/60 focus:outline-none focus:border-[#CD5E33]"
                              />
                            </div>
                          </div>

                          <div>
                            <label
                              htmlFor="contact-brief"
                              className="block text-xs font-medium text-[#45474D] mb-1.5"
                            >
                              Project Brief *
                            </label>
                            <textarea
                              id="contact-brief"
                              required
                              rows={4}
                              value={brief}
                              onChange={(e) => setBrief(e.target.value)}
                              placeholder="Describe your workflow today, key users, and what you want the first milestone to solve..."
                              className="w-full px-4 py-3 rounded-xl bg-white border border-[rgba(18,19,23,0.12)] text-base sm:text-sm text-[#121317] placeholder:text-[#6B7280]/60 focus:outline-none focus:border-[#CD5E33] resize-y"
                            />
                          </div>

                          {/* Send & Fallback Actions */}
                          <div className="pt-1 flex flex-col sm:flex-row gap-3">
                            <button
                              type="submit"
                              className="flex-1 min-h-[48px] px-5 py-3.5 rounded-full bg-[#121317] hover:bg-[#CD5E33] active:scale-[0.97] text-white text-sm font-medium inline-flex items-center justify-center gap-2 transition-all"
                            >
                              <MessageCircle size={16} />
                              <span>Send Structured Brief via WhatsApp</span>
                            </button>

                            <button
                              type="button"
                              onClick={handleEmailSubmit}
                              className="flex-1 min-h-[48px] px-5 py-3.5 rounded-full bg-white hover:bg-[#EFF2F7] active:scale-[0.97] border border-[rgba(18,19,23,0.14)] text-[#121317] text-sm font-medium inline-flex items-center justify-center gap-2 transition-all"
                            >
                              <Mail size={16} className="text-[#CD5E33]" />
                              <span>Send Structured Brief via Email</span>
                            </button>
                          </div>

                          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                            <button
                              type="button"
                              onClick={() => setCurrentStep(2)}
                              className="min-h-[44px] px-4 py-2.5 rounded-full bg-white hover:bg-[#EFF2F7] active:scale-[0.97] border border-[rgba(18,19,23,0.12)] text-[#121317] text-xs font-medium inline-flex items-center gap-1.5 transition-all"
                            >
                              <ArrowLeft size={13} />
                              <span>Back to Integrations</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => copyToClipboard(buildSummary(), "brief")}
                              className="min-h-[44px] px-4 py-2.5 rounded-full bg-white hover:bg-[#FAF6F3] active:scale-[0.97] border border-[rgba(18,19,23,0.12)] text-[#45474D] hover:text-[#121317] text-xs font-medium inline-flex items-center gap-1.5 transition-all"
                            >
                              {copiedField === "brief" ? (
                                <>
                                  <Check size={13} className="text-[#CD5E33]" />
                                  <span>Structured brief copied</span>
                                </>
                              ) : (
                                <>
                                  <Copy size={13} />
                                  <span>Copy structured brief</span>
                                </>
                              )}
                            </button>
                          </div>

                          <p className="text-xs text-[#6B7280] leading-relaxed">
                            Submitting opens a pre-filled WhatsApp message or email draft directly to our engineering team—zero third-party lead brokers.
                          </p>
                        </form>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )}
            </div>

            {/* Right Column: Direct Channels + Commercial Guarantees */}
            <div className="lg:col-span-5 flex flex-col gap-5 sm:gap-6 min-w-0">
              {/* Direct Channels Card */}
              <div className="rounded-2xl sm:rounded-3xl bg-[#121317] text-white p-5 sm:p-7 md:p-8 border border-white/10">
                <div className="font-['JetBrains_Mono'] text-[11px] font-medium uppercase tracking-[0.14em] text-[#CD5E33] mb-2.5 sm:mb-3">
                  DIRECT CHANNELS
                </div>
                <h2 className="text-xl sm:text-2xl font-[450] tracking-[-0.02em] text-white mb-2">
                  Speak with the engineering team directly
                </h2>
                <p className="text-sm text-[#A1A6B3] leading-relaxed mb-5 sm:mb-7">
                  Prefer a quick message or call instead of scoping step by step? Reach us directly on WhatsApp, phone, or email.
                </p>

                <div className="space-y-3.5 sm:space-y-4">
                  {/* Direct Phone Dialer + WhatsApp Inbox */}
                  <div className="rounded-2xl bg-[#1B1C22] border border-white/10 p-3.5 sm:p-4 space-y-3">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-start gap-3 min-w-0">
                        <Phone size={20} strokeWidth={1.75} className="text-[#CD5E33] shrink-0 mt-0.5" />
                        <div className="min-w-0">
                          <div className="text-xs text-[#A1A6B3] mb-0.5">
                            Direct Phone Dialer
                          </div>
                          <a
                            href={getPhoneHref()}
                            aria-label={`Call Arch Computing at ${BRAND.phoneDisplay}`}
                            className="text-[15px] font-medium text-white hover:text-[#CD5E33] transition-colors block truncate"
                          >
                            {BRAND.phoneDisplay}
                          </a>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => copyToClipboard(BRAND.phoneDisplay, "phone")}
                        aria-label="Copy phone number"
                        className="w-11 h-11 min-w-[44px] min-h-[44px] rounded-full bg-white/10 hover:bg-white/15 active:scale-[0.95] flex items-center justify-center text-white shrink-0 transition-all"
                      >
                        {copiedField === "phone" ? <Check size={15} /> : <Copy size={15} />}
                      </button>
                    </div>

                    <div className="grid grid-cols-2 gap-2 pt-2 border-t border-white/10">
                      <a
                        href={getPhoneHref()}
                        className="min-h-[44px] py-2.5 px-3 rounded-xl bg-white/10 hover:bg-white/15 active:scale-[0.97] text-xs font-medium text-white inline-flex items-center justify-center gap-1.5 transition-all"
                      >
                        <Phone size={13} className="text-[#CD5E33]" />
                        <span>Call Dialer</span>
                      </a>
                      <a
                        href={getWhatsAppHref(service || "/contact")}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[44px] py-2.5 px-3 rounded-xl bg-white/10 hover:bg-emerald-500/20 active:scale-[0.97] text-xs font-medium text-white inline-flex items-center justify-center gap-1.5 transition-all"
                      >
                        <WhatsAppIcon size={14} />
                        <span>WhatsApp</span>
                      </a>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="rounded-2xl bg-[#1B1C22] border border-white/10 p-3.5 sm:p-4 flex items-center justify-between gap-3">
                    <div className="flex items-start gap-3 min-w-0">
                      <Mail size={20} strokeWidth={1.75} className="text-[#CD5E33] shrink-0 mt-0.5" />
                      <div className="min-w-0">
                        <div className="text-xs text-[#A1A6B3] mb-0.5">Email App (Prefilled)</div>
                        <a
                          href={getMailtoHref(service || "/contact")}
                          className="text-[14.5px] sm:text-[15px] font-medium text-white hover:text-[#CD5E33] transition-colors block truncate"
                        >
                          {BRAND.contactEmail}
                        </a>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => copyToClipboard(BRAND.contactEmail, "email")}
                      aria-label="Copy email address"
                      className="w-11 h-11 min-w-[44px] min-h-[44px] rounded-full bg-white/10 hover:bg-white/15 active:scale-[0.95] flex items-center justify-center text-white shrink-0 transition-all"
                    >
                      {copiedField === "email" ? <Check size={15} /> : <Copy size={15} />}
                    </button>
                  </div>

                  {/* Location */}
                  <div className="rounded-2xl bg-[#1B1C22] border border-white/10 p-3.5 sm:p-4 flex items-start gap-3">
                    <MapPin size={20} strokeWidth={1.75} className="text-[#CD5E33] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs text-[#A1A6B3] mb-0.5">Location</div>
                      <div className="text-[15px] font-medium text-white">
                        Mukono &amp; Kampala, Uganda
                      </div>
                      <div className="text-xs text-[#A1A6B3] mt-0.5">
                        Serving Ugandan, East African &amp; remote teams
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Commercial Guarantees Card */}
              <div className="rounded-2xl sm:rounded-3xl bg-[#FAF6F3] border border-[rgba(205,94,51,0.22)] p-5 sm:p-7 md:p-8">
                <div className="font-['JetBrains_Mono'] text-[11px] font-medium uppercase tracking-[0.14em] text-[#CD5E33] mb-2">
                  COMMERCIAL GUARANTEES
                </div>
                <h3 className="text-xl font-[450] tracking-[-0.02em] text-[#121317] mb-5">
                  What you can count on
                </h3>

                <ul className="space-y-3">
                  {GUARANTEES.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#121317] leading-relaxed"
                    >
                      <CheckCircle2
                        size={16}
                        className="text-[#CD5E33] shrink-0 mt-0.5"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <WhatHappensNextSection surface="whisper" />

      <div className="pb-8 md:pb-12 bg-white">
        <FAQAccordionSection
          eyebrow="CONSULTATION FAQ"
          title="Before you reach out"
          subtitle="Straightforward answers on how discovery calls, milestone payments, and handover work."
          items={CONTACT_FAQS}
          surface="white"
        />
      </div>
    </div>
  );
}
