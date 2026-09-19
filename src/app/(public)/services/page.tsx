import { ServicesHero } from "@/components/services/ServicesHero";
import { ServicesGrid } from "@/components/services/ServicesGrid";
import { TechnologyGrid } from "@/components/services/TechnologyGrid";
import { FeaturesSection } from "@/components/services/FeaturesSection";
import { ProcessSection } from "@/components/services/ProcessSection";
import { WhyChooseUs } from "@/components/services/WhyChooseUs";
import { IndustriesSection } from "@/components/services/IndustriesSection";
import { CaseStudies } from "@/components/services/CaseStudies";
import { StatsSection } from "@/components/services/StatsSection";
import { FAQSection } from "@/components/services/FAQSection";
import { ServiceCTA } from "@/components/services/ServiceCTA";

export default function ServicesPage() {
  return (
    <main className="overflow-hidden">
      <ServicesHero />
      <ServicesGrid />
      <TechnologyGrid />
      <FeaturesSection />
      <ProcessSection />
      <WhyChooseUs />
      <IndustriesSection />
      <CaseStudies />
      <StatsSection />
      <FAQSection />
      <ServiceCTA />
    </main>
  );
}
