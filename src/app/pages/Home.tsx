import { AntigravityHero } from "../components/AntigravityHero";
import { TrustSection } from "../components/TrustSection";
import { ServicesSection } from "../components/ServicesSection";
import { ProcessSection } from "../components/ProcessSection";
import { AuraAISection } from "../components/AuraAISection";
import { TargetAudienceSection } from "../components/TargetAudienceSection";
import { NewsSection } from "../components/NewsSection";

export function Home() {
  return (
    <div className="flex flex-col bg-white overflow-hidden">
      <AntigravityHero />
      <TrustSection />
      <ServicesSection />
      <ProcessSection />
      <AuraAISection />
      <TargetAudienceSection />
      <NewsSection />
    </div>
  );
}
