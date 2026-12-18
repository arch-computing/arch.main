import { sanitizeText } from "./enquiry";

export interface AssistantLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface AssistantReply {
  text: string;
  source: "live" | "grounded";
  confidence?: string;
  links?: AssistantLink[];
  followUps?: string[];
}

const DEFAULT_API_BASE = "https://arch-ai-pied-psi.vercel.app";
const SESSION_KEY = "arch_agent_conv_id";

export function getArchAgentApiBase(): string {
  const configured = (import.meta.env?.VITE_ARCH_AGENT_API_URL as string | undefined)?.trim();
  return (configured || DEFAULT_API_BASE).replace(/\/+$/, "");
}

export function getRoutePromptChips(pathname: string): string[] {
  if (pathname.startsWith("/products/arch-agent") || pathname.startsWith("/services/aura-ai")) {
    return [
      "Compare Starter ($15), Pro ($49) & Enterprise ($115+)",
      "Does Starter include WhatsApp, or do we need Pro?",
      "Do our customer chats train public LLMs?",
    ];
  }
  if (pathname.startsWith("/products/smart-report-engine") || pathname.startsWith("/solutions/education")) {
    return [
      "How does Smart Report Engine handle UNEB & Arabic RTL?",
      "Does it work offline during campus internet drops?",
      "How do milestones & MTN MoMo payments work?",
    ];
  }
  if (pathname.startsWith("/demos")) {
    return [
      "Which 7 live sandboxes can I test right now?",
      "How much does a custom software or web build cost?",
      "Do we own 100% of the source code?",
    ];
  }
  return [
    "Compare Arch Agent plans ($15 / $49 / $115+)",
    "How much does a custom web or POS build cost?",
    "Where are you based & how do milestones work?",
  ];
}

function getOrCreateSessionConvId(): string | null {
  try {
    const existing = window.sessionStorage.getItem(SESSION_KEY);
    if (existing) return existing;
    let rand: string;
    if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
      rand = crypto.randomUUID();
    } else if (typeof crypto !== "undefined" && typeof crypto.getRandomValues === "function") {
      const bytes = new Uint8Array(16);
      crypto.getRandomValues(bytes);
      rand = Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
    } else {
      rand = `${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 12)}`;
    }
    const created = `web_${rand}`;
    window.sessionStorage.setItem(SESSION_KEY, created);
    return created;
  } catch {
    return null;
  }
}

export function buildGroundedFallbackReply(rawQuery: string, pathname: string): AssistantReply {
  const q = rawQuery.toLowerCase();

  // 1. Custom engineering pricing vs Arch Agent SaaS pricing
  const asksPrice =
    q.includes("price") ||
    q.includes("cost") ||
    q.includes("how much") ||
    q.includes("quote") ||
    q.includes("budget") ||
    q.includes("fee");
  const asksCustomBuild =
    q.includes("custom") ||
    q.includes("website") ||
    q.includes("web app") ||
    q.includes("mobile app") ||
    q.includes("pos") ||
    q.includes("software") ||
    q.includes("store") ||
    q.includes("portal") ||
    q.includes("build");

  if (asksPrice && asksCustomBuild && !q.includes("$15") && !q.includes("$49") && !q.includes("starter")) {
    return {
      source: "grounded",
      confidence: "Grounded · Commercial Scoping",
      text:
        "Custom software, web portals, POS/inventory systems, and mobile/e-commerce builds are quoted upfront in writing around fixed milestones — no hourly surprises or hidden markups. Standard builds typically run 2–4 weeks (1–2 weeks for focused custom AI sprints), paid stage-by-stage via Card (USD) or MTN MoMo / Airtel Money (UGX) with 100% custom Source Code & Design handover on completion.",
      links: [
        { label: "Request a Written Quote", href: "/contact" },
        { label: "Explore Capabilities", href: "/capabilities" },
      ],
      followUps: ["Do we own 100% of the source code?", "Where are you based?"],
    };
  }

  // 2. Arch Agent SaaS Plans, WhatsApp Tier & ROI
  if (
    q.includes("plan") ||
    q.includes("$15") ||
    q.includes("$49") ||
    q.includes("$115") ||
    q.includes("starter") ||
    q.includes("pro ") ||
    q.includes("enterprise") ||
    q.includes("ugx") ||
    q.includes("roi") ||
    q.includes("human") ||
    (asksPrice && (q.includes("agent") || q.includes("saas") || q.includes("ai") || pathname.startsWith("/products/arch-agent")))
  ) {
    return {
      source: "grounded",
      confidence: "Grounded · Arch Agent v4.0",
      text:
        "Arch Agent SaaS offers three tiers (20% off yearly): Starter at $15/mo (≈ UGX 55,000 — 5 seats, 10k msgs/mo, 100 Knowledge Base docs, Web Widget + Email); Pro at $49/mo (≈ UGX 180,000 — 20 seats, 100k msgs/mo, 500 Knowledge Base docs, adds WhatsApp, Instagram, SMS, Slack & all 5 SDKs); and Enterprise from $115+/mo (≈ UGX 425,000+ — 50+ seats, 500k+ msgs/mo, BYOK LLMs & assisted onboarding). Pay by Card (USD) or MTN MoMo / Airtel Money (UGX).",
      links: [
        { label: "Compare Plans & ROI", href: "/products/arch-agent#pricing" },
        { label: "Start Guided Setup", href: "/contact?service=Arch%20Agent&plan=pro" },
      ],
      followUps: ["Do our customer chats train public LLMs?", "Which 6 channels & 5 SDKs are included?"],
    };
  }

  // 3. Location, Kampala/Mukono Office & Remote Collaboration
  if (
    q.includes("where") ||
    q.includes("office") ||
    q.includes("location") ||
    q.includes("kampala") ||
    q.includes("mukono") ||
    q.includes("visit") ||
    q.includes("meet") ||
    q.includes("remote") ||
    q.includes("uganda")
  ) {
    return {
      source: "grounded",
      confidence: "Grounded · Studio Operations",
      text:
        "Arch Computing is a founder-led engineering studio operating from Mukono and Kampala, Uganda (EAT, UTC+3) with 3 years of hands-on engineering experience. We meet Ugandan institutions and SMEs directly for discovery & handover, and collaborate smoothly with remote clients worldwide via WhatsApp, email, and video walkthroughs.",
      links: [
        { label: "About Arch Computing", href: "/about" },
        { label: "Contact Our Engineers", href: "/contact" },
      ],
      followUps: ["How do milestones & MTN MoMo work?", "Show live production proof"],
    };
  }

  // 4. Ownership, Source Code, IP, NDA & Zero Lock-In
  if (
    q.includes("own") ||
    q.includes("source") ||
    q.includes("github") ||
    q.includes("ip") ||
    q.includes("nda") ||
    q.includes("lock-in") ||
    q.includes("lock in") ||
    q.includes("design file")
  ) {
    return {
      source: "grounded",
      confidence: "Grounded · Ownership & IP",
      text:
        "For custom engineering builds, 100% of custom deliverable Source Code and editable Design Files are transferred directly to your organization upon full milestone payment (excluding third-party open-source packages and Arch Computing's proprietary SaaS platforms) — zero agency lock-in. Confidentiality terms can be agreed in writing on request. On Arch Agent SaaS, your organization retains full ownership of all workspace data.",
      links: [
        { label: "Read Terms of Service", href: "/legal/terms" },
        { label: "Scope a Custom Build", href: "/contact" },
      ],
      followUps: ["How fast do you deliver?", "How do milestones & MoMo work?"],
    };
  }

  // 5. Security, Postgres 17 Isolation, Privacy, DPPA 2019 & Zero-Training
  if (
    q.includes("security") ||
    q.includes("postgres") ||
    q.includes("isolation") ||
    q.includes("tenant") ||
    q.includes("pii") ||
    q.includes("privacy") ||
    q.includes("dppa") ||
    q.includes("pdpo") ||
    q.includes("gdpr") ||
    q.includes("train") ||
    q.includes("hallucinat") ||
    q.includes("precision")
  ) {
    return {
      source: "grounded",
      confidence: "Grounded · Security & Privacy",
      text:
        "Arch Agent enforces physical schema-per-tenant isolation on PostgreSQL 17 (each organization runs in its own dedicated 28-table schema with 100% RLS via SET LOCAL search_path), pattern-based pre-storage PII masking, and a mandatory 4-check precision gate (40% factual grounding, 30% completeness, 15% policy compliance, 15% tone). Your customer chats and Knowledge Base docs never train public foundation models, and we handle data lawfully under Uganda's DPPA 2019.",
      links: [
        { label: "Security Architecture", href: "/products/arch-agent" },
        { label: "Privacy Policy", href: "/legal/privacy" },
      ],
      followUps: ["Compare Starter ($15) vs Pro ($49)", "Inspect AI Governance Sprints"],
    };
  }

  // 6. Channels, WhatsApp, & 5 SDKs
  if (
    q.includes("channel") ||
    q.includes("whatsapp") ||
    q.includes("sdk") ||
    q.includes("flutter") ||
    q.includes("react native") ||
    q.includes("ios") ||
    q.includes("android") ||
    q.includes("instagram") ||
    q.includes("slack") ||
    q.includes("email")
  ) {
    return {
      source: "grounded",
      confidence: "Grounded · Omnichannel & SDKs",
      text:
        "Arch Agent Starter ($15/mo) includes the embeddable Web Widget + Email channel. Upgrading to Pro ($49/mo) unlocks all 6 omnichannels — Web, WhatsApp Business, Email, SMS, Instagram DM, and Slack — plus all 5 developer SDKs (Flutter, React Native, React, native iOS Swift, and Android Kotlin), all backed by one <2ms RAG index and human takeover inbox.",
      links: [
        { label: "Explore Arch Agent", href: "/products/arch-agent" },
        { label: "Open Live Sandbox", href: "https://arch-ai-pied-psi.vercel.app/demo", external: true },
      ],
      followUps: ["Compare Starter ($15) vs Pro ($49)", "How does Postgres 17 isolation work?"],
    };
  }

  // 7. School / Smart Report Engine
  if (
    q.includes("school") ||
    q.includes("report") ||
    q.includes("uneb") ||
    q.includes("arabic") ||
    q.includes("offline") ||
    q.includes("student") ||
    q.includes("learner") ||
    q.includes("proof") ||
    q.includes("production")
  ) {
    return {
      source: "grounded",
      confidence: "Grounded · Production Proof",
      text:
        "Smart Report Engine v2 runs in live production at a Ugandan school managing 207 enrolled learners, 19 active staff, 20+ teachers, 19 cohorts, and 1,600+ verified marks records. It handles UNEB & bilingual English LTR / Arabic IPLE RTL report cards and offline-first IndexedDB sync so teachers keep working even when campus internet drops.",
      links: [
        { label: "Smart Report Engine", href: "/products/smart-report-engine" },
        { label: "Launch School Sandbox", href: "/demos/academic-control-room" },
      ],
      followUps: ["How fast can our school go live?", "Request a walkthrough"],
    };
  }

  // 8. Payments, Milestones & Delivery Timelines
  if (
    q.includes("momo") ||
    q.includes("airtel") ||
    q.includes("pay") ||
    q.includes("milestone") ||
    q.includes("fast") ||
    q.includes("time") ||
    q.includes("week") ||
    q.includes("long") ||
    q.includes("deliver")
  ) {
    return {
      source: "grounded",
      confidence: "Grounded · Delivery & Billing",
      text:
        "Typical custom delivery windows are 2–4 weeks for standard software, websites, or portals and 1–2 weeks for focused custom AI automation sprints (estimates agreed in writing per project). Payments are split across written milestones with client sign-off at each stage — payable via Card (USD) or MTN MoMo & Airtel Money (UGX).",
      links: [
        { label: "Start a Scoping Brief", href: "/contact" },
        { label: "Explore Capabilities", href: "/capabilities" },
      ],
      followUps: ["Do we own 100% of the source code?", "Compare Arch Agent plans"],
    };
  }

  // 9. Demos & Sandboxes
  if (q.includes("demo") || q.includes("sandbox") || q.includes("test") || q.includes("sample") || q.includes("trial")) {
    return {
      source: "grounded",
      confidence: "Grounded · 7 Live Sandboxes",
      text:
        "You can test 7 interactive browser sandboxes running on synthetic sample data (never client production records): Smart Report Engine v2, Retail POS & Mobile Money, Arch Agent Control Tower, Clinic Patient Ops, Kasra Couture Atelier, Eddy Motors OBD2 Rescue, and Savannah Table KDS — plus the live Arch Agent playground.",
      links: [
        { label: "Open All 7 Live Demos", href: "/demos" },
        { label: "Arch Agent Playground", href: "https://arch-ai-pied-psi.vercel.app/demo", external: true },
      ],
      followUps: ["How much does a custom build cost?", "Compare Arch Agent plans"],
    };
  }

  // 10. General Arch Agent / AI Overview
  if (q.includes("arch agent") || q.includes("aura") || q.includes("ai") || q.includes("bot")) {
    return {
      source: "grounded",
      confidence: "Grounded · Flagship AI",
      text:
        "Arch Agent is Arch Computing's 24/7 digital customer support employee platform ($15 Starter / $49 Pro / $115+ Enterprise per month) built on PostgreSQL 17 schema-per-tenant isolation, <2ms RAG retrieval, 8 industry blueprints, and a 4-check precision gate. Need custom internal AI pipelines like MoMo receipt matching or private SQL views? We deliver those in 1–2 week custom AI sprints.",
      links: [
        { label: "Explore Arch Agent Hub", href: "/products/arch-agent" },
        { label: "Custom AI Sprints", href: "/services/aura-ai" },
      ],
      followUps: ["Compare Starter ($15) vs Pro ($49)", "Do our customer chats train public LLMs?"],
    };
  }

  return {
    source: "grounded",
    confidence: "Grounded · Arch Computing",
    text:
      pathname.startsWith("/products/arch-agent")
        ? "I can help compare Arch Agent's $15 / $49 / $115+ tiers (USD & UGX), explain our PostgreSQL 17 isolation and Zero-Training guarantee, or connect you directly to our Kampala & Mukono engineers on WhatsApp."
        : "Arch Computing (Mukono & Kampala, Uganda) builds owned custom software (2–4 weeks), Mobile Money commerce, Smart Report Engine v2, and Arch Agent — our 24/7 AI support employee ($15+/mo). Ask about pricing, timelines, IP ownership, or tap Handoff to WhatsApp to speak directly with an engineer.",
    links: [
      { label: "Arch Agent ($15+/mo)", href: "/products/arch-agent" },
      { label: "7 Live Demos", href: "/demos" },
      { label: "Start a Brief", href: "/contact" },
    ],
    followUps: ["Compare Arch Agent plans", "How much does a custom build cost?", "Do we own the source code?"],
  };
}

export async function queryArchAgentAssistant(
  message: string,
  pathname: string
): Promise<AssistantReply> {
  const cleanMessage = sanitizeText(message, 400);
  const apiBase = getArchAgentApiBase();
  const publishableKey = (
    (import.meta.env?.VITE_ARCH_AGENT_PUBLISHABLE_KEY as string | undefined) ||
    (import.meta.env?.VITE_ARCH_AGENT_KEY as string | undefined)
  )?.trim();
  const convId = getOrCreateSessionConvId();

  if (typeof fetch !== "undefined") {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 5500);
    try {
      const headers: Record<string, string> = {
        "Content-Type": "application/json",
      };
      if (publishableKey) {
        headers["X-Tenant-Key"] = publishableKey;
      }

      const res = await fetch(`${apiBase}/api/chat`, {
        method: "POST",
        headers,
        signal: controller.signal,
        body: JSON.stringify({
          message: cleanMessage,
          conversation_id: convId,
          channel: "web",
          page_path: pathname,
        }),
      });

      if (res.ok) {
        const data = (await res.json()) as Record<string, unknown>;
        const rawLiveText =
          (typeof data.reply === "string" && data.reply.trim()) ||
          (typeof data.response === "string" && data.response.trim()) ||
          (typeof data.answer === "string" && data.answer.trim()) ||
          (typeof data.message === "string" && data.message.trim()) ||
          "";

        const confidenceNum =
          typeof data.confidence === "number"
            ? data.confidence
            : typeof data.precision_score === "number"
              ? data.precision_score
              : null;

        const isUnseededDemoFallback =
          rawLiveText.toLowerCase().includes("couldn't find verified details") ||
          rawLiveText.includes("REC-1001") ||
          rawLiveText.includes("ORD-8821") ||
          (confidenceNum !== null && confidenceNum < 0.65);

        if (rawLiveText.length > 0 && !isUnseededDemoFallback) {
          const cleanLiveText = rawLiveText
            .replace(/\*\*(.*?)\*\*/g, "$1")
            .replace(/`([^`]+)`/g, "$1");
          const score =
            confidenceNum !== null
              ? `${Math.round(confidenceNum * 100)}% verified · Live`
              : "Live Arch Agent";
          return {
            source: "live",
            confidence: score,
            text: cleanLiveText,
          };
        }
      }
    } catch {
      // Fall through cleanly to grounded knowledge
    } finally {
      window.clearTimeout(timer);
    }
  }

  return buildGroundedFallbackReply(cleanMessage, pathname);
}
