import type { Metadata } from "next";

import { ServiceLandingPage } from "@/components/services/landing/ServiceLandingPage";
import { uiUxDesignContent as content } from "@/components/services/landing/ui-ux-design.content";

export const metadata: Metadata = {
  title: { absolute: content.metaTitle },
  description: content.metaDescription,
  alternates: { canonical: `/services/${content.slug}` },
};

export default function UiUxDesignPage() {
  return <ServiceLandingPage content={content} />;
}
