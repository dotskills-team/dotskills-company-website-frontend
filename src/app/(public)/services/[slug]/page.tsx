
import { notFound } from "next/navigation";

import { ServiceDetailsHero } from "@/components/services/ServiceDetailsHero";
import { TechnologyGrid } from "@/components/services/TechnologyGrid";
import { FeaturesSection } from "@/components/services/FeaturesSection";
import { ProcessSection } from "@/components/services/ProcessSection";
import { FAQSection } from "@/components/services/FAQSection";
import { ServiceCTA } from "@/components/services/ServiceCTA";

import { getService, services } from "@/data/services";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return services.map((service) => ({
    slug: service.id,
  }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const service = getService(slug);

  if (!service) {
    return {};
  }

  return {
    title: `${service.title} | Services`,
    description: service.description,
  };
}

export default async function ServiceDetailsPage({ params }: Props) {
  const { slug } = await params;
  const service = getService(slug);

  if (!service) {
    notFound();
  }

  return (
    <main>
      {/* Hero */}
      <ServiceDetailsHero service={service} />

 

      {/* Development Process */}
      {/* <ProcessSection
        items={service.process}
      /> */}

      {/* Benefits */}
      <section className="bg-muted/50 py-16 sm:py-20 lg:py-14 lap:py-18 desk:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-secondary">
              Benefits
            </p>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-[2.25rem] lap:text-[2.6rem] desk:text-5xl">
              Business Benefits
            </h2>

            <p className="mt-5 text-base font-medium leading-7 text-muted-foreground sm:text-lg sm:leading-8">
              Practical benefits designed around the requirements,
              workflows and long-term goals of your business.
            </p>
          </div>

          {/* Benefits */}
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-9 lap:mt-11 desk:mt-14">
            {service.benefits.map((benefit) => (
              <article
                key={benefit.title}
                className="
                  rounded-2xl
                  border border-border
                  bg-card
                  p-6
                  transition-colors duration-200
                  hover:border-secondary/40
                "
              >
                <h3 className="text-lg font-semibold tracking-tight text-card-foreground">
                  {benefit.title}
                </h3>

                <p className="mt-3 text-sm font-medium leading-7 text-muted-foreground sm:text-base">
                  {benefit.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <FAQSection items={service.faqs} />

      {/* CTA */}
    </main>
  );
}
