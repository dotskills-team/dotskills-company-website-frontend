import type { Metadata } from "next";

import { ServiceLandingPage } from "@/components/services/landing/ServiceLandingPage";
import { webDevelopmentContent as content } from "@/components/services/landing/web-development.content";

export const metadata: Metadata = {
  title: { absolute: content.metaTitle },
  description: content.metaDescription,
  alternates: { canonical: `/services/${content.slug}` },
};

export default function WebDevelopmentPage() {
  return <ServiceLandingPage content={content} />;
}
