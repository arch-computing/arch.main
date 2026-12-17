import { useState } from "react";
import { Link } from "react-router";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Database,
  Figma,
  FolderGit2,
  Layers,
  MapPin,
  Play,
  ShieldCheck,
  Smartphone,
  Users,
  WifiOff,
} from "lucide-react";
import { BRAND } from "../brand";
import { CommercialTrustSection } from "../components/shared/CommercialTrustSection";
import { DeliveryPipelineSection } from "../components/shared/DeliveryPipelineSection";
import { HeroAtmosphere } from "../components/shared/HeroAtmosphere";
import { DirectChannelPills } from "../components/shared/ChannelBrandIcons";
import { CTASection } from "../components/CTASection";
import {
  ParallaxMediaStage,
  ScrollReveal,
} from "../components/shared/ScrollMotion";
import {
  MobileSnapDots,
  useMobileSnapCarousel,
} from "../components/shared/InteractiveFeatureCards";

const STUDIO_FACTS = [
  {
    value: "3 years",
    label: "Engineering experience",
    detail: "Production software, relational databases, web & UI/UX systems",
  },
  {
    value: "2–4 weeks",
    label: "Standard delivery",
    detail: "1–2 weeks for focused workflow automation & Aura AI (Beta)",
  },
  {
    value: "100%",
    label: "Client ownership",
    detail: "Source Code & Design Files handed over upon full payment",
  },
];

const UGANDA_PILLARS = [
  {
    icon: WifiOff,
    title: "Built for real connectivity",
    desc: "We design with IndexedDB offline queues, lean assets, and deterministic sync so schools, clinics, and field teams keep working even when internet drops.",
  },
  {
    icon: Smartphone,
    title: "Local payments & channels",
    desc: "We integrate naturally with Mobile Money (MTN MoMo & Airtel Money), Card milestones, and WhatsApp workflows that Ugandan customers and staff actually open.",
  },
  {
    icon: Code2,
    title: "Direct founder-led engineering",
    desc: "You work directly with the engineering team designing your database and shipping your interface—never filtered through layers of account managers.",
  },
];

const ENGINEERING_PRINCIPLES = [
  {
    num: "01",
    title: "Clarity before code",
    desc: "We map user roles, edge cases, and data structures in plain language and clickable prototypes before writing production code—so scope stays predictable.",
  },
  {
    num: "02",
    title: "Built for everyday operators",
    desc: "Software succeeds when busy teachers, clerks, and managers enjoy using it on real phones and counter laptops—not just in ideal demo rooms.",
  },
  {
    num: "03",
    title: "Milestone transparency",
    desc: "Every build moves through visible stages with live staging previews and weekly check-ins. You inspect working software before releasing the next milestone payment.",
  },
  {
    num: "04",
    title: "Zero vendor lock-in",
    desc: "Your infrastructure shouldn’t be held hostage by proprietary retainers. Upon full payment, we hand over the full Source Code, Design Files, and walkthrough training.",
  },
];

const PRODUCTION_PROOF_METRICS = [
  { value: "1", label: "System in Production" },
  { value: "207", label: "Enrolled Learners" },
  { value: "19", label: "Active Staff & Cohorts" },
  { value: "20+", label: "Active Teachers" },
  { value: "1,600+", label: "Marks Records Logged" },
];

interface HandoverArtifact {
  id: string;
  num: string;
  title: string;
  formatTag: string;
  icon: typeof FolderGit2;
  summary: string;
  ownershipRule: string;
  deliverables: string[];
  manifestPreview: {
    label: string;
    items: string[];
  };
}

const HANDOVER_ARTIFACTS: HandoverArtifact[] = [
  {
    id: "git-source",
    num: "01",
    title: "Clean Git Source Code Repository",
    formatTag: "GITHUB / ZIP ARCHIVE",
    icon: FolderGit2,
    summary:
      "Full frontend, backend, and automation source code transferred directly to your organization’s Git repository with clean commit history, environment templates, and build scripts.",
    ownershipRule: "100% IP & Source Code transferred upon completion of full payment.",
    deliverables: [
      "Complete TypeScript / React / API codebase with zero obfuscated bundles",
      "Documented .env.example and deployment configuration for independent hosting",
      "Zero proprietary Arch Computing runtime dependencies or license traps",
    ],
    manifestPreview: {
      label: "REPOSITORY HANDOVER MANIFEST",
      items: [
        "├── src/ (Modular application & UI components)",
        "├── supabase/ & api/ (Functions, edge handlers & webhooks)",
        "├── .env.example (All required integration keys documented)",
        "└── README.md (Local setup, build & production deploy steps)",
      ],
    },
  },
  {
    id: "postgres-migrations",
    num: "02",
    title: "PostgreSQL Migrations & Schema Docs",
    formatTag: "SQL MIGRATIONS & RLS",
    icon: Database,
    summary:
      "Every table definition, foreign-key constraint, index, and Row-Level Security (RLS) policy is versioned as repeatable SQL migrations alongside plain-English entity documentation.",
    ownershipRule: "Your data model stays portable across Supabase, RDS, or self-hosted Postgres.",
    deliverables: [
      "Ordered SQL migration files for clean environment reproduction",
      "Row-Level Security policy matrix mapped to each staff and admin role",
      "Backup, export, and disaster-recovery verification checklist",
    ],
    manifestPreview: {
      label: "DATABASE ARTIFACT BUNDLE",
      items: [
        "├── migrations/0001_core_schema.sql (Tables, constraints & indexes)",
        "├── migrations/0002_rls_policies.sql (Role-scoped access rules)",
        "├── docs/schema-overview.md (Entity relationships & key flows)",
        "└── scripts/backup-verify.sh (Standard pg_dump recovery guide)",
      ],
    },
  },
  {
    id: "figma-design",
    num: "03",
    title: "Editable Figma / Design Files",
    formatTag: "FIGMA & TOKENS",
    icon: Figma,
    summary:
      "Your team receives the editable Figma project containing all screen layouts, responsive breakpoints, component variants, typography rules, and exported brand assets.",
    ownershipRule: "Full Design Files handed over alongside source code on final payment.",
    deliverables: [
      "Editable Figma file with named frames for desktop, tablet, and mobile views",
      "Reusable component library, color tokens, and typography scale",
      "Print/PDF templates and SVG brand assets ready for future designers",
    ],
    manifestPreview: {
      label: "DESIGN SYSTEM & ASSET PACK",
      items: [
        "├── 01_Design_Tokens (Color, spacing & typography styles)",
        "├── 02_Components (Buttons, forms, tables & status badges)",
        "├── 03_Production_Screens (Every approved workflow & role view)",
        "└── exports/ (Optimized SVG icons, logos & print templates)",
      ],
    },
  },
  {
    id: "staff-walkthroughs",
    num: "04",
    title: "Role-Based Staff Walkthroughs",
    formatTag: "TRAINING & SOPs",
    icon: Users,
    summary:
      "Software only delivers value when everyday operators know how to run it confidently. We conduct role-based walkthroughs tailored to admins, clerks, teachers, or finance leads.",
    ownershipRule: "Structured operational handover before final sign-off—never drop-and-run.",
    deliverables: [
      "Focused live training sessions grouped by daily user role",
      "Recorded video walkthroughs and quick-reference operator checklists",
      "Direct WhatsApp & email engineering channel during launch transition",
    ],
    manifestPreview: {
      label: "OPERATIONAL ENABLEMENT KIT",
      items: [
        "├── Admin_Walkthrough (Permissions, backups & milestone settings)",
        "├── Operator_Guide (Daily entries, Mobile Money & offline sync)",
        "├── Finance_Reporting (Audit exports, reconciliations & PDF batches)",
        "└── Launch_Support (Direct Kampala/Mukono & remote transition window)",
      ],
    },
  },
];

export function About() {
  const [activeArtifactId, setActiveArtifactId] = useState<string>(HANDOVER_ARTIFACTS[0].id);
  const shouldReduceMotion = useReducedMotion();
  const pillarsCarousel = useMobileSnapCarousel(UGANDA_PILLARS.length);
  const principlesCarousel = useMobileSnapCarousel(ENGINEERING_PRINCIPLES.length);

  const activeArtifact =
    HANDOVER_ARTIFACTS.find((artifact) => artifact.id === activeArtifactId) ??
    HANDOVER_ARTIFACTS[0];
  const ActiveArtifactIcon = activeArtifact.icon;

  return (
    <div className="min-h-screen bg-white text-[#121317] overflow-x-clip">
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden pt-20 sm:pt-24 md:pt-28 lg:pt-36 pb-8 md:pb-14 lg:pb-24 bg-white">
        <HeroAtmosphere variant="brand" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
          <ScrollReveal y={18} className="max-w-4xl mb-6 md:mb-10 lg:mb-14">
            <div className="inline-flex items-center gap-2.5 mb-3 md:mb-5">
              <span className="w-5 h-px bg-[#B54D25]" aria-hidden="true" />
              <span className="font-['JetBrains_Mono'] text-[10.5px] sm:text-[11px] font-medium uppercase tracking-[0.16em] text-[#45474D]">
                ABOUT ARCH COMPUTING
              </span>
            </div>

            <h1 className="arch-display-xl text-[clamp(1.85rem,6.8vw,3.625rem)] sm:text-5xl md:text-[58px] leading-[1.08] break-words text-[#121317] mb-3.5 md:mb-6">
              Ugandan engineering studio built on clear systems and full client ownership.
            </h1>

            <p className="text-[14.5px] sm:text-base md:text-[18px] text-[#45474D] leading-[1.55] md:leading-[1.65] max-w-3xl mb-5 md:mb-8">
              Arch Computing is a founder-led engineering team operating out of Mukono and Kampala, Uganda. With 3 years of engineering experience, we build custom web platforms, operational databases, and practical automation systems for Ugandan, East African, and remote teams—with honest timelines and zero lock-in.
            </p>

            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3.5">
              <Link
                to="/demos"
                className="min-h-[46px] px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-[#B54D25] hover:bg-[#121317] active:scale-[0.97] text-white text-[13.5px] sm:text-sm font-medium inline-flex items-center justify-center gap-2 whitespace-nowrap transition-all"
              >
                <Play size={13} className="fill-current shrink-0" />
                <span>Live Sandboxes</span>
                <ArrowUpRight size={14} className="shrink-0" />
              </Link>
              <Link
                to="/capabilities"
                className="arch-cta-secondary min-h-[46px] px-5 sm:px-6 py-2.5 sm:py-3 rounded-full text-[13.5px] sm:text-sm font-medium inline-flex items-center justify-center gap-2 whitespace-nowrap active:scale-[0.97] transition-all"
              >
                <Layers size={14} className="shrink-0" />
                <span>Capabilities</span>
                <ArrowRight size={14} className="shrink-0" />
              </Link>
            </div>
          </ScrollReveal>

          {/* Studio Visual Atmosphere Stage */}
          <div className="mb-8 md:mb-12 space-y-2.5 sm:space-y-3 group arch-bento-card rounded-2xl sm:rounded-[28px] md:rounded-[32px]">
            <ParallaxMediaStage
              src="/assets/arch/media/software-stage.jpg"
              alt="Arch Computing engineering systems in Mukono & Kampala, Uganda"
              aspectClass="aspect-[16/9] sm:aspect-[16/7]"
            />
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-1">
              <span className="w-fit inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[rgba(18,19,23,0.08)] font-['JetBrains_Mono'] text-[10px] sm:text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#121317] shadow-2xs">
                <span className="w-1.5 h-1.5 rounded-full bg-[#B54D25] shrink-0" />
                MUKONO &amp; KAMPALA · FOUNDER-LED STUDIO
              </span>
              <span className="text-xs font-medium text-[#45474D]">
                100% Source Code &amp; Design Files · Zero Lock-In
              </span>
            </div>
          </div>

          {/* Verified Studio Metrics Strip */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2.5 sm:gap-5">
            {STUDIO_FACTS.map((fact, idx) => (
              <div
                key={fact.label}
                className={`h-full rounded-2xl sm:rounded-3xl bg-[#F8F9FC] border border-[rgba(18,19,23,0.08)] hover:border-[rgba(18,19,23,0.18)] hover:bg-white md:hover:-translate-y-0.5 md:hover:shadow-[0_12px_28px_rgba(18,19,23,0.05)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] p-4 sm:p-7 ${
                  idx === STUDIO_FACTS.length - 1 ? "col-span-2 md:col-span-1" : ""
                }`}
              >
                <div className="text-2xl sm:text-3xl md:text-4xl font-[450] tracking-[-0.025em] text-[#121317] mb-1.5 sm:mb-2">
                  {fact.value}
                </div>
                <div className="text-[14px] sm:text-[15px] font-medium text-[#121317] mb-1">
                  {fact.label}
                </div>
                <p className="text-xs sm:text-sm text-[#45474D] leading-relaxed">
                  {fact.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Uganda-First Engineering Approach */}
      <section className="py-8 md:py-14 lg:py-28 overflow-x-clip bg-[#F8F9FC] border-t border-[rgba(18,19,23,0.08)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8 lg:gap-12 items-start">
            <ScrollReveal className="lg:col-span-5">
              <div className="inline-flex items-center gap-2.5 mb-2.5 md:mb-4">
                <span className="w-5 h-px bg-[#B54D25]" aria-hidden="true" />
                <span className="font-['JetBrains_Mono'] text-[10.5px] sm:text-[11px] font-medium uppercase tracking-[0.16em] text-[#45474D]">
                  UGANDA-FIRST ENGINEERING
                </span>
              </div>

              <h2 className="arch-display-lg text-[clamp(1.6rem,5.8vw,2.25rem)] sm:text-4xl text-[#121317] mb-3 md:mb-4 break-words">
                Designed from Mukono &amp; Kampala for real operating conditions.
              </h2>

              <p className="text-[14.5px] sm:text-base text-[#45474D] leading-[1.55] md:leading-[1.65] mb-5 md:mb-8">
                Many software agencies build for fast fibre connections and Western card-only billing, then hand clients tools that stall in everyday Ugandan operations. We engineer from the ground up for how teams here actually work—and those same resilient habits serve remote international teams just as well.
              </p>

              {/* Obsidian Location & Direct Access Card */}
              <div className="rounded-2xl sm:rounded-3xl bg-[#121317] text-white p-5 sm:p-7 border border-white/10">
                <div className="flex items-center gap-2 text-[#E87A4F] font-['JetBrains_Mono'] text-[10.5px] sm:text-[11px] uppercase tracking-[0.14em] mb-2.5 sm:mb-3">
                  <MapPin size={14} />
                  <span>ROOTED IN UGANDA</span>
                </div>
                <div className="text-lg sm:text-xl font-[450] tracking-tight text-white mb-1">
                  Mukono &amp; Kampala, Uganda
                </div>
                <p className="text-sm text-[#C8CDD8] leading-relaxed mb-4 sm:mb-5">
                  Serving Ugandan businesses, East African organizations, and remote teams worldwide.
                </p>

                <div className="pt-4 border-t border-white/10">
                  <DirectChannelPills dark topicOverride="Arch Computing Architecture & Partnership" />
                </div>
              </div>
            </ScrollReveal>

            <div className="lg:col-span-7 min-w-0">
              <div tabIndex={0}
                ref={pillarsCarousel.trackRef}
                onScroll={pillarsCarousel.onScroll}
                className="flex md:grid md:grid-cols-3 lg:grid-cols-1 gap-3 md:gap-4 lg:gap-5 overflow-x-auto md:overflow-visible snap-x snap-mandatory hide-scrollbar -mx-4 px-4 sm:-mx-6 sm:px-6 md:mx-0 md:px-0 pb-2 md:pb-0 scroll-pl-4"
              >
                {UGANDA_PILLARS.map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <div
                      key={pillar.title}
                      className="w-[82vw] max-w-[308px] shrink-0 snap-start md:w-auto md:max-w-none bg-white rounded-2xl sm:rounded-3xl border border-[rgba(18,19,23,0.08)] p-4 sm:p-5 lg:p-7 flex flex-col lg:flex-row gap-3.5 lg:gap-5 items-start"
                    >
                      <Icon size={22} strokeWidth={1.75} className="text-[#B54D25] shrink-0 mt-0.5" />
                      <div>
                        <h3 className="text-[17px] lg:text-xl font-[450] tracking-[-0.015em] text-[#121317] mb-1.5 sm:mb-2">
                          {pillar.title}
                        </h3>
                        <p className="text-[13.5px] sm:text-[14px] lg:text-[15px] text-[#45474D] leading-[1.52]">
                          {pillar.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
              <MobileSnapDots
                count={UGANDA_PILLARS.length}
                activeIndex={pillarsCarousel.activeIndex}
                onSelect={pillarsCarousel.scrollToIndex}
                label="Uganda-first engineering pillars"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. 4 Crisp Engineering Principles */}
      <section className="py-8 md:py-14 lg:py-28 overflow-x-clip bg-white border-t border-[rgba(18,19,23,0.08)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
          <ScrollReveal className="max-w-2xl mb-5 md:mb-10 lg:mb-14">
            <div className="inline-flex items-center gap-2.5 mb-2.5 md:mb-4">
              <span className="w-5 h-px bg-[#B54D25]" aria-hidden="true" />
              <span className="font-['JetBrains_Mono'] text-[10.5px] sm:text-[11px] font-medium uppercase tracking-[0.16em] text-[#45474D]">
                ENGINEERING PRINCIPLES
              </span>
            </div>
            <h2 className="arch-display-lg text-[clamp(1.6rem,5.8vw,2.625rem)] sm:text-4xl md:text-[42px] text-[#121317] break-words">
              How we keep every build honest, clean, and durable.
            </h2>
          </ScrollReveal>

          <div tabIndex={0}
            ref={principlesCarousel.trackRef}
            onScroll={principlesCarousel.onScroll}
            className="flex md:grid md:grid-cols-2 gap-3 md:gap-5 lg:gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory hide-scrollbar -mx-4 px-4 sm:-mx-6 sm:px-6 md:mx-0 md:px-0 pb-2 md:pb-0 scroll-pl-4"
          >
            {ENGINEERING_PRINCIPLES.map((principle) => (
              <div
                key={principle.num}
                className="w-[82vw] max-w-[308px] shrink-0 snap-start md:w-auto md:max-w-none h-auto md:h-full rounded-2xl sm:rounded-3xl bg-[#F8F9FC] border border-[rgba(18,19,23,0.08)] p-4 sm:p-6 lg:p-9"
              >
                <div className="font-['JetBrains_Mono'] text-xs font-medium text-[#B54D25] mb-2.5 sm:mb-4">
                  {principle.num}
                </div>
                <h3 className="text-[17px] sm:text-xl md:text-2xl font-[450] tracking-[-0.02em] text-[#121317] mb-1.5 sm:mb-3">
                  {principle.title}
                </h3>
                <p className="text-[13.5px] sm:text-[15px] text-[#45474D] leading-[1.52]">
                  {principle.desc}
                </p>
              </div>
            ))}
          </div>
          <MobileSnapDots
            count={ENGINEERING_PRINCIPLES.length}
            activeIndex={principlesCarousel.activeIndex}
            onSelect={principlesCarousel.scrollToIndex}
            label="Engineering principles carousel"
          />
        </div>
      </section>

      {/* 4. Interactive 100% IP & Source Handover Verification */}
      <section className="py-8 md:py-14 lg:py-28 overflow-x-clip bg-[#F8F9FC] border-t border-[rgba(18,19,23,0.08)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
          <div className="rounded-2xl sm:rounded-3xl bg-white border border-[rgba(18,19,23,0.08)] p-4 sm:p-6 md:p-8 lg:p-11 shadow-[0_12px_40px_rgba(18,19,23,0.04)]">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-6 pb-5 sm:pb-7 lg:pb-8 border-b border-[rgba(18,19,23,0.08)]">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2.5 mb-2.5 sm:mb-4">
                  <span className="w-5 h-px bg-[#B54D25]" aria-hidden="true" />
                  <span className="font-['JetBrains_Mono'] text-[10.5px] sm:text-[11px] font-medium uppercase tracking-[0.16em] text-[#45474D]">
                    100% IP &amp; SOURCE HANDOVER VERIFICATION
                  </span>
                </div>
                <h2 className="text-[clamp(1.45rem,5.2vw,2.25rem)] sm:text-3xl md:text-[36px] font-[450] tracking-[-0.025em] leading-[1.15] text-[#121317] mb-2 sm:mb-3">
                  Inspect every artifact handed over upon full payment.
                </h2>
                <p className="text-[14px] sm:text-[15px] md:text-base text-[#45474D] leading-[1.52]">
                  Toggle through the four deliverables included in every completed engagement—funded transparently across Mobile Money (MTN MoMo &amp; Airtel Money) or Card milestones.
                </p>
              </div>

              <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#FAF6F3] border border-[rgba(205,94,51,0.25)] font-['JetBrains_Mono'] text-[10.5px] sm:text-[11px] font-medium uppercase tracking-[0.12em] text-[#121317] w-fit shrink-0 max-w-full">
                <ShieldCheck size={14} className="text-[#B54D25] shrink-0" />
                <span className="truncate">4 / 4 ARTIFACTS INCLUDED · ZERO LOCK-IN</span>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 pt-5 sm:pt-7 lg:pt-8 items-stretch">
              {/* 4 Toggleable Handover Artifacts */}
              <div tabIndex={0}
                className="lg:col-span-5 flex md:grid md:grid-cols-2 lg:flex lg:flex-col gap-2.5 lg:gap-3 overflow-x-auto md:overflow-visible snap-x snap-mandatory hide-scrollbar -mx-1 px-1 pb-1 md:pb-0"
                role="tablist"
                aria-label="Handover Artifacts"
              >
                {HANDOVER_ARTIFACTS.map((artifact) => {
                  const Icon = artifact.icon;
                  const isActive = artifact.id === activeArtifact.id;
                  return (
                    <button
                      key={artifact.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveArtifactId(artifact.id)}
                      className={`w-[74vw] max-w-[260px] shrink-0 snap-start md:w-auto md:max-w-none min-h-[52px] text-left rounded-2xl p-3.5 sm:p-4 lg:p-5 border active:scale-[0.97] transition-all cursor-pointer ${
                        isActive
                          ? "bg-[#121317] text-white border-[#121317] shadow-[0_12px_28px_rgba(18,19,23,0.12)]"
                          : "bg-[#F8F9FC] text-[#121317] border-[rgba(18,19,23,0.08)] hover:border-[#CD5E33]/50 hover:bg-white"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 sm:gap-3 mb-1.5 sm:mb-2">
                        <span
                          className={`font-['JetBrains_Mono'] text-[10px] sm:text-[10.5px] font-medium uppercase tracking-[0.13em] ${
                            isActive ? "text-[#E87A4F]" : "text-[#45474D]"
                          }`}
                        >
                          ARTIFACT {artifact.num} · {artifact.formatTag}
                        </span>
                        <Icon
                          size={16}
                          className={`shrink-0 ${isActive ? "text-[#E87A4F]" : "text-[#45474D]"}`}
                        />
                      </div>
                      <div className="text-[14px] sm:text-[15px] lg:text-[16px] font-medium tracking-[-0.01em] flex items-center justify-between gap-2">
                        <span>{artifact.title}</span>
                        <CheckCircle2
                          size={16}
                          className={`shrink-0 ${
                            isActive ? "text-[#E87A4F]" : "text-emerald-600"
                          }`}
                        />
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Active Artifact Inspector */}
              <div className="lg:col-span-7 min-w-0">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeArtifact.id}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    role="tabpanel"
                    className="h-full rounded-2xl sm:rounded-3xl bg-[#FAF6F3] border border-[rgba(205,94,51,0.2)] p-4 sm:p-6 md:p-8 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-3 mb-4 sm:mb-5">
                        <div className="flex items-center gap-3">
                          <ActiveArtifactIcon size={24} strokeWidth={1.65} className="text-[#B54D25] shrink-0" />
                          <div>
                            <div className="font-['JetBrains_Mono'] text-[10px] sm:text-[10.5px] font-medium uppercase tracking-[0.14em] text-[#B54D25]">
                              HANDOVER ARTIFACT {activeArtifact.num}
                            </div>
                            <h3 className="text-lg sm:text-xl font-[450] tracking-[-0.015em] text-[#121317]">
                              {activeArtifact.title}
                            </h3>
                          </div>
                        </div>

                        <span className="font-['JetBrains_Mono'] text-[10px] sm:text-[10.5px] px-3 py-1 rounded-full bg-white border border-[rgba(18,19,23,0.08)] text-[#121317]">
                          RELEASED ON FULL PAYMENT
                        </span>
                      </div>

                      <p className="text-[14px] sm:text-[15px] text-[#45474D] leading-relaxed mb-4 sm:mb-5">
                        {activeArtifact.summary}
                      </p>

                      <ul className="space-y-2 sm:space-y-2.5 mb-5 sm:mb-6">
                        {activeArtifact.deliverables.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-[13.5px] sm:text-sm text-[#121317]"
                          >
                            <CheckCircle2
                              size={16}
                              className="text-[#B54D25] shrink-0 mt-0.5"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <div tabIndex={0} className="rounded-xl sm:rounded-2xl bg-[#121317] text-white p-4 sm:p-5 border border-white/10 overflow-x-auto">
                        <div className="font-['JetBrains_Mono'] text-[10px] sm:text-[10.5px] font-medium uppercase tracking-[0.14em] text-[#E87A4F] mb-2.5 sm:mb-3">
                          {activeArtifact.manifestPreview.label}
                        </div>
                        <div className="space-y-1.5 font-['JetBrains_Mono'] text-[11.5px] sm:text-xs text-[#E5E7EB]">
                          {activeArtifact.manifestPreview.items.map((line) => (
                            <div key={line} className="leading-relaxed break-words">
                              {line}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="mt-5 sm:mt-6 pt-4 sm:pt-5 border-t border-[rgba(18,19,23,0.08)] flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
                      <div className="text-xs text-[#45474D] font-medium">
                        {activeArtifact.ownershipRule}
                      </div>

                      <div className="flex flex-wrap items-center gap-3 shrink-0">
                        <Link
                          to="/demos"
                          className="min-h-[44px] inline-flex items-center gap-1.5 text-xs font-medium text-[#121317] hover:text-[#B54D25] active:scale-[0.97] transition-all"
                        >
                          <span>Explore Live Sandboxes</span>
                          <ArrowUpRight size={14} className="text-[#B54D25]" />
                        </Link>
                        <Link
                          to="/capabilities"
                          className="min-h-[44px] inline-flex items-center gap-1.5 text-xs font-medium text-[#121317] hover:text-[#B54D25] active:scale-[0.97] transition-all"
                        >
                          <span>Inspect Unbundled Capabilities</span>
                          <ArrowRight size={14} className="text-[#B54D25]" />
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Verified Production Proof Summary */}
      <section className="py-8 md:py-14 lg:py-24 overflow-x-clip bg-[#FAF6F3] border-t border-[rgba(205,94,51,0.18)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
          <div className="rounded-2xl sm:rounded-3xl bg-white border border-[rgba(18,19,23,0.08)] p-5 sm:p-7 md:p-8 lg:p-11">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 sm:gap-8 mb-5 sm:mb-8">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FAF6F3] border border-[rgba(205,94,51,0.22)] mb-3 sm:mb-4">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
                  <span className="font-['JetBrains_Mono'] text-[10.5px] sm:text-[11px] font-medium uppercase tracking-[0.14em] text-[#121317]">
                    VERIFIED PRODUCTION PROOF
                  </span>
                </div>
                <h2 className="text-[clamp(1.45rem,5.2vw,2.25rem)] sm:text-3xl md:text-[36px] font-[450] tracking-[-0.025em] leading-[1.15] text-[#121317] mb-2 sm:mb-3">
                  Smart Report Engine &amp; Academic Control Room
                </h2>
                <p className="text-[14px] sm:text-[15px] md:text-base text-[#45474D] leading-[1.52]">
                  Our live Ugandan dual-curriculum school system runs daily in production with React, Supabase, IndexedDB offline sync, and a bilingual English/Arabic RTL-LTR PDF engine. School name omitted for client confidentiality.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 shrink-0">
                <Link
                  to="/demos"
                  className="flex-1 sm:flex-none min-h-[46px] px-5 py-3 rounded-full bg-[#B54D25] hover:bg-[#121317] active:scale-[0.97] text-white text-sm font-medium inline-flex items-center justify-center gap-2 transition-all"
                >
                  <span>Explore Live Sandboxes</span>
                  <ArrowUpRight size={15} />
                </Link>
                <Link
                  to="/resources/case-studies"
                  className="flex-1 sm:flex-none arch-cta-secondary min-h-[46px] px-5 py-3 rounded-full text-sm font-medium inline-flex items-center justify-center gap-2 active:scale-[0.97] transition-all"
                >
                  <span>Inspect 5 live modules</span>
                  <ArrowUpRight size={15} />
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 sm:gap-3.5 pt-5 sm:pt-6 border-t border-[rgba(18,19,23,0.08)]">
              {PRODUCTION_PROOF_METRICS.map((item, idx) => (
                <div
                  key={item.label}
                  className={`rounded-xl sm:rounded-2xl bg-[#F8F9FC] border border-[rgba(18,19,23,0.07)] p-3.5 sm:p-4 ${
                    idx === PRODUCTION_PROOF_METRICS.length - 1 ? "col-span-2 sm:col-span-1" : ""
                  }`}
                >
                  <div className="text-xl sm:text-2xl font-[500] text-[#121317] tracking-[-0.02em] mb-0.5">
                    {item.value}
                  </div>
                  <div className="text-xs text-[#45474D]">{item.label}</div>
                </div>
              ))}
            </div>

            <div className="mt-5 sm:mt-6 flex flex-wrap items-center justify-between gap-3 sm:gap-4 text-xs text-[#6B7280]">
              <div className="inline-flex items-center gap-2">
                <ShieldCheck size={15} className="text-[#B54D25] shrink-0" />
                <span>All production figures verified directly from live deployment</span>
              </div>
              <div className="flex flex-wrap items-center gap-4 sm:gap-5">
                <Link
                  to="/capabilities"
                  className="min-h-[44px] inline-flex items-center gap-1.5 font-medium text-[#121317] hover:text-[#B54D25] active:scale-[0.97]"
                >
                  <span>Inspect Unbundled Capabilities</span>
                  <ArrowRight size={13} />
                </Link>
                <Link
                  to="/contact"
                  className="min-h-[44px] inline-flex items-center gap-1.5 font-medium text-[#121317] hover:text-[#B54D25] active:scale-[0.97]"
                >
                  <span>Start a consultation</span>
                  <ArrowRight size={13} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CommercialTrustSection surface="white" />
      <DeliveryPipelineSection surface="whisper" />
      <CTASection
        eyebrow="WORK WITH OUR ENGINEERS"
        title="Want to speak directly with the engineers who will build your system?"
        subtitle="Share your workflow, timeline, and operational bottlenecks with our Kampala & Mukono team—get a clear milestone plan with Mobile Money or Card billing and 100% source ownership."
        primaryLabel="Book a Discovery Call"
        primaryHref="/contact"
        secondaryLabel="Explore Live Sandboxes"
        secondaryHref="/demos"
      />
    </div>
  );
}

