import type { Metadata } from "next";

import { ServiceLandingPage } from "@/components/services/landing/ServiceLandingPage";
import { digitalMarketingContent as content } from "@/components/services/landing/digital-marketing.content";

export const metadata: Metadata = {
  title: { absolute: content.metaTitle },
  description: content.metaDescription,
  alternates: { canonical: `/services/${content.slug}` },
};

export default function DigitalMarketingPage() {
  return <ServiceLandingPage content={content} />;
}
