import { useLocation } from "react-router";
import { BRAND } from "../brand";
import { sanitizeText } from "./enquiry";

export interface PageContactContext {
  topic: string;
  subject: string;
  whatsappText: string;
  emailBody: string;
}

const ROUTE_CONTEXTS: Array<{ match: (path: string) => boolean; ctx: PageContactContext }> = [
  {
    match: (p) => p.startsWith("/products/arch-agent"),
    ctx: {
      topic: "Arch Agent — 24/7 Digital Support Employee",
      subject: "Arch Agent Onboarding & Plan Inquiry",
      whatsappText:
        "Hello Arch Computing! I'd like to discuss Arch Agent ($15 Starter / $49 Pro / $115+ Enterprise) and onboarding for our customer support channels.",
      emailBody:
        "Hello Arch Computing team,\n\nI'm interested in deploying Arch Agent for our organization.\n\nOrganization / Industry:\nPreferred Plan (Starter $15 / Pro $49 / Enterprise $115+):\nChannels Needed (Web, WhatsApp, Email, SMS, IG, Slack):\n",
    },
  },
  {
    match: (p) => p.startsWith("/products/smart-report-engine"),
    ctx: {
      topic: "Smart Report Engine",
      subject: "School Demo Inquiry — Smart Report Engine",
      whatsappText:
        "Hello Arch Computing! I'd like to book a Smart Report Engine demo and onboarding timeline for our school.",
      emailBody:
        "Hello Arch Computing team,\n\nWe are interested in adopting the Smart Report Engine for our school.\n\nSchool Name:\nApproximate Learners & Staff:\nTarget Term / Timeline:\n",
    },
  },
  {
    match: (p) => p.startsWith("/services/design/ads-motion-content"),
    ctx: {
      topic: "Digital Ads, Motion & Content Studio",
      subject: "Project Inquiry — Digital Ads, Motion & Content Studio",
      whatsappText:
        "Hello Arch Computing! I'm interested in your Digital Ads, Motion & Content Studio services (launch reels, ad creatives & managed content). Could we discuss scope and availability?",
      emailBody:
        "Hello Arch Computing team,\n\nI was exploring your Digital Ads, Motion & Content Studio capability and would like to discuss campaign creatives / motion reels for my business.\n\nOrganization / Brand:\nGoal & Campaign Channels:\nTarget Timeline:\n",
    },
  },
  {
    match: (p) => p.startsWith("/services/design"),
    ctx: {
      topic: "Brand & Product Design",
      subject: "Project Inquiry — Brand & Product Design",
      whatsappText:
        "Hello Arch Computing! I'm interested in Brand & Product Design (UI/UX prototypes or design systems). Can we discuss a focused sprint?",
      emailBody:
        "Hello Arch Computing team,\n\nI'm reaching out regarding Brand & Product Design.\n\nProduct / Brand Name:\nWhat we need (UI/UX, Design System, Brand Identity):\nTimeline:\n",
    },
  },
  {
    match: (p) => p.startsWith("/services/aura-ai"),
    ctx: {
      topic: "Arch Agent Custom AI Engineering",
      subject: "Pilot Inquiry — Arch Agent Custom AI Workflows",
      whatsappText:
        "Hello Arch Computing! I'd like to explore a custom Arch Agent AI workflow sprint (WhatsApp intake, receipt reconciliation, or read-only SQL RAG assistant).",
      emailBody:
        "Hello Arch Computing team,\n\nI'm exploring custom Arch Agent AI engineering for our workflows.\n\nOrganization:\nWorkflow to automate (WhatsApp routing / MoMo reconciliation / Read-only DB queries):\n",
    },
  },
  {
    match: (p) => p.startsWith("/services/software-development"),
    ctx: {
      topic: "Custom Software Development",
      subject: "Project Inquiry — Custom Software & Operational Systems",
      whatsappText:
        "Hello Arch Computing! I'd like to discuss building a custom operational software system (dashboards, portals, POS, or API integration).",
      emailBody:
        "Hello Arch Computing team,\n\nI'd like to scope a Custom Software Development build with Arch Computing.\n\nOrganization:\nCore workflows & users:\nPreferred timeline:\n",
    },
  },
  {
    match: (p) => p.startsWith("/services/database"),
    ctx: {
      topic: "Database & Cloud Architecture",
      subject: "Project Inquiry — PostgreSQL, Data Migration & Cloud",
      whatsappText:
        "Hello Arch Computing! I'd like to discuss database architecture, spreadsheet migration to PostgreSQL/Supabase, or cloud security.",
      emailBody:
        "Hello Arch Computing team,\n\nI'm contacting you regarding Database Architecture / Legacy Data Migration.\n\nCurrent data setup:\nRequirements:\n",
    },
  },
  {
    match: (p) => p.startsWith("/services/web"),
    ctx: {
      topic: "Web & E-Commerce Platforms",
      subject: "Project Inquiry — High-Speed Website or MoMo Storefront",
      whatsappText:
        "Hello Arch Computing! I'm looking to launch a high-speed website, client portal, or e-commerce store with MTN MoMo & Airtel Money checkout.",
      emailBody:
        "Hello Arch Computing team,\n\nI'd like to discuss a Web & E-Commerce project.\n\nBusiness / Store Name:\nMobile Money / Card requirements:\nTimeline:\n",
    },
  },
  {
    match: (p) => p.startsWith("/demos/commerce-pos-momo"),
    ctx: {
      topic: "Retail POS & Mobile Money Sandbox",
      subject: "Inquiry from Retail POS & MoMo Sandbox",
      whatsappText:
        "Hello Arch Computing! I just tested your Retail POS & MoMo sandbox and would like a similar system with MTN MoMo & Airtel Money reconciliation for our business.",
      emailBody:
        "Hello Arch Computing team,\n\nI tried the interactive Retail POS & MoMo sandbox and want to explore a tailored build for our retail branches.\n\nNumber of branches / stock items:\n",
    },
  },
  {
    match: (p) => p.startsWith("/demos/academic-control-room"),
    ctx: {
      topic: "Academic Control Room Sandbox",
      subject: "Inquiry from Academic Control Room Sandbox",
      whatsappText:
        "Hello Arch Computing! I just tested the Academic Control Room sandbox and want to explore a school management & report engine for our institution.",
      emailBody:
        "Hello Arch Computing team,\n\nI explored your Academic Control Room demo and would like a walkthrough for our school.\n\nSchool Name & Learner Count:\n",
    },
  },
  {
    match: (p) => p.startsWith("/demos/aura-ai-control-tower"),
    ctx: {
      topic: "Arch Agent Control Tower Sandbox",
      subject: "Inquiry from Arch Agent Control Tower Demo",
      whatsappText:
        "Hello Arch Computing! I just tested the Arch Agent Control Tower sandbox and want to discuss human-gated AI workflows.",
      emailBody:
        "Hello Arch Computing team,\n\nI explored the Arch Agent Control Tower demo and want to scope a governed AI pilot.\n\nWorkflow goals:\n",
    },
  },
  {
    match: (p) => p.startsWith("/demos/clinic-patient-ops"),
    ctx: {
      topic: "Clinic Patient Ops Sandbox",
      subject: "Inquiry from Clinic Patient Ops Sandbox",
      whatsappText:
        "Hello Arch Computing! I just tested your Clinic Patient Ops demo and want to discuss a clinic intake & queue platform.",
      emailBody:
        "Hello Arch Computing team,\n\nI explored your Clinic Patient Ops sandbox and want to discuss a clinical operations build.\n\nClinic Name & Daily Volume:\n",
    },
  },
  {
    match: (p) => p.startsWith("/demos/kasra-luxury-atelier"),
    ctx: {
      topic: "Kasra Luxury Couture E-Commerce Prototype",
      subject: "Inquiry from Kasra Luxury Couture Storefront Demo",
      whatsappText:
        "Hello Arch Computing! I just explored the Kasra Luxury Atelier e-commerce prototype and would like to build a branded storefront & bespoke backend for our boutique.",
      emailBody:
        "Hello Arch Computing team,\n\nI explored your Kasra Luxury Couture storefront & tailoring backend prototype and would like to scope a bespoke e-commerce build.\n\nBrand Name & Product Lines:\nCurrencies & MoMo Requirements:\n",
    },
  },
  {
    match: (p) => p.startsWith("/demos/eddy-motors"),
    ctx: {
      topic: "Eddy Motors Auto Care & AI OBD2 Prototype",
      subject: "Inquiry from Eddy Motors Auto Care & AI Dispatch Demo",
      whatsappText:
        "Hello Arch Computing! I just tested the Eddy Motors Wantoni & Mobile Rescue prototype with AI OBD2 triage and would like a field dispatch or garage platform.",
      emailBody:
        "Hello Arch Computing team,\n\nI explored your Eddy Motors Driver / Mechanic / HQ prototype and would like to scope a similar garage or field-service system.\n\nWorkshop / Fleet Size:\nRegions Covered:\n",
    },
  },
  {
    match: (p) => p.startsWith("/demos/restaurant-food-ops"),
    ctx: {
      topic: "Savannah Table Food & KDS Ops Prototype",
      subject: "Inquiry from Savannah Table Ordering & KDS Demo",
      whatsappText:
        "Hello Arch Computing! I just tried your Savannah Table ordering, Kitchen Display (KDS), and rider dispatch prototype.",
      emailBody:
        "Hello Arch Computing team,\n\nI explored your Savannah Table Restaurant & Quick-Commerce demo and would like to build a custom ordering + kitchen system.\n\nLocations / Daily Ticket Volume:\n",
    },
  },
  {
    match: (p) => p.startsWith("/demos"),
    ctx: {
      topic: "Interactive Product Sandboxes",
      subject: "Walkthrough Request — Arch Computing Interactive Demos",
      whatsappText:
        "Hello Arch Computing! I'm exploring your interactive demos hub and would love a quick founder walkthrough for our team.",
      emailBody:
        "Hello Arch Computing team,\n\nI reviewed your live interactive demos and want to schedule a walkthrough for our organization.\n",
    },
  },
  {
    match: (p) => p.startsWith("/solutions/"),
    ctx: {
      topic: "Sector Software Solutions",
      subject: "Sector Solution Inquiry — Arch Computing",
      whatsappText:
        "Hello Arch Computing! I'm looking at your sector software solutions and would like to tailor a system to our organization.",
      emailBody:
        "Hello Arch Computing team,\n\nI'm exploring your sector-specific architecture modules and would like to discuss our operational setup.\n",
    },
  },
  {
    match: (p) => p.startsWith("/support"),
    ctx: {
      topic: "Engineering Support Desk",
      subject: "Support / Post-Launch Assistance Request",
      whatsappText:
        "Hello Arch Computing Support! I'm reaching out from the Client Support page for engineering assistance or handover help.",
      emailBody:
        "Hello Arch Computing Support,\n\nProject / Organization:\nPriority (Routine / Urgent):\nDetails:\n",
    },
  },
  {
    match: (p) => p.startsWith("/contact"),
    ctx: {
      topic: "Direct Project Scoping",
      subject: "New Project Consultation — Arch Computing",
      whatsappText:
        "Hello Arch Computing! I'm on your Contact page ready to scope a project and review milestones.",
      emailBody:
        "Hello Arch Computing team,\n\nI'd like to start a conversation regarding a new build.\n\nService Needed:\nTimeline:\nSummary:\n",
    },
  },
  {
    match: (p) => p.startsWith("/resources") || p.startsWith("/use-cases") || p.startsWith("/about"),
    ctx: {
      topic: "Architecture & Proof Consultation",
      subject: "Project Discussion — Arch Computing",
      whatsappText:
        "Hello Arch Computing! I've been reading through your engineering work and case studies — I'd love to discuss how we can work together.",
      emailBody:
        "Hello Arch Computing team,\n\nAfter reviewing your engineering work, I'd like to discuss a potential project with your team.\n",
    },
  },
];

const DEFAULT_CONTEXT: PageContactContext = {
  topic: "Arch Computing Engineering",
  subject: "Project Inquiry — Arch Computing",
  whatsappText:
    "Hello Arch Computing! I'd like to discuss building a software platform, website, MoMo store, or digital campaign with your engineering team.",
  emailBody:
    "Hello Arch Computing team,\n\nI'm reaching out via the Arch Computing website to discuss a project.\n\nOrganization:\nWhat we're looking to build:\nPreferred Timeline:\n",
};

export function getPageContactContext(pathnameOrTopic?: string): PageContactContext {
  const input = (pathnameOrTopic || "/").trim();
  if (input.startsWith("/")) {
    const found = ROUTE_CONTEXTS.find((entry) => entry.match(input));
    return found ? found.ctx : DEFAULT_CONTEXT;
  }
  return {
    topic: input,
    subject: `Project Inquiry — ${input} | Arch Computing`,
    whatsappText: `Hello Arch Computing! I'd like to discuss a project around ${input}.`,
    emailBody: `Hello Arch Computing team,\n\nI'm interested in discussing ${input}.\n\nOrganization:\nGoals & Timeline:\n`,
  };
}

export function getPhoneHref(): string {
  return BRAND.phoneHref;
}

export function getWhatsAppHref(pathnameOrTopic?: string, customText?: string): string {
  const ctx = getPageContactContext(pathnameOrTopic);
  const message = sanitizeText(customText || ctx.whatsappText, 1500);
  return `${BRAND.whatsappUrl}?text=${encodeURIComponent(message)}`;
}

export function getMailtoHref(
  pathnameOrTopic?: string,
  customSubject?: string,
  customBody?: string
): string {
  const ctx = getPageContactContext(pathnameOrTopic);
  const subject = encodeURIComponent(sanitizeText(customSubject || ctx.subject, 200));
  const body = encodeURIComponent(sanitizeText(customBody || ctx.emailBody, 1500));
  return `mailto:${BRAND.contactEmail}?subject=${subject}&body=${body}`;
}

export function useContextualContactLinks(overrideTopic?: string) {
  const { pathname } = useLocation();
  const target = overrideTopic || pathname;
  const ctx = getPageContactContext(target);

  return {
    contextTopic: ctx.topic,
    whatsappHref: getWhatsAppHref(target),
    mailtoHref: getMailtoHref(target),
    phoneHref: BRAND.phoneHref,
    phoneDisplay: BRAND.phoneDisplay,
    email: BRAND.contactEmail,
  };
}
