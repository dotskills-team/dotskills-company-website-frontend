import type { Metadata } from "next";

import { ServiceLandingPage } from "@/components/services/landing/ServiceLandingPage";
import { saasDevelopmentContent as content } from "@/components/services/landing/saas-development.content";

export const metadata: Metadata = {
  title: { absolute: content.metaTitle },
  description: content.metaDescription,
  alternates: { canonical: `/services/${content.slug}` },
};

export default function SaasDevelopmentPage() {
  return <ServiceLandingPage content={content} />;
}
