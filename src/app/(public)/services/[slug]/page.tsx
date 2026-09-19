import { notFound } from "next/navigation";
import { ServiceDetailsHero } from "@/components/services/ServiceDetailsHero";
import { TechnologyGrid } from "@/components/services/TechnologyGrid";
import { FeaturesSection } from "@/components/services/FeaturesSection";
import { ProcessSection } from "@/components/services/ProcessSection";
import { FAQSection } from "@/components/services/FAQSection";
import { ServiceCTA } from "@/components/services/ServiceCTA";
import { getService, services } from "@/data/services";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.id }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return {
    title: `${service.title} | Services`,
    description: service.description,
  };
}

export default async function ServiceDetailsPage({ params }: Props) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  return (
    <main className="overflow-hidden">
      <ServiceDetailsHero service={service} />
      <FeaturesSection title="What We Deliver" items={service.features} />
      <TechnologyGrid technologies={service.technologies} />
      <ProcessSection items={service.process} />
      <section className="bg-muted/50 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            {service.benefits.map((benefit) => (
              <article key={benefit.title} className="rounded-2xl border bg-card p-6">
                <h2 className="text-lg font-semibold">{benefit.title}</h2>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{benefit.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <FAQSection items={service.faqs} />
      <ServiceCTA />
    </main>
  );
}
