import BookCallSection from "@/components/sections/home/BookCallSection";
import CallToAction from "@/components/sections/home/cta/CallToAction";
import FeaturedProjectsSection from "@/components/sections/home/FeaturedProjectsSection";
import HeroSection from "@/components/sections/home/HeroSection";
import LatestBlogSection from "@/components/sections/home/LatestBlogSection";
import OurJourneySection from "@/components/sections/home/OurJourneySection";
import ServicesSection from "@/components/sections/home/ServicesSection";
import TestimonialsSection from "@/components/sections/home/TestimonialsSection";
import TrustedBySection from "@/components/sections/home/TrustedBySection";
import ClientsSection from "@/components/sections/home/ClientsSection";
import ProcessTimeline from "@/components/sections/home/workingprocess/ProcessTimeline";



export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustedBySection />
      <ServicesSection />
      {/* <OurJourneySection /> */}
      <FeaturedProjectsSection />
      <TestimonialsSection />
      <ProcessTimeline />
      
      <ClientsSection/>
      <CallToAction />
      <LatestBlogSection />
      {/* <BookCallSection /> */}


    </>
  );
}