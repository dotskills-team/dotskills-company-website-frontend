import type { Metadata } from "next";

import { ServiceLandingPage } from "@/components/services/landing/ServiceLandingPage";
import { cloudDevopsContent as content } from "@/components/services/landing/cloud-devops.content";

export const metadata: Metadata = {
  title: { absolute: content.metaTitle },
  description: content.metaDescription,
  alternates: { canonical: `/services/${content.slug}` },
};

export default function CloudDevopsPage() {
  return <ServiceLandingPage content={content} />;
}
