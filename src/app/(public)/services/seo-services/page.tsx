import type { Metadata } from "next";

import { ServiceLandingPage } from "@/components/services/landing/ServiceLandingPage";
import { seoServicesContent as content } from "@/components/services/landing/seo-services.content";

export const metadata: Metadata = {
  title: { absolute: content.metaTitle },
  description: content.metaDescription,
  alternates: { canonical: `/services/${content.slug}` },
};

export default function SeoServicesPage() {
  return <ServiceLandingPage content={content} />;
}
