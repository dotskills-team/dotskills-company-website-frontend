import type { Metadata } from "next";

import { ServiceLandingPage } from "@/components/services/landing/ServiceLandingPage";
import { ppcManagementContent as content } from "@/components/services/landing/ppc-management.content";

export const metadata: Metadata = {
  title: { absolute: content.metaTitle },
  description: content.metaDescription,
  alternates: { canonical: `/services/${content.slug}` },
};

export default function PpcManagementPage() {
  return <ServiceLandingPage content={content} />;
}
