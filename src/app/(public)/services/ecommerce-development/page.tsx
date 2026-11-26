import type { Metadata } from "next";

import { ServiceLandingPage } from "@/components/services/landing/ServiceLandingPage";
import { ecommerceDevelopmentContent as content } from "@/components/services/landing/ecommerce-development.content";

export const metadata: Metadata = {
  title: { absolute: content.metaTitle },
  description: content.metaDescription,
  alternates: { canonical: `/services/${content.slug}` },
};

export default function EcommerceDevelopmentPage() {
  return <ServiceLandingPage content={content} />;
}
