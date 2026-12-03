import { useEffect } from "react";
import { useLocation } from "react-router";

interface MetaEntry {
  title: string;
  description: string;
}

const EXACT_META: Record<string, MetaEntry> = {
  "/": {
    title: "Arch Computing — Custom Software, Web Systems, AI & Design Studio in Uganda",
    description:
      "Founder-led engineering studio in Mukono & Kampala, Uganda. Custom operational software, MTN MoMo commerce, PostgreSQL databases, Aura AI (Beta), brand design, and ads motion.",
  },
  "/products/smart-report-engine": {
    title: "Smart Report Engine — Arch Computing",
    description:
      "Offline-first academic control room and dual-curriculum UNEB D1–F9 + Arabic Theology RTL report engine built in Uganda.",
  },
  "/legal/privacy": {
    title: "Privacy Policy — Arch Computing",
    description:
      "Arch Computing privacy policy aligned with the Uganda Data Protection and Privacy Act, 2019.",
  },
  "/legal/terms": {
    title: "Terms of Service — Arch Computing",
    description:
      "Commercial milestone terms, 100% source code handover, and Aura AI (Beta) governance terms for Arch Computing clients.",
  },
  "/legal/cookies": {
    title: "Cookie & Local Storage Policy — Arch Computing",
    description:
      "Transparent disclosure of essential local storage preferences with zero third-party ad trackers.",
  },
  "/capabilities": {
    title: "Capabilities & Unbundled Services — Arch Computing",
    description:
      "Software engineering, web & MoMo storefronts, PostgreSQL architecture, Aura AI (Beta), brand design, and ads motion.",
  },
  "/about": {
    title: "About Arch Computing — Engineering Practice in Uganda",
    description:
      "3 years of founder-led software engineering in Mukono & Kampala with 100% source code and design ownership.",
  },
  "/contact": {
    title: "Start a Project — Arch Computing",
    description:
      "Scope your software, web, data, or campaign build with transparent MTN MoMo, Airtel Money, or Card milestones.",
  },
  "/demos": {
    title: "Interactive Product Sandboxes — Arch Computing",
    description:
      "Test Arch Computing's Smart Report Engine, Retail POS & MoMo ledger, Aura AI Control Tower, and Clinic Ops live.",
  },
  "/demos/academic-control-room": {
    title: "Academic Control Room Sandbox — Smart Report Engine | Arch Computing",
    description:
      "Interactive role-switching sandbox for marks entry, offline SQLite queuing, and bilingual English/Arabic reports.",
  },
  "/demos/kasra-luxury-atelier": {
    title: "Kasra Luxury Atelier Prototype — Modest Couture & Bespoke Shirts | Arch Computing",
    description:
      "Interactive luxury e-commerce and atelier operations prototype in UGX/USD/GBP built by Arch Computing.",
  },
  "/demos/eddy-motors": {
    title: "Eddy Motors Prototype — Wantoni Auto Care & AI OBD2 Triage | Arch Computing",
    description:
      "Interactive Wantoni, Mukono workshop + nationwide Uganda mobile mechanic dispatch & AI OBD2 diagnostic prototype.",
  },
  "/demos/restaurant-food-ops": {
    title: "Savannah Table Prototype — Restaurant, KDS & Rider Ops | Arch Computing",
    description:
      "Interactive restaurant ordering, live Kitchen Display (KDS), and Kampala rider dispatch prototype.",
  },
  "/site-map": {
    title: "Site Map — Complete Route Directory | Arch Computing",
    description:
      "Complete architectural index of Arch Computing pages, capabilities, industry solutions, demos, and policies.",
  },
  "/services/design/ads-motion-content": {
    title: "Digital Ads, Motion & Content Studio — Arch Computing",
    description:
      "Product launch films, 9:16 paid social ads, interactive motion assets, and social content management.",
  },
  "/resources/case-studies": {
    title: "Verified Production Case Study & Labs — Arch Computing",
    description:
      "Architecture breakdown of our live Ugandan school system serving 207 learners, 19 cohorts, and 1,600+ marks records.",
  },
};

function deriveMetaFromPath(pathname: string): MetaEntry {
  if (EXACT_META[pathname]) return EXACT_META[pathname];

  const clean = pathname.replace(/^\/+|\/+$/g, "");
  if (!clean) return EXACT_META["/"];

  const lastSegment = clean.split("/").pop() || clean;
  const formatted = lastSegment
    .split("-")
    .map((word) => {
      const lower = word.toLowerCase();
      if (lower === "ai") return "AI";
      if (lower === "ui") return "UI";
      if (lower === "ux") return "UX";
      if (lower === "pos") return "POS";
      if (lower === "momo") return "MoMo";
      if (lower === "erp") return "ERP";
      if (lower === "rag") return "RAG";
      if (lower === "api") return "API";
      if (lower === "ngo" || lower === "ngos") return "NGOs";
      if (lower === "sme" || lower === "smes") return "SMEs";
      if (lower === "faq" || lower === "faqs") return "FAQs";
      return word.charAt(0).toUpperCase() + word.slice(1);
    })
    .join(" ");

  return {
    title: `${formatted} — Arch Computing`,
    description:
      "Arch Computing builds custom software, web storefronts with MTN MoMo & Airtel Money, databases, and brand systems in Uganda.",
  };
}

export function RouteMeta() {
  const { pathname } = useLocation();

  useEffect(() => {
    const { title, description } = deriveMetaFromPath(pathname);
    document.title = title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) {
      descEl.setAttribute("content", description);
    }
  }, [pathname]);

  return null;
}
