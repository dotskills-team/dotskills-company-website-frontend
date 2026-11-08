import type { Metadata } from "next";

import CallToAction from "@/components/sections/home/cta/CallToAction";
import HeroSection from "@/components/sections/home/HeroSection";
import LatestBlogSection from "@/components/sections/home/LatestBlogSection";
import ServicesSection from "@/components/sections/home/ServicesSection";
import TestimonialsSection from "@/components/sections/home/TestimonialsSection";
import TrustedBySection from "@/components/sections/home/TrustedBySection";
import ClientsSection from "@/components/sections/home/ClientsSection";
import ProcessTimeline from "@/components/sections/home/workingprocess/ProcessTimeline";
import HomeIntroSection from "@/components/sections/home/HomeIntroSection";
import IndustriesSection from "@/components/sections/home/IndustriesSection";
import WhyChooseSection from "@/components/sections/home/WhyChooseSection";
import PortfolioHighlightsSection from "@/components/sections/home/PortfolioHighlightsSection";
import FaqSection from "@/components/sections/home/FaqSection";
import { CONTACT, SITE_URL, faqs } from "@/components/sections/home/home.content";

const TITLE = "Software Development Company in Bangladesh | DotSkills";
const DESCRIPTION =
  "DotSkills is a Dhaka-based software development company building custom software, web apps, e-commerce sites and mobile apps. Get a free quote today.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "DotSkills",
    title: TITLE,
    description: DESCRIPTION,
    locale: "en_US",
    images: [{ url: "/logo.png", alt: "DotSkills logo" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/logo.png"],
  },
};

const ORG_ID = `${SITE_URL}/#organization`;

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": ORG_ID,
      name: "DotSkills",
      alternateName: "DotSkillsBD",
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/logo.png`,
      email: CONTACT.email,
      telephone: CONTACT.phoneIntl,
    },
    {
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}/#localbusiness`,
      name: "DotSkills",
      url: `${SITE_URL}/`,
      image: `${SITE_URL}/logo.png`,
      email: CONTACT.email,
      telephone: CONTACT.phoneIntl,
      parentOrganization: { "@id": ORG_ID },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Dhaka",
        addressCountry: "BD",
      },
      areaServed: [
        { "@type": "Country", name: "Bangladesh" },
        { "@type": "Country", name: "United Arab Emirates" },
        { "@type": "Country", name: "New Zealand" },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#faq`,
      about: { "@id": ORG_ID },
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <HeroSection />
      <HomeIntroSection />
      <ServicesSection />
      <IndustriesSection />
      <TrustedBySection />
      <WhyChooseSection />
      <ProcessTimeline />
      <PortfolioHighlightsSection />
      <TestimonialsSection />
      <ClientsSection />
      <FaqSection />
      <CallToAction />
      <LatestBlogSection />
    </>
  );
}
