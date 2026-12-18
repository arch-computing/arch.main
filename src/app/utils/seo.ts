export const SITE_URL = "https://arch-computing.pages.dev";

export type PageType =
  | "home"
  | "services"
  | "solutions"
  | "demos"
  | "resources"
  | "company"
  | "legal";

export interface RouteSeo {
  title: string;
  description: string;
  canonicalUrl: string;
  ogImageUrl: string;
  pageType: PageType;
}

const OG_IMAGES: Record<PageType, string> = {
  home: `${SITE_URL}/og/home.jpg`,
  services: `${SITE_URL}/og/services.jpg`,
  solutions: `${SITE_URL}/og/solutions.jpg`,
  demos: `${SITE_URL}/og/demos.jpg`,
  resources: `${SITE_URL}/og/resources.jpg`,
  company: `${SITE_URL}/og/company.jpg`,
  legal: `${SITE_URL}/og/legal.jpg`,
};

const EXACT_SEO: Record<string, { title: string; description: string; pageType: PageType }> = {
  "/": {
    title: "Arch Computing — Custom Software, Web Systems, Databases & Arch Agent AI",
    description:
      "Ugandan software engineering studio building custom software systems, web & e-commerce platforms, database architecture, product design, and Arch Agent AI employees.",
    pageType: "home",
  },
  "/services": {
    title: "Engineering Services | Arch Computing",
    description:
      "Software & data systems, web & e-commerce, database architecture, product UI/UX design, and practical AI automation shipped in 2–4 weeks.",
    pageType: "services",
  },
  "/services/software-development": {
    title: "Custom Software & Data Systems | Arch Computing",
    description:
      "Bespoke dashboards, portals, POS/inventory systems, and Mobile Money integrations with 100% source code handover.",
    pageType: "services",
  },
  "/services/web": {
    title: "Web & E-Commerce Engineering | Arch Computing",
    description:
      "Fast, mobile-first websites, institutional portals, and MTN MoMo / Airtel Money e-commerce platforms.",
    pageType: "services",
  },
  "/services/database": {
    title: "Database Architecture & PostgreSQL | Arch Computing",
    description:
      "Normalized PostgreSQL schemas, migration engineering, Row-Level Security, and performance tuning.",
    pageType: "services",
  },
  "/services/design": {
    title: "Brand & Product UI/UX Design | Arch Computing",
    description:
      "Figma design systems, interactive prototypes, and brand identities handed over cleanly to your team.",
    pageType: "services",
  },
  "/products/arch-agent": {
    title: "Arch Agent — 24/7 Digital Customer Support Employee | Arch Computing",
    description:
      "Multi-tenant AI customer support platform with PostgreSQL 17 schema-per-tenant isolation, 4-check Human-Grade Precision Gate, 6 omnichannels, 8 industries & 5 SDKs starting at $15/mo.",
    pageType: "services",
  },
  "/services/aura-ai": {
    title: "Arch Agent & Custom AI Engineering | Arch Computing",
    description:
      "Deploy Arch Agent SaaS digital employees ($15/$49/$115+/mo) or ship custom AI agents, WhatsApp routing, and read-only SQL reporting sprints in 1–2 weeks.",
    pageType: "services",
  },
  "/solutions": {
    title: "Sector Solutions | Arch Computing",
    description:
      "Tailored software platforms for Ugandan schools, clinics, retail stores, logistics fleets, and service organizations.",
    pageType: "solutions",
  },
  "/demos": {
    title: "Interactive Product Demos | Arch Computing",
    description:
      "Try 7 working prototypes including Smart Report Engine v2, Arch Agent Control Tower, Commerce POS & MoMo, Clinic Ops, Kasra, Eddy Motors, and Savannah Table.",
    pageType: "demos",
  },
  "/products/smart-report-engine": {
    title: "Smart Report Engine v2 | Arch Computing",
    description:
      "Automated school marks pipeline, cohort analytics, offline sync, and bilingual UNEB / Arabic RTL report production built for Ugandan schools.",
    pageType: "services",
  },
  "/demos/academic-control-room": {
    title: "Academic Control Room Sandbox | Arch Computing",
    description:
      "Interactive Smart Report Engine v2 sandbox — test marks entry, offline queuing, and bilingual UNEB report cards on synthetic sample data.",
    pageType: "demos",
  },
  "/resources/case-studies": {
    title: "Case Studies & Client Work | Arch Computing",
    description:
      "Real systems engineered for organizations across Uganda—from school reporting to clinic and retail operations.",
    pageType: "resources",
  },
  "/resources/insights": {
    title: "Engineering Insights | Arch Computing",
    description:
      "Technical notes on software architecture, PostgreSQL design, mobile performance, and practical AI from Kampala & Mukono.",
    pageType: "resources",
  },
  "/resources/guides": {
    title: "Implementation Guides | Arch Computing",
    description:
      "Practical scoping, milestone delivery, Mobile Money integration, and source code handover guides.",
    pageType: "resources",
  },
  "/resources/faqs": {
    title: "Frequently Asked Questions | Arch Computing",
    description:
      "Clear answers on timelines, Mobile Money and Card milestones, source code ownership, and post-launch support.",
    pageType: "resources",
  },
  "/about": {
    title: "About Arch Computing | Mukono & Kampala, Uganda",
    description:
      "Meet the founder-led Ugandan engineering studio delivering custom software, web platforms, databases, and practical AI.",
    pageType: "company",
  },
  "/capabilities": {
    title: "Engineering Capabilities | Arch Computing",
    description:
      "Explore our full stack across TypeScript, React, PostgreSQL, Figma, Mobile Money APIs, and Arch Agent AI.",
    pageType: "services",
  },
  "/contact": {
    title: "Contact & Project Scoping | Arch Computing",
    description:
      "Start a conversation directly with Arch Computing via WhatsApp, email, or phone—no intermediaries.",
    pageType: "company",
  },
  "/support": {
    title: "Client Support & Continuity | Arch Computing",
    description:
      "Direct engineering support, issue triage, and post-launch system continuity via WhatsApp, email, or phone.",
    pageType: "company",
  },
  "/site-map": {
    title: "Site Map | Arch Computing",
    description:
      "Complete directory of Arch Computing services, sector solutions, interactive demos, resources, and legal notices.",
    pageType: "company",
  },
  "/legal/privacy": {
    title: "Privacy Policy | Arch Computing",
    description:
      "Privacy notice explaining browsing, direct enquiries, hosting logs, and the optional Arch Agent AI assistant.",
    pageType: "legal",
  },
  "/legal/terms": {
    title: "Terms of Service | Arch Computing",
    description:
      "Website terms, Arch Agent SaaS plans, milestone delivery commitments, and written project agreement notice.",
    pageType: "legal",
  },
  "/legal/cookies": {
    title: "Cookie & Storage Policy | Arch Computing",
    description:
      "Arch Computing does not use cookies for tracking or advertising; optional sessionStorage applies only when messaging Ask Arch.",
    pageType: "legal",
  },
};

function inferPageType(pathname: string): PageType {
  if (pathname === "/") return "home";
  if (pathname.startsWith("/services") || pathname === "/capabilities") return "services";
  if (pathname.startsWith("/solutions")) return "solutions";
  if (pathname.startsWith("/demos") || pathname.startsWith("/products")) return "demos";
  if (pathname.startsWith("/resources")) return "resources";
  if (pathname.startsWith("/legal")) return "legal";
  return "company";
}

function titleCaseSegment(seg: string): string {
  return seg
    .split("-")
    .map((w) => {
      const lower = w.toLowerCase();
      if (lower === "ai") return "AI";
      if (lower === "ui" || lower === "ux") return w.toUpperCase();
      if (lower === "api") return "API";
      if (lower === "momo") return "MoMo";
      if (lower === "pos") return "POS";
      if (lower === "sql") return "SQL";
      if (lower === "uganda") return "Uganda";
      return w.charAt(0).toUpperCase() + w.slice(1);
    })
    .join(" ");
}

export function getRouteSeo(rawPathname: string): RouteSeo {
  const pathname = rawPathname === "/" ? "/" : rawPathname.replace(/\/+$/, "");
  const canonicalUrl = `${SITE_URL}${pathname === "/" ? "/" : pathname}`;

  const exact = EXACT_SEO[pathname];
  if (exact) {
    return {
      title: exact.title,
      description: exact.description,
      canonicalUrl,
      ogImageUrl: OG_IMAGES[exact.pageType],
      pageType: exact.pageType,
    };
  }

  const pageType = inferPageType(pathname);
  const parts = pathname.split("/").filter(Boolean);
  const last = parts[parts.length - 1] || "Arch Computing";
  const parent = parts.length > 1 ? titleCaseSegment(parts[parts.length - 2]) : "";
  const heading = titleCaseSegment(last);
  const title = parent ? `${heading} — ${parent} | Arch Computing` : `${heading} | Arch Computing`;
  const description = `${heading} by Arch Computing — custom software, web platforms, databases, design, and practical AI built in Uganda.`;

  return {
    title,
    description,
    canonicalUrl,
    ogImageUrl: OG_IMAGES[pageType],
    pageType,
  };
}
