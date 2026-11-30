import { ServicePageTemplate, ServicePageConfig } from "../../components/shared/ServicePageTemplate";

const SOFTWARE_CONFIG: ServicePageConfig = {
  eyebrow: "SOFTWARE & DATA SYSTEMS",
  title: "Custom operational software built around how your team actually works.",
  subtitle:
    "Replace fragile spreadsheets, WhatsApp workarounds, and manual registers with reliable internal dashboards, POS and inventory tools, school management modules, and Mobile Money workflows.",
  primaryCtaLabel: "Scope your software",
  deliveryWindow: "2–4 weeks",
  heroVisual: (
    <div className="rounded-3xl bg-[#F8F9FC] border border-[rgba(18,19,23,0.08)] p-3 md:p-4">
      <div className="rounded-2xl overflow-hidden border border-[rgba(18,19,23,0.08)] bg-[#121317]">
        <img
          src="/images/showcase/control-room.jpg"
          alt="Smart Report Engine & Academic Control Room production dashboard"
          className="w-full h-auto object-cover"
        />
      </div>
      <div className="pt-3.5 px-2 flex flex-wrap items-center justify-between gap-2 text-xs text-[#45474D]">
        <span className="font-medium text-[#121317]">
          Smart Report Engine &amp; Academic Control Room
        </span>
        <span className="font-['JetBrains_Mono'] text-[11px] text-[#CD5E33]">
          1 SYSTEM IN PRODUCTION · 207 LEARNERS
        </span>
      </div>
    </div>
  ),
  quickAnswer:
    "Backed by 3 years of engineering experience, Arch Computing builds custom operational software in 2–4 weeks — giving Ugandan SMEs, schools, and growing organizations role-based dashboards, inventory and fee tracking, and Mobile Money (MTN MoMo & Airtel Money) integrations. You pay by milestone via Mobile Money or Card and receive 100% of your Source Code and Design Files upon full payment.",
  whoItIsFor: [
    "Ugandan schools and training institutions replacing paper registers and manual mark sheets.",
    "Retail, wholesale, and distribution businesses needing custom POS, stock, and branch reporting.",
    "Clinics, pharmacies, and service teams coordinating bookings, billing, and staff permissions.",
    "Finance and operations managers reconciling MTN MoMo, Airtel Money, and cash transactions.",
    "Growing organizations whose workflows do not fit rigid off-the-shelf SaaS subscriptions.",
  ],
  problemsSolved: [
    {
      before: "Critical records scattered across WhatsApp chats, notebooks, and conflicting Excel files on different staff laptops.",
      after: "One role-based web system with live validation, clear user permissions, and instant search across every record.",
    },
    {
      before: "Hours spent manually matching MTN MoMo and Airtel Money confirmations against fee balances or customer orders.",
      after: "Structured payment logging and reconciliation views that tie every receipt directly to the right account.",
    },
    {
      before: "Slow, heavy enterprise tools that stall on modest office laptops or intermittent mobile connections.",
      after: "Lightweight interfaces engineered for fast daily execution across mobile phones, tablets, and desktops.",
    },
    {
      before: "Getting locked into opaque monthly software licenses where you never own your system or data workflows.",
      after: "Full Source Code and Design Files handed over after full payment — zero vendor lock-in.",
    },
  ],
  deliverables: [
    {
      title: "Workflow & Role Architecture",
      desc: "Clear mapping of admin, staff, finance, and operator permissions before a single screen is built.",
    },
    {
      title: "Custom Operational Dashboards",
      desc: "Clean web interfaces for daily data entry, approvals, cohort or order tracking, and printable exports.",
    },
    {
      title: "POS, Inventory & Billing Modules",
      desc: "Stock movement logs, invoicing, term fee balances, and automated totals tuned to your pricing rules.",
    },
    {
      title: "Mobile Money & Card Integrations",
      desc: "MTN MoMo, Airtel Money, and Card payment collection or verification built straight into your workflow.",
    },
    {
      title: "Audit Trails & Security Controls",
      desc: "Authentication, row-level access controls, and change history so sensitive records stay accountable.",
    },
    {
      title: "Staff Training & Code Handover",
      desc: "Hands-on walkthroughs for your team plus complete Source Code and Design Files transferred on completion.",
    },
  ],
  proofHighlight: {
    eyebrow: "PRODUCTION SYSTEM PROOF",
    title: "Smart Report Engine & Academic Control Room",
    desc: "Built and deployed into live production for a Ugandan school — unifying learner enrollment, teacher marks entry, cohort administration, and automated report card generation into one calm control room.",
    metrics: [
      { value: "207", label: "Enrolled learners managed" },
      { value: "19", label: "Active staff & 19 active cohorts" },
      { value: "20+", label: "Teachers using the system" },
      { value: "1,600+", label: "Records logged in live marks pipeline" },
    ],
    image: "/images/showcase/control-room.jpg",
    note: "1 system in production · Verified live workflow used daily by teachers and school administrators.",
  },
  pricingNote: {
    headline: "Scoped by workflow depth, paid by milestone.",
    detail:
      "Every software build starts with a clear written scope and milestone schedule. Standard operational systems ship in 2–4 weeks, with milestone payments accepted via Mobile Money (MTN MoMo & Airtel Money) and Card.",
    factors: [
      "Number of user roles and operational modules",
      "Legacy spreadsheet cleanup and data migration",
      "Mobile Money, Card, or third-party API integrations",
      "Full Source Code & Design Files included on final payment",
    ],
  },
  faqs: [
    {
      q: "How long does a custom software build usually take?",
      a: "Standard operational software builds ship in 2–4 weeks, broken into weekly review milestones so your team tests working screens early rather than waiting until launch day.",
    },
    {
      q: "Can you integrate MTN MoMo, Airtel Money, and Card payments?",
      a: "Yes. We build payment collection and transaction reconciliation flows supporting MTN MoMo, Airtel Money, and Card gateways where your workflow requires online or mobile payments.",
    },
    {
      q: "Will our staff actually be able to use it without technical skills?",
      a: "Yes. We design interfaces around the exact tasks your staff already perform — whether a teacher entering marks or a cashier logging stock — and include live team walkthroughs at handover.",
    },
    {
      q: "Who owns the Source Code and Design Files once the project is finished?",
      a: "You do. Upon completion of full payment, 100% of the Source Code and Design Files are handed over to your organization with zero proprietary lock-in.",
    },
    {
      q: "How do milestone payments work?",
      a: "We agree on clear milestones in writing upfront. You review working software at each stage before releasing the next payment via Mobile Money (MTN MoMo or Airtel Money) or Card.",
    },
    {
      q: "Can we start with one urgent module and expand later?",
      a: "Yes. Many teams start with their highest-friction bottleneck — such as marks processing, inventory tracking, or fee reconciliation — and add modules in subsequent sprints.",
    },
  ],
};

export function SoftwareDevelopment() {
  return <ServicePageTemplate config={SOFTWARE_CONFIG} />;
}
