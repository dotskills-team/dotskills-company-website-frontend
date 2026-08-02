import BookCallSection from "@/components/sections/home/BookCallSection";
import FeaturedProjectsSection from "@/components/sections/home/FeaturedProjectsSection";
import HeroSection from "@/components/sections/home/HeroSection";
import LatestBlogSection from "@/components/sections/home/LatestBlogSection";
import OurJourneySection from "@/components/sections/home/OurJourneySection";
import ServicesSection from "@/components/sections/home/ServicesSection";
import TestimonialsSection from "@/components/sections/home/TestimonialsSection";
import TrustedBySection from "@/components/sections/home/TrustedBySection";



export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustedBySection />
      <ServicesSection />
      {/* <OurJourneySection /> */}
      <FeaturedProjectsSection />
      <TestimonialsSection />
      <LatestBlogSection />
      <BookCallSection />
    </>
  );
}