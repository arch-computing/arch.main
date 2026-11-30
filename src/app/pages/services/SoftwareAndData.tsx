import {
  BarChart3,
  CreditCard,
  Database,
  Layers,
  Server,
  ShieldCheck,
} from "lucide-react";
import { BRAND, BRAND_LOGO } from "../../brand";
import { OwnershipSection } from "../../components/OwnershipSection";
import { ServiceTemplate } from "../../components/ServiceTemplate";

function SoftwareHeroVisual() {
  return (
    <aside
      aria-label="Software and data architecture pipeline preview"
      className="bg-sim-bg border border-sim-border rounded-[var(--radius-lg)] overflow-hidden shadow-2xl"
    >
      <div className="bg-sim-bar px-4 py-3 border-b border-sim-border flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span
            className="w-9 h-9 rounded-[var(--radius-sm)] bg-bg-dark border border-accent-keystone inline-flex items-center justify-center p-1.5 shrink-0"
            aria-hidden="true"
          >
            <img
              src={BRAND_LOGO}
              alt=""
              width={20}
              height={20}
              className="w-full h-full object-contain"
            />
          </span>
          <div>
            <p className="text-sm font-bold text-text-white leading-tight">
              Software &amp; Data Systems
            </p>
            <p className="text-xs text-text-muted leading-tight mt-0.5">
              Internal business tools &amp; reliable pipelines
            </p>
          </div>
        </div>
        <span className="font-mono-tech text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-accent-tint-dark border border-accent-keystone text-accent-text-dark">
          Production Grade
        </span>
      </div>

      <div className="p-5 space-y-4">
        <div className="rounded-[var(--radius-md)] bg-sim-bubble-in border border-sim-border p-4">
          <p className="font-mono-tech text-xs text-accent-text-dark uppercase tracking-wider mb-1.5">
            01 // Unified Operations Ledger
          </p>
          <p className="text-sm font-bold text-text-white">
            Single source of truth replacing fragmented files
          </p>
          <p className="mt-1 text-xs text-text-muted leading-relaxed">
            Centralized inventory, customer accounts, and order records with
            role-based permissions for managers, cashiers, and administrators.
          </p>
        </div>

        <div className="rounded-[var(--radius-md)] bg-sim-bubble-out border border-sim-bubble-out-border p-4">
          <p className="font-mono-tech text-xs text-accent-text-dark uppercase tracking-wider mb-1.5">
            02 // Mobile Money Reconciliations
          </p>
          <p className="text-sm font-bold text-text-white">
            Automated MTN MoMo &amp; Airtel Money matching
          </p>
          <p className="mt-1 text-xs text-text-muted leading-relaxed">
            Direct webhook links verify transaction IDs and link payments to
            invoices automatically without manual SMS receipt checks.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-2.5 pt-1 text-center font-mono-tech text-xs">
          <div className="rounded-[var(--radius-sm)] bg-bg-dark border border-border-dark p-3 text-text-white">
            <Layers className="w-4 h-4 mx-auto mb-1 text-accent-text-dark" strokeWidth={2} aria-hidden="true" />
            <span>Dashboards</span>
          </div>
          <div className="rounded-[var(--radius-sm)] bg-bg-dark border border-border-dark p-3 text-text-white">
            <CreditCard className="w-4 h-4 mx-auto mb-1 text-accent-text-dark" strokeWidth={2} aria-hidden="true" />
            <span>MoMo Sync</span>
          </div>
          <div className="rounded-[var(--radius-sm)] bg-bg-dark border border-border-dark p-3 text-text-white">
            <Database className="w-4 h-4 mx-auto mb-1 text-accent-text-dark" strokeWidth={2} aria-hidden="true" />
            <span>Clean Data</span>
          </div>
        </div>
      </div>

      <div className="bg-sim-bar px-4 py-2.5 border-t border-sim-border flex items-center justify-between font-mono-tech text-xs text-text-muted">
        <span>{BRAND.location} • Reliable operational software</span>
        <span className="inline-flex items-center gap-1 text-accent-text-dark font-bold">
          <ShieldCheck className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
          <span>Full Handover</span>
        </span>
      </div>
    </aside>
  );
}

/**
 * Software & Data Systems service page built on canonical ServiceTemplate,
 * consolidating custom web applications, internal tools, and database architecture.
 */
export function SoftwareAndData() {
  return (
    <ServiceTemplate
      seo={{
        title: "Software & Data Systems Engineering — Arch Computing (Uganda)",
        description:
          "Custom operational software, internal dashboards, inventory and POS systems, MoMo payment integrations, and structured data cleanup for businesses in Uganda.",
        serviceName: "Software and Data Systems",
      }}
      hero={{
        eyebrow: `${BRAND.location} • Software & Data Systems`,
        headlinePrefix: "Internal business software and clean data systems built for",
        headlineEmphasis: "real daily operations.",
        lead: "We replace tangled spreadsheets, manual paperwork, and fragmented tools with dependable internal dashboards, inventory tracking, POS workflows, and automated Mobile Money payment reconciliations—with full Source Code and Design Files handed over after full payment.",
        ctaLabel: "Request a software quote on WhatsApp",
        whatsappMessage:
          "Hello Arch Computing, I would like to request a custom quotation for a software and data systems project.",
        highlights: [
          "Operational dashboards, inventory & point of sale",
          "MTN MoMo & Airtel Money API reconciliations",
          "Source Code & Design Files after full payment",
        ],
        visual: <SoftwareHeroVisual />,
      }}
      whoItIsFor={{
        eyebrow: "Who It Is For",
        heading: "Built for businesses outgrowing manual spreadsheets.",
        intro:
          "When your day-to-day operations rely on scattered files, paper ledgers, or disjointed messaging threads, errors multiply and stock goes missing.",
        audiences: [
          {
            segment: "Retailers & Distributors",
            title: "Managing inventory & sales across locations",
            description:
              "You need a unified system to record stock movements, branch transfers, and point-of-sale entries without manual recalculations or missing items.",
          },
          {
            segment: "Service Companies & Clinics",
            title: "Tracking jobs, appointments & client files",
            description:
              "You need role-based staff dashboards to manage client workflows, service history, and team task assignments securely in one place.",
          },
          {
            segment: "Organisations & Institutions",
            title: "Organizing records & financial reconciliations",
            description:
              "You need custom data pipelines that import legacy files, link to Mobile Money transaction records, and generate clear operational summaries.",
          },
        ],
      }}
      problems={{
        eyebrow: "Problems We Solve",
        heading: "Eliminating daily data headaches and operational friction.",
        items: [
          {
            tag: "01 // Lost Stock & Missing Records",
            title: "Spreadsheet version chaos and duplicate entries",
            before:
              "Multiple team members edit different copies of an inventory sheet over WhatsApp, leading to conflicting numbers, oversold goods, and missing records.",
            after:
              "A single secure database with role-based permissions ensures every department accesses and updates the exact same real-time operational records.",
          },
          {
            tag: "02 // Payment Reconciliation Bottlenecks",
            title: "Manual matching of Mobile Money messages",
            before:
              "Finance staff spend hours at the end of every business day cross-referencing SMS payment alerts against paper receipts and bank notes.",
            after:
              "Automated webhook links match incoming MTN MoMo and Airtel Money payments directly to order numbers and customer accounts.",
          },
          {
            tag: "03 // Legacy Data Clutter",
            title: "Years of unorganized customer and transaction data",
            before:
              "Valuable operational history is locked inside corrupted spreadsheets, paper notebooks, or outdated software that cannot export cleanly.",
            after:
              "We clean, deduplicate, validate, and migrate your existing data into modern relational tables ready for fast search and automated reporting.",
          },
        ],
      }}
      deliverables={{
        eyebrow: "What You Get",
        heading: "Custom software built around your exact business workflow.",
        intro:
          "Every system is designed specifically for how your team works, engineered cleanly with full handover terms agreed upfront.",
        items: [
          {
            title: "Custom Operational Dashboards",
            description:
              "Secure, role-based browser portals for administrators, managers, and operational staff with real-time reporting.",
          },
          {
            title: "Inventory & Point-of-Sale (POS) Systems",
            description:
              "Barcoding, stock intake, sales logging, and multi-location inventory tracking built for fast everyday staff use.",
          },
          {
            title: "Mobile Money & API Integrations",
            description:
              "Automated payment verification and reconciliation linked directly with MTN MoMo, Airtel Money, and local banking APIs.",
          },
          {
            title: "Database Modeling & Data Migration",
            description:
              "Clean PostgreSQL or MySQL relational schema design, data sanitization, deduplication, and legacy spreadsheet imports.",
          },
          {
            title: "Clean Source Code",
            description:
              "Well-structured, documented TypeScript, React, and backend code handed over to your business after full payment.",
          },
          {
            title: "Design Files & Architecture Specs",
            description:
              "Interface mockups, database entity-relationship diagrams, and operational specifications handed over upon full payment.",
          },
        ],
      }}
      ownershipSlot={<OwnershipSection variant="full" />}
      process={{
        eyebrow: "How We Work",
        heading: "Four disciplined stages from operational review to handover.",
        intro:
          "We work closely with your operational leaders to ensure the software solves genuine bottlenecks before writing code.",
        steps: [
          {
            step: "01.",
            phase: "Step One",
            title: "Workflow Audit & Scope Definition",
            description:
              "We study your current spreadsheets, paperwork, and team handoffs to map the exact software requirements and provide a written quotation.",
          },
          {
            step: "02.",
            phase: "Step Two",
            title: "Data Architecture & Interface Wireframes",
            description:
              "We design the relational database schema and interactive screen layouts so you see exactly how data moves before implementation.",
          },
          {
            step: "03.",
            phase: "Step Three",
            title: "System Engineering & Local Testing",
            description:
              "We build the software, connect payment APIs, import your cleaned data, and test performance under realistic operational conditions.",
          },
          {
            step: "04.",
            phase: "Step Four",
            title: "Staff Training & Asset Handover",
            description:
              "We train your operators on the live system, monitor initial adoption, and hand over the complete Source Code and Design Files after full payment.",
          },
        ],
      }}
      proof={{
        eyebrow: "Honest Proof",
        heading: "Real operational system built and running in production.",
        data: {
          badge: "Live Production System • Uganda",
          title: "School Academic Records & Term Marks Data System",
          summary:
            "A custom production records and grading system built by Arch Computing for an active Ugandan school (name withheld for client confidentiality). Replaced paper marks rosters with a secure digital database, role-based teacher entry, and instant academic report generation.",
          metrics: [
            {
              value: "1",
              label: "1 system in production",
            },
            {
              value: "20+",
              label: "Used by over 20 teachers",
            },
            {
              value: "207 / 19",
              label: "Managing 207 enrolled learners and 19 active staff",
            },
            {
              value: "1,600+",
              label: "Live marks pipeline with 1,600+ records.",
            },
          ],
          note: "Verified production figures from an active Ugandan client deployment. School name withheld by request. Engineered backed by 3 years of software engineering experience.",
        },
      }}
      pricingSignal={{
        eyebrow: "Pricing Signal",
        heading: "Custom quotation based on system complexity and operational scope.",
        summary:
          "Because a single-location inventory tool and a multi-branch enterprise dashboard with payment webhooks have different engineering requirements, every project receives a tailored written quotation.",
        factors: [
          "Number of distinct user roles (admin, manager, cashier, field staff)",
          "Volume and condition of legacy spreadsheet data requiring cleanup and migration",
          "External API links (MTN MoMo, Airtel Money, SMS gateways, hardware scanners)",
          "Offline-first sync or multi-branch network synchronization requirements",
        ],
        ctaLabel: "Request a custom software quote",
        whatsappMessage:
          "Hello Arch Computing, I would like to discuss a custom quote for an internal software or data system.",
      }}
      faq={{
        eyebrow: "Common Questions",
        heading: "Practical answers before you request a quote.",
        items: [
          {
            question: "How do you quote for custom business software?",
            answer:
              "We review your operational workflow, required user roles, and existing data sources first. Once we map the scope in writing, we provide a transparent custom quotation.",
          },
          {
            question: "Can our existing Excel data be transferred to the new system?",
            answer:
              "Yes. We specialize in data cleanup, deduplication, and structured migration, converting your messy historical spreadsheets into a reliable relational database.",
          },
          {
            question: "Does the software integrate with MTN MoMo and Airtel Money?",
            answer:
              "Yes. We configure automated API webhooks and payment verification routines so your accounts reconcile transactions directly without manual SMS checks.",
          },
          {
            question: "Who owns the software and database after development?",
            answer:
              "Your business owns the complete system. Both the Source Code and Design Files are handed over directly to you after full payment is settled.",
          },
          {
            question: "What happens if our internet connection is unstable?",
            answer:
              "We design operational workflows to withstand intermittent mobile connections, utilizing local caching and batch syncing where necessary so staff are not blocked.",
          },
          {
            question: "Do you provide staff training after launch?",
            answer:
              "Yes. Every custom software build includes operator walkthroughs and practical usage guidance to ensure your team transitions smoothly from day one.",
          },
        ],
      }}
      closingCta={{
        eyebrow: "Next Step",
        heading: "Ready to streamline your business operations?",
        body: "Tell us what manual processes or spreadsheets are slowing down your team. We will review your workflow and prepare a detailed written proposal.",
        ctaLabel: "Chat on WhatsApp",
        whatsappMessage:
          "Hello Arch Computing, I read your Software & Data Systems page and would like to schedule a discussion.",
      }}
    />
  );
}
