import { lazy, Suspense, useEffect, useRef, useState, type ReactNode } from "react";
import { AntigravityHero } from "../components/AntigravityHero";
import type { FAQItem } from "../components/shared/FAQAccordionSection";

const VideoShowcase = lazy(() => import("../components/VideoShowcase").then((m) => ({ default: m.VideoShowcase })));
const OrbitalDock = lazy(() => import("../components/video-showcase/OrbitalDock").then((m) => ({ default: m.OrbitalDock })));
const ScrollTypedStatement = lazy(() => import("../components/shared/ScrollMotion").then((m) => ({ default: m.ScrollTypedStatement })));
const QuickAnswerSection = lazy(() => import("../components/QuickAnswerSection").then((m) => ({ default: m.QuickAnswerSection })));
const PlatformMatrixSection = lazy(() => import("../components/shared/PlatformMatrixSection").then((m) => ({ default: m.PlatformMatrixSection })));
const TrustSection = lazy(() => import("../components/TrustSection").then((m) => ({ default: m.TrustSection })));
const ServicesSection = lazy(() => import("../components/ServicesSection").then((m) => ({ default: m.ServicesSection })));
const OurPrototypesSection = lazy(() => import("../components/shared/OurPrototypesSection").then((m) => ({ default: m.OurPrototypesSection })));
const InteractiveDemosSection = lazy(() => import("../components/shared/InteractiveDemosSection").then((m) => ({ default: m.InteractiveDemosSection })));
const DeliveryPipelineSection = lazy(() => import("../components/shared/DeliveryPipelineSection").then((m) => ({ default: m.DeliveryPipelineSection })));
const TargetAudienceSection = lazy(() => import("../components/TargetAudienceSection").then((m) => ({ default: m.TargetAudienceSection })));
const CommercialTrustSection = lazy(() => import("../components/shared/CommercialTrustSection").then((m) => ({ default: m.CommercialTrustSection })));
const AuraAISection = lazy(() => import("../components/AuraAISection").then((m) => ({ default: m.AuraAISection })));
const FAQAccordionSection = lazy(() => import("../components/shared/FAQAccordionSection").then((m) => ({ default: m.FAQAccordionSection })));
const NewsSection = lazy(() => import("../components/NewsSection").then((m) => ({ default: m.NewsSection })));
const WhatHappensNextSection = lazy(() => import("../components/shared/WhatHappensNextSection").then((m) => ({ default: m.WhatHappensNextSection })));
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
      { rootMargin: "120px 0px" }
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
    a: "Arch Agent SaaS workspaces onboard in minutes. Standard custom web platforms, operational tools, and software builds are scoped for 2–4 weeks, and focused custom AI automation sprints ship in 1–2 weeks once requirements are agreed.",
  },
  {
    q: "How do payments and milestones work?",
    a: "We agree on clear, written milestones before writing code. Payments are accepted via Mobile Money (MTN MoMo and Airtel Money) or Card, and upon full payment, 100% of the Source Code and Design Files are handed over to you.",
  },
  {
    q: "Can we test your work before committing?",
    a: "Yes. Test our live Arch Agent sandbox, Smart Report Engine v2, Commerce POS & MoMo, and Clinic Ops prototypes right in your browser—or book a discovery call to walk through relevant systems.",
  },
  {
    q: "Do you work with Ugandan businesses as well as international or remote teams?",
    a: "Yes. We are rooted in Uganda (Mukono and Kampala) with 3 years of engineering experience, building systems tailored for local realities like Mobile Money, offline-first sync, and lean bandwidth—while collaborating smoothly with remote clients anywhere.",
  },
  {
    q: "What happens after our system launches?",
    a: "We run role-based handover sessions so your staff and administrators know how to use every screen confidently. After launch, we remain available on WhatsApp and email for ongoing support, adjustments, and future feature sprints.",
  },
];

export function Home() {
  return (
    <div className="flex flex-col bg-white overflow-x-clip">
      <AntigravityHero />
      <LazySection minHeight="320px"><VideoShowcase /></LazySection>
      <LazySection minHeight="220px"><OrbitalDock /></LazySection>
      <LazySection minHeight="180px">
        <ScrollTypedStatement
          eyebrow="ARCH COMPUTING · UGANDA"
          text="Arch Computing is our digital engineering studio—turning tangled operations into fast, owned software."
          className="!py-12 md:!py-28"
        />
      </LazySection>
      <LazySection minHeight="240px"><QuickAnswerSection /></LazySection>
      <LazySection minHeight="240px"><TrustSection /></LazySection>
      <LazySection minHeight="280px"><PlatformMatrixSection surface="whisper" /></LazySection>
      <LazySection minHeight="320px"><ServicesSection /></LazySection>
      <LazySection minHeight="280px"><OurPrototypesSection /></LazySection>
      <LazySection minHeight="320px"><InteractiveDemosSection /></LazySection>
      <LazySection minHeight="280px"><DeliveryPipelineSection surface="whisper" /></LazySection>
      <LazySection minHeight="280px"><TargetAudienceSection /></LazySection>
      <LazySection minHeight="280px"><CommercialTrustSection surface="whisper" /></LazySection>
      <LazySection minHeight="320px"><AuraAISection /></LazySection>
      <LazySection minHeight="240px"><FAQAccordionSection items={HOME_FAQS} surface="whisper" /></LazySection>
      <LazySection minHeight="240px"><NewsSection /></LazySection>
      <LazySection minHeight="240px"><WhatHappensNextSection surface="whisper" /></LazySection>
      <LazySection minHeight="220px"><CTASection /></LazySection>
    </div>
  );
}
