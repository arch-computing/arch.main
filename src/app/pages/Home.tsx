import { lazy, Suspense, useRef, useState, useEffect } from "react";
import { AntigravityHero } from "../components/AntigravityHero";
import { OrbitalDock } from "../components/video-showcase/OrbitalDock";
import { ScrollTypedStatement } from "../components/shared/ScrollMotion";
import { QuickAnswerSection } from "../components/QuickAnswerSection";
import { TrustSection } from "../components/TrustSection";
import { ServicesSection } from "../components/ServicesSection";
import { OurPrototypesSection } from "../components/shared/OurPrototypesSection";
import { InteractiveDemosSection } from "../components/shared/InteractiveDemosSection";
import { DeliveryPipelineSection } from "../components/shared/DeliveryPipelineSection";
import { TargetAudienceSection } from "../components/TargetAudienceSection";
import { CommercialTrustSection } from "../components/shared/CommercialTrustSection";
import { AuraAISection } from "../components/AuraAISection";
import { FAQAccordionSection, FAQItem } from "../components/shared/FAQAccordionSection";
import { NewsSection } from "../components/NewsSection";
import { StayInSyncSection } from "../components/shared/StayInSyncSection";
import { WhatHappensNextSection } from "../components/shared/WhatHappensNextSection";
import { CTASection } from "../components/CTASection";

const VideoShowcase = lazy(() =>
  import("../components/VideoShowcase").then((module) => ({ default: module.VideoShowcase }))
);

const HOME_FAQS: FAQItem[] = [
  {
    q: "What does Arch Computing build?",
    a: "We design and engineer custom software and data systems (dashboards, POS/inventory, school platforms, Mobile Money integrations), high-speed websites and e-commerce stores, relational databases, product UI/UX design systems, and practical automation workflows (Aura AI Beta).",
  },
  {
    q: "How fast can you deliver a project?",
    a: "Standard web platforms, operational tools, and custom software builds are scoped for 2–4 weeks. Focused workflow automations and Aura AI (Beta) integrations typically ship in 1–2 weeks once requirements are agreed.",
  },
  {
    q: "How do payments and milestones work?",
    a: "Projects are structured into clear written milestones. We accept Mobile Money (MTN MoMo and Airtel Money) and Card. After kick-off, you inspect working progress at each stage before releasing the next milestone payment.",
  },
  {
    q: "Who owns the source code and design files?",
    a: "You do. Upon full payment, 100% of the Source Code and Design Files are handed over directly to your organization so you can host, extend, and operate your software with zero vendor lock-in.",
  },
  {
    q: "Can we see real systems Arch Computing has already built?",
    a: "Yes. Above on this page and in our Case Studies section, you can inspect our live Ugandan school management and bilingual PDF reporting engine—currently used by over 20 teachers and 19 active staff, managing 207 enrolled learners and 1,600+ marks records.",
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

function VideoPreviewLoader() {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: "500px 0px" }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} style={{ minHeight: "420px" }}>
      {inView && (
        <Suspense fallback={null}>
          <VideoShowcase />
        </Suspense>
      )}
    </div>
  );
}

export function Home() {
  return (
    <div className="flex flex-col bg-white overflow-x-clip">
      <AntigravityHero />
      <VideoPreviewLoader />
      <OrbitalDock />
      <ScrollTypedStatement
        eyebrow="ARCH COMPUTING · UGANDA"
        text="Arch Computing is our digital engineering studio—turning tangled operations into fast, owned software."
      />
      <QuickAnswerSection />
      <TrustSection />
      <ServicesSection />
      <OurPrototypesSection />
      <InteractiveDemosSection />
      <DeliveryPipelineSection surface="whisper" />
      <TargetAudienceSection />
      <CommercialTrustSection surface="whisper" />
      <AuraAISection />
      <FAQAccordionSection items={HOME_FAQS} surface="whisper" />
      <NewsSection />
      <StayInSyncSection />
      <WhatHappensNextSection surface="whisper" />
      <CTASection />
    </div>
  );
}
