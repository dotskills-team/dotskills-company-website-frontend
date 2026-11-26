import type { Metadata } from "next";

import { ServiceLandingPage } from "@/components/services/landing/ServiceLandingPage";
import { mobileAppDevelopmentContent as content } from "@/components/services/landing/mobile-app-development.content";

export const metadata: Metadata = {
  title: { absolute: content.metaTitle },
  description: content.metaDescription,
  alternates: { canonical: `/services/${content.slug}` },
};

export default function MobileAppDevelopmentPage() {
  return <ServiceLandingPage content={content} />;
}
