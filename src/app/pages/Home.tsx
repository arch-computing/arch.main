import { lazy, Suspense, useEffect, useRef, useState, type ReactNode } from "react";
import { AntigravityHero } from "../components/AntigravityHero";
import type { FAQItem } from "../components/shared/FAQAccordionSection";

const VideoShowcase = lazy(() => import("../components/VideoShowcase").then((m) => ({ default: m.VideoShowcase })));
const AuraAISection = lazy(() => import("../components/AuraAISection").then((m) => ({ default: m.AuraAISection })));
const PlatformMatrixSection = lazy(() => import("../components/shared/PlatformMatrixSection").then((m) => ({ default: m.PlatformMatrixSection })));
const TrustSection = lazy(() => import("../components/TrustSection").then((m) => ({ default: m.TrustSection })));
const OurPrototypesSection = lazy(() => import("../components/shared/OurPrototypesSection").then((m) => ({ default: m.OurPrototypesSection })));
const CommercialTrustSection = lazy(() => import("../components/shared/CommercialTrustSection").then((m) => ({ default: m.CommercialTrustSection })));
const FAQAccordionSection = lazy(() => import("../components/shared/FAQAccordionSection").then((m) => ({ default: m.FAQAccordionSection })));
const CTASection = lazy(() => import("../components/CTASection").then((m) => ({ default: m.CTASection })));

function LazySection({ children, minHeight = "120px" }: { children: ReactNode; minHeight?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || visible) return;
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          io.disconnect();
        }
      },
      { rootMargin: "160px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [visible]);

  return (
    <div ref={ref} style={visible ? undefined : { minHeight }}>
      {visible ? <Suspense fallback={<div style={{ minHeight }} />}>{children}</Suspense> : null}
    </div>
  );
}

const HOME_FAQS: FAQItem[] = [
  {
    q: "What does Arch Computing build?",
    a: "We design and engineer custom software and data systems (dashboards, POS/inventory, school platforms, Mobile Money integrations), high-speed websites and e-commerce stores, relational databases, product UI/UX design systems, and Arch Agent — our 24/7 digital customer support employee platform ($15+/mo) and custom AI engineering practice.",
  },
  {
    q: "How fast can you deliver a project?",
    a: "Arch Agent SaaS workspaces onboard rapidly with assisted or self-serve setup. Standard custom web platforms, operational tools, and software builds are typically scoped for 2–4 weeks, and focused custom AI automation sprints ship in 1–2 weeks once written requirements are agreed.",
  },
  {
    q: "How do payments and milestones work?",
    a: "We agree on clear, written milestones before writing code. Payments are accepted via Mobile Money (MTN MoMo and Airtel Money) or Card, and upon full payment, 100% of the custom deliverable Source Code and Design Files are handed over to you.",
  },
  {
    q: "Can we test your work before committing?",
    a: "Yes. Test our live Arch Agent sandbox, Smart Report Engine v2, Commerce POS & MoMo, Clinic Ops, Kasra Couture, Eddy Motors, and Savannah Table prototypes right in your browser—or reach out directly on WhatsApp to walk through relevant systems.",
  },
  {
    q: "Do you work with Ugandan businesses as well as international or remote teams?",
    a: "Yes. We are rooted in Uganda (Mukono and Kampala) with 3 years of engineering experience, building systems tailored for local realities like Mobile Money, offline-first sync, and lean bandwidth—while collaborating smoothly with remote clients anywhere.",
  },
  {
    q: "What happens after our system launches?",
    a: "We run role-based handover sessions so your staff and administrators know how to use every screen confidently. After launch, we remain available on WhatsApp and email for ongoing continuity support, adjustments, and future feature sprints.",
  },
];

export function Home() {
  return (
    <div className="flex flex-col bg-white overflow-x-clip">
      {/* 1. Positioning & Buyer-Legible Proof */}
      <AntigravityHero />

      {/* 2. Flagship Visual Reel */}
      <LazySection minHeight="320px"><VideoShowcase /></LazySection>

      {/* 3. Flagship AI Platform — Arch Agent ($15+/mo) */}
      <LazySection minHeight="320px"><AuraAISection /></LazySection>

      {/* 4. Unified Tabbed Architecture & Product Matrix (Products / Engineering / Industries) */}
      <LazySection minHeight="280px"><PlatformMatrixSection surface="whisper" /></LazySection>

      {/* 5. Verified Live Production Proof (Smart Report Engine v2) */}
      <LazySection minHeight="240px"><TrustSection /></LazySection>

      {/* 6. Interactive Working Prototypes (Linking to All 7 Live Demos) */}
      <LazySection minHeight="280px"><OurPrototypesSection /></LazySection>

      {/* 7. Commercial Trust, Milestones, Payment Rails & 100% IP */}
      <LazySection minHeight="280px"><CommercialTrustSection surface="whisper" /></LazySection>

      {/* 8. High-Intent Buyer FAQs */}
      <LazySection minHeight="240px"><FAQAccordionSection items={HOME_FAQS} surface="white" /></LazySection>

      {/* 9. Final Direct Conversion Banner */}
      <LazySection minHeight="220px"><CTASection /></LazySection>
    </div>
  );
}
