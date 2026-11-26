import type { Metadata } from "next";

import { ServiceLandingPage } from "@/components/services/landing/ServiceLandingPage";
import { softwareDevelopmentContent as content } from "@/components/services/landing/software-development.content";

export const metadata: Metadata = {
  title: { absolute: content.metaTitle },
  description: content.metaDescription,
  alternates: { canonical: `/services/${content.slug}` },
};

export default function SoftwareDevelopmentPage() {
  return <ServiceLandingPage content={content} />;
}
