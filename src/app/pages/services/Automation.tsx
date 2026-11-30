import {
  BarChart3,
  Bot,
  Clock,
  MessageSquare,
  Receipt,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { BRAND, BRAND_LOGO } from "../../brand";
import { OwnershipSection } from "../../components/OwnershipSection";
import { ServiceTemplate } from "../../components/ServiceTemplate";

function AutomationHeroVisual() {
  return (
    <aside
      aria-label="Arch AI Beta WhatsApp workflow simulator"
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
            <div className="flex items-center gap-2">
              <p className="text-sm font-bold text-text-white leading-tight">
                Arch AI
              </p>
              <span className="font-mono-tech text-xs font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-accent-tint-dark border border-accent-keystone text-accent-text-dark">
                Beta
              </span>
            </div>
            <p className="text-xs text-text-muted leading-tight mt-0.5">
              WhatsApp &amp; operational workflow engine
            </p>
          </div>
        </div>
        <span className="font-mono-tech text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-accent-tint-dark border border-accent-keystone text-accent-text-dark">
          24/7 Active
        </span>
      </div>

      <div className="p-5 space-y-4">
        {/* Customer Incoming Bubble */}
        <div className="rounded-[var(--radius-md)] bg-sim-bubble-in border border-sim-border p-4">
          <div className="flex items-center justify-between text-xs font-mono-tech text-text-muted mb-1.5">
            <span className="text-accent-text-dark font-bold">
              Customer Inquiry • WhatsApp
            </span>
            <span>9:15 PM</span>
          </div>
          <p className="text-sm font-bold text-text-white">
            &ldquo;Hello, do you have stock for 20 units and can I pay with
            MoMo?&rdquo;
          </p>
          <p className="mt-1 text-xs text-text-muted">
            Incoming lead after business hours while your staff is offline.
          </p>
        </div>

        {/* Arch AI Instant Reply */}
        <div className="rounded-[var(--radius-md)] bg-sim-bubble-out border border-sim-bubble-out-border p-4">
          <div className="flex items-center justify-between text-xs font-mono-tech text-accent-text-dark mb-1.5">
            <span className="font-bold flex items-center gap-1.5">
              <Bot className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
              <span>Arch AI (Beta) • Automated Response</span>
            </span>
            <span>9:15 PM</span>
          </div>
          <p className="text-sm font-bold text-text-white">
            &ldquo;Yes! We have 20 units available at UGX 45,000 each. Total is
            UGX 900,000. Use Merchant ID 482910 to confirm.&rdquo;
          </p>
          <p className="mt-1 text-xs text-text-muted">
            Instant stock verification and payment routing with zero delay.
          </p>
        </div>

        {/* Ledger & Reconciliation Notification */}
        <div className="rounded-[var(--radius-md)] bg-bg-dark border border-border-dark p-3.5 flex items-start gap-3">
          <Receipt className="w-4 h-4 text-accent-text-dark shrink-0 mt-0.5" strokeWidth={2} aria-hidden="true" />
          <div className="text-xs">
            <p className="font-mono-tech font-bold text-text-white">
              Automated Payment &amp; Ledger Sync
            </p>
            <p className="text-text-muted mt-0.5 leading-relaxed">
              Webhook verifies MTN MoMo transaction, reserves stock in the
              database, and adds customer order to the morning dispatch report.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2.5 pt-1 text-center font-mono-tech text-xs">
          <div className="rounded-[var(--radius-sm)] bg-bg-dark border border-border-dark p-3 text-text-white">
            <MessageSquare className="w-4 h-4 mx-auto mb-1 text-accent-text-dark" strokeWidth={2} aria-hidden="true" />
            <span>24/7 Leads</span>
          </div>
          <div className="rounded-[var(--radius-sm)] bg-bg-dark border border-border-dark p-3 text-text-white">
            <Receipt className="w-4 h-4 mx-auto mb-1 text-accent-text-dark" strokeWidth={2} aria-hidden="true" />
            <span>MoMo Match</span>
          </div>
          <div className="rounded-[var(--radius-sm)] bg-bg-dark border border-border-dark p-3 text-text-white">
            <BarChart3 className="w-4 h-4 mx-auto mb-1 text-accent-text-dark" strokeWidth={2} aria-hidden="true" />
            <span>Daily Reports</span>
          </div>
        </div>
      </div>

      <div className="bg-sim-bar px-4 py-2.5 border-t border-sim-border flex items-center justify-between font-mono-tech text-xs text-text-muted">
        <span>{BRAND.location} • Human-supervised automation</span>
        <span className="inline-flex items-center gap-1 text-accent-text-dark font-bold">
          <ShieldCheck className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
          <span>Full Handover</span>
        </span>
      </div>
    </aside>
  );
}

/**
 * Flagship Automation & AI service page built on canonical ServiceTemplate,
 * featuring Arch AI (Beta) with business outcomes and full OwnershipSection.
 */
export function Automation() {
  return (
    <ServiceTemplate
      seo={{
        title: "Automation & Arch AI (Beta) — Arch Computing (Uganda)",
        description:
          "Automated WhatsApp lead replies, Mobile Money payment verification, daily reporting, and Arch AI (Beta) business workflow automation in Uganda.",
        serviceName: "Automation and AI",
      }}
      hero={{
        eyebrow: `${BRAND.location} • Flagship Practice`,
        headlinePrefix: "Automate WhatsApp customer replies and operational workflows with",
        headlineEmphasis: "Arch AI (Beta).",
        lead: "Never lose a customer inquiry while you sleep. We connect your WhatsApp line and operational databases to automated workflows that answer customer questions, verify Mobile Money transactions, and deliver morning sales reports—engineered with human oversight and transparent handover.",
        ctaLabel: "Explore Arch AI on WhatsApp",
        whatsappMessage:
          "Hello Arch Computing, I would like to request a custom quote for Automation & Arch AI (Beta).",
        highlights: [
          "24/7 WhatsApp customer inquiry & quote responses",
          "MTN MoMo & Airtel Money payment verification",
          "Source Code & Architecture handed over after full payment",
        ],
        visual: <AutomationHeroVisual />,
      }}
      whoItIsFor={{
        eyebrow: "Who It Is For",
        heading: "Built for businesses handling high customer volume on WhatsApp.",
        intro:
          "In Uganda, business happens on WhatsApp. When inquiries arrive at night, over weekends, or during rush hours, slow replies cost real sales.",
        audiences: [
          {
            segment: "High-Volume Retail & Wholesale",
            title: "Businesses receiving dozens of product chats daily",
            description:
              "You waste hours answering repetitive questions about prices, inventory, and delivery options while missing high-intent buyers who need immediate answers.",
          },
          {
            segment: "Professional Services & Clinics",
            title: "Appointment booking & client triage",
            description:
              "You need an automated receptionist on WhatsApp that qualifies client requests, collects essential details, and alerts staff only when human attention is required.",
          },
          {
            segment: "Finance & Operations",
            title: "Daily reporting & payment matching",
            description:
              "You need automated bots that match incoming Mobile Money payments to orders and generate daily reconciliation summaries without manual spreadsheet entry.",
          },
        ],
      }}
      problems={{
        eyebrow: "Problems We Solve",
        heading: "Turning chaotic chat threads into structured business outcomes.",
        items: [
          {
            tag: "01 // Lost After-Hours Leads",
            title: "Slow replies during evenings and weekends",
            before:
              "Customers message your WhatsApp line at 8:00 PM asking for prices; by the time you reply the next morning, they have bought from a competitor.",
            after:
              "Arch AI (Beta) responds instantly with accurate product details, pricing, and ordering options 24 hours a day.",
          },
          {
            tag: "02 // Payment Receipt Guesswork",
            title: "Fake or unverified Mobile Money screenshots",
            before:
              "Customers send fake or delayed payment screenshots, and staff ship goods before confirming real money in the account.",
            after:
              "Automated webhook links verify transaction IDs directly with MTN MoMo or Airtel Money before confirming orders.",
          },
          {
            tag: "03 // Manual End-of-Day Bookkeeping",
            title: "Scattered sales records across multiple phones",
            before:
              "Store managers spend an hour every evening tallying WhatsApp orders and paper receipts to compile a daily sales report.",
            after:
              "Automated summaries generate and deliver daily sales, stock changes, and pending collections directly to your phone at 7:00 PM.",
          },
        ],
      }}
      deliverables={{
        eyebrow: "What You Get",
        heading: "Practical automation built for your business channels.",
        intro:
          "Every automation is connected to your actual systems with human handoff safety controls so your team remains in full charge.",
        items: [
          {
            title: "Arch AI (Beta) WhatsApp Assistant",
            description:
              "A custom-configured WhatsApp assistant that answers customer questions, checks product inventory, and captures qualified leads.",
          },
          {
            title: "Automated Payment & Receipt Verification",
            description:
              "Direct integration with MTN MoMo and Airtel Money APIs to instantly confirm customer payments and generate receipts.",
          },
          {
            title: "Daily Operational & Sales Summaries",
            description:
              "Scheduled automated reports sent to management via WhatsApp or email summarizing daily revenue, orders, and stock levels.",
          },
          {
            title: "Human Takeover & Control Dashboard",
            description:
              "A clean interface enabling human agents to seamlessly take over any WhatsApp conversation at any time.",
          },
          {
            title: "Clean Source Code & Workflow Scripts",
            description:
              "All automation scripts, API link code, and system configurations handed over to your business after full payment.",
          },
          {
            title: "Design Files & Flowcharts",
            description:
              "Documented conversation logic trees, API sequence diagrams, and architecture specs handed over after full payment.",
          },
        ],
      }}
      ownershipSlot={<OwnershipSection variant="full" />}
      process={{
        eyebrow: "How We Work",
        heading: "Four safe stages to launch intelligent business automation.",
        intro:
          "We test every response and payment flow under strict sandbox controls before connecting to your live customer channels.",
        steps: [
          {
            step: "01.",
            phase: "Step One",
            title: "Conversation & Workflow Mapping",
            description:
              "We document your most frequent customer inquiries, payment workflows, and business rules to prepare a written quotation.",
          },
          {
            step: "02.",
            phase: "Step Two",
            title: "Prompt Engineering & Knowledge Base",
            description:
              "We configure Arch AI (Beta) with your real pricing, catalogues, and policies, establishing clear guardrails against hallucinations.",
          },
          {
            step: "03.",
            phase: "Step Three",
            title: "Integration & Sandbox Testing",
            description:
              "We link WhatsApp Business APIs and Mobile Money webhooks in a secure test environment to verify accuracy and human-handoff triggers.",
          },
          {
            step: "04.",
            phase: "Step Four",
            title: "Live Deployment & Asset Handover",
            description:
              "We launch the automation with real-time monitoring, train your team on human overrides, and hand over all code after full payment.",
          },
        ],
      }}
      proof={{
        eyebrow: "Verified Foundation",
        heading: "Built on disciplined software engineering standards.",
        data: {
          badge: "Beta Practice • Uganda",
          title: "3 Years of Engineering Experience Powering Arch AI (Beta)",
          summary:
            "Arch AI is currently in active Beta development. It is engineered with strict human-in-the-loop safeguards, structured API boundaries, and 3 years of software engineering experience. We never deploy autonomous black boxes that make unchecked promises to your clients.",
          metrics: [
            {
              value: "Beta",
              label: "Arch AI active development status",
            },
            {
              value: "3 Years",
              label: "Software engineering foundation",
            },
            {
              value: "100%",
              label: "Human takeover capability on all chats",
            },
            {
              value: "Custom",
              label: "Quotation based on verified scope",
            },
          ],
          note: "Arch AI is explicitly in Beta. All automation flows include human agent fallback and are quoted custom per client.",
        },
      }}
      pricingSignal={{
        eyebrow: "Pricing Signal",
        heading: "Custom quotation based on conversation volume and API integrations.",
        summary:
          "Because a basic FAQ autoresponder and a complex multi-channel system with live Mobile Money webhook reconciliations require different infrastructure, each project receives an itemized written quote.",
        factors: [
          "WhatsApp Business API volume and provider setup requirements",
          "Number of automated conversation flows and knowledge base size",
          "Mobile Money (MTN MoMo, Airtel Money) payment gateway links",
          "Internal software and database synchronization complexity",
        ],
        ctaLabel: "Request an automation quote",
        whatsappMessage:
          "Hello Arch Computing, I would like to request a custom quote for Automation & Arch AI (Beta).",
      }}
      faq={{
        eyebrow: "Common Questions",
        heading: "Practical answers before you request a quote.",
        items: [
          {
            question: "What does Arch AI Beta status mean?",
            answer:
              "Arch AI is actively expanding its automation capabilities. Every deployment is carefully supervised, grounded in your approved business data, and backed by immediate human fallback controls.",
          },
          {
            question: "Can our human team take over the WhatsApp conversation?",
            answer:
              "Yes. Human-in-the-loop oversight is built into every setup. Whenever a customer asks for human help or a situation exceeds predefined rules, staff are notified immediately to step in.",
          },
          {
            question: "Does this require the official WhatsApp Business API?",
            answer:
              "Yes. We configure automations via official WhatsApp Cloud API providers to ensure compliance with Meta policies and prevent phone number suspensions.",
          },
          {
            question: "How does payment verification work with MTN MoMo and Airtel Money?",
            answer:
              "We configure automated webhooks that receive instant transaction notifications from payment providers, validating transaction IDs and matching amounts before confirming orders.",
          },
          {
            question: "Who owns the automation scripts and prompt configurations?",
            answer:
              "Your business owns all custom assets. All scripts, webhook endpoints, and documentation are handed over directly after full payment is settled.",
          },
          {
            question: "How do we get started?",
            answer:
              "Message us on WhatsApp with an overview of your current inquiry volume and what manual processes you want to automate. We will prepare a clear, custom-scoped proposal.",
          },
        ],
      }}
      closingCta={{
        eyebrow: "Next Step",
        heading: "Ready to automate your customer communication?",
        body: "Tell us how many customer inquiries your business handles on WhatsApp and what manual tasks slow you down. We will send a clear written proposal.",
        ctaLabel: "Chat on WhatsApp",
        whatsappMessage:
          "Hello Arch Computing, I read your Automation & Arch AI page and would like to scope a project.",
      }}
    />
  );
}
