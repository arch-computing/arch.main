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
      "How does Postgres 17 schema-per-tenant isolation work?",
      "Which 6 channels & 5 SDKs does Arch Agent support?",
    ];
  }
  if (pathname.startsWith("/products/smart-report-engine") || pathname.startsWith("/solutions/education")) {
    return [
      "How does Smart Report Engine handle UNEB & Arabic RTL?",
      "Does it work offline during campus internet drops?",
      "How fast can our school go live?",
    ];
  }
  if (pathname.startsWith("/demos")) {
    return [
      "Which live sandboxes can I test right now?",
      "Are demos using real client data or sample data?",
      "How do milestones & MTN MoMo payments work?",
    ];
  }
  return [
    "What is Arch Agent ($15+/mo)?",
    "How fast do you build custom software?",
    "Do you accept MTN MoMo & Airtel Money?",
  ];
}

function getOrCreateSessionConvId(): string | null {
  try {
    const existing = window.sessionStorage.getItem(SESSION_KEY);
    if (existing) return existing;
    const created = `web_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
    window.sessionStorage.setItem(SESSION_KEY, created);
    return created;
  } catch {
    return null;
  }
}

export function buildGroundedFallbackReply(rawQuery: string, pathname: string): AssistantReply {
  const q = rawQuery.toLowerCase();

  if (
    q.includes("price") ||
    q.includes("plan") ||
    q.includes("cost") ||
    q.includes("$15") ||
    q.includes("$49") ||
    q.includes("$115") ||
    q.includes("starter") ||
    q.includes("enterprise") ||
    q.includes("momo") ||
    q.includes("airtel") ||
    q.includes("pay")
  ) {
    return {
      source: "grounded",
      confidence: "Grounded · Arch Agent v4.0",
      text:
        "Arch Agent SaaS plans start at $15/mo for Starter (5 seats, 10k msgs/mo, 100 KB KB), $49/mo for Pro (20 seats, 100k msgs/mo, 500 KB KB), and $115+/mo for Enterprise (50+ seats, 500k+ msgs/mo, dedicated schema & custom SLA) — with 20% off yearly billing. Custom builds and Arch Agent subscriptions support Card (USD) as well as MTN MoMo & Airtel Money (UGX) with written milestones.",
      links: [
        { label: "View Arch Agent Pricing", href: "/products/arch-agent#pricing" },
        { label: "Start a Project Brief", href: "/contact" },
      ],
    };
  }

  if (
    q.includes("security") ||
    q.includes("postgres") ||
    q.includes("isolation") ||
    q.includes("tenant") ||
    q.includes("pii") ||
    q.includes("hallucinat") ||
    q.includes("precision")
  ) {
    return {
      source: "grounded",
      confidence: "Grounded · Architecture Spec",
      text:
        "Arch Agent enforces a 4-Zone security model on PostgreSQL 17: every organization runs inside an isolated tenant schema (28 tenant tables + 100% RLS via SET LOCAL search_path), pre-storage PII redaction masks phones/emails, and every reply passes a 4-check precision rubric (40% factual grounding, 30% completeness, 15% policy compliance, 15% tone/clarity) before reaching a customer.",
      links: [
        { label: "Inspect Security Architecture", href: "/products/arch-agent" },
        { label: "AI Governance Sprints", href: "/services/aura-ai/ai-governance-security" },
      ],
    };
  }

  if (
    q.includes("channel") ||
    q.includes("whatsapp") ||
    q.includes("sdk") ||
    q.includes("flutter") ||
    q.includes("instagram") ||
    q.includes("slack") ||
    q.includes("email")
  ) {
    return {
      source: "grounded",
      confidence: "Grounded · Omnichannel",
      text:
        "Arch Agent connects across 6 channels — Web Widget, WhatsApp Business, Email, SMS, Instagram DM, and Slack — plus 5 developer SDKs (Flutter, React Native, React, native iOS Swift, and Android Kotlin). Every channel shares one <2ms compiled BM25 + N-Gram knowledge base and human-in-the-loop escalation queue.",
      links: [
        { label: "Explore Channels & SDKs", href: "/products/arch-agent" },
        { label: "Try Live Sandbox", href: "https://arch-ai-pied-psi.vercel.app/demo", external: true },
      ],
    };
  }

  if (
    q.includes("school") ||
    q.includes("report") ||
    q.includes("uneb") ||
    q.includes("arabic") ||
    q.includes("offline") ||
    q.includes("student") ||
    q.includes("learner")
  ) {
    return {
      source: "grounded",
      confidence: "Grounded · Live Production Proof",
      text:
        "Smart Report Engine v2 runs in live production in Uganda (207 learners, 19 active staff, 20+ teachers, 19 cohorts, 1,600+ marks records). It supports UNEB D1–F9 & O/A-Level grading, bilingual English LTR + Arabic IPLE RTL dossiers, and offline-first IndexedDB / WA-SQLite sync so teachers keep working even when campus internet drops.",
      links: [
        { label: "Smart Report Engine", href: "/products/smart-report-engine" },
        { label: "Launch School Sandbox", href: "/demos/academic-control-room" },
      ],
    };
  }

  if (
    q.includes("fast") ||
    q.includes("time") ||
    q.includes("week") ||
    q.includes("long") ||
    q.includes("deliver") ||
    q.includes("software") ||
    q.includes("website") ||
    q.includes("source code")
  ) {
    return {
      source: "grounded",
      confidence: "Grounded · Delivery Rules",
      text:
        "Arch Agent SaaS workspaces onboard in minutes. For bespoke software, portals, POS/inventory, or websites, standard builds are scoped in 2–4 weeks; focused custom AI automation sprints ship in 1–2 weeks; and brand/UI design sprints take 1–3 weeks. You get written milestones, sign-off before each stage, and 100% Source Code & Design Files upon full payment.",
      links: [
        { label: "Explore All Capabilities", href: "/capabilities" },
        { label: "Scope Your Project", href: "/contact" },
      ],
    };
  }

  if (q.includes("demo") || q.includes("sandbox") || q.includes("test") || q.includes("sample")) {
    return {
      source: "grounded",
      confidence: "Grounded · Interactive Demos",
      text:
        "You can test 7 live browser sandboxes running on synthetic sample data (never real client records): Smart Report Engine v2, Retail POS & Mobile Money, Arch Agent Control Tower, Clinic Patient Ops, Kasra Couture Atelier, Eddy Motors OBD2 Rescue, and Savannah Table KDS — plus the live Arch Agent playground.",
      links: [
        { label: "Open 7 Live Demos", href: "/demos" },
        { label: "Arch Agent Playground", href: "https://arch-ai-pied-psi.vercel.app/demo", external: true },
      ],
    };
  }

  if (q.includes("arch agent") || q.includes("aura") || q.includes("ai") || q.includes("bot")) {
    return {
      source: "grounded",
      confidence: "Grounded · Flagship AI",
      text:
        "Arch Agent is Arch Computing's 24/7 digital customer support employee platform ($15 / $49 / $115+ per month) built on FastAPI + PostgreSQL 17 schema-per-tenant isolation, <2ms RAG retrieval, 8 industry blueprints, and a 4-check precision gate. We also run 1–2 week custom AI engineering sprints when you need private SQL RAG or custom workflow automation.",
      links: [
        { label: "Explore Arch Agent Hub", href: "/products/arch-agent" },
        { label: "Custom AI Sprints", href: "/services/aura-ai" },
      ],
    };
  }

  return {
    source: "grounded",
    confidence: "Grounded · Arch Computing",
    text:
      pathname.startsWith("/products/arch-agent")
        ? "I can help you compare Arch Agent's $15/$49/$115+ plans, explain our PostgreSQL 17 schema-per-tenant isolation and 4-check precision gate, or hand off your question directly to our engineers on WhatsApp."
        : "Arch Computing (Mukono & Kampala, Uganda) engineers owned software systems (2–4 weeks), websites & Mobile Money commerce, Smart Report Engine v2, and Arch Agent — our 24/7 digital support employee ($15+/mo). Ask about pricing, timelines, live demos, or tap WhatsApp to talk directly with our engineers.",
    links: [
      { label: "Arch Agent ($15+/mo)", href: "/products/arch-agent" },
      { label: "Live Demos", href: "/demos" },
      { label: "Start a Brief", href: "/contact" },
    ],
  };
}

export async function queryArchAgentAssistant(
  message: string,
  pathname: string
): Promise<AssistantReply> {
  const cleanMessage = message.trim().slice(0, 800);
  const apiBase = getArchAgentApiBase();
  const tenantKey = (import.meta.env?.VITE_ARCH_AGENT_KEY as string | undefined)?.trim();
  const convId = getOrCreateSessionConvId();

  // Only attempt live network call when running in a standard browser with fetch available.
  // Gracefully falls back to grounded Arch Computing knowledge if API requires auth, times out, or is offline.
  if (typeof fetch !== "undefined") {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 5500);
    try {
      const headers: Record<string, string> = {
        "Content-Type": "application/json",
      };
      if (tenantKey) {
        headers["X-Tenant-Key"] = tenantKey;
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
      // Network error, CORS, timeout, or unconfigured tenant key — fall through to grounded knowledge
    } finally {
      window.clearTimeout(timer);
    }
  }

  return buildGroundedFallbackReply(cleanMessage, pathname);
}
