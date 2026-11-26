import type { Metadata } from "next";

import { ServiceLandingPage } from "@/components/services/landing/ServiceLandingPage";
import { qaTestingContent as content } from "@/components/services/landing/qa-testing.content";

export const metadata: Metadata = {
  title: { absolute: content.metaTitle },
  description: content.metaDescription,
  alternates: { canonical: `/services/${content.slug}` },
};

export default function QaTestingPage() {
  return <ServiceLandingPage content={content} />;
}
