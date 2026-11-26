
import { services } from "@/data/services";
import { ServiceCard } from "./ServiceCard";

export function ServicesGrid() {
  return (
    <section id="services" className="relative overflow-hidden bg-background py-20 sm:py-24 lg:py-16 lap:py-20 desk:py-28">
      {/* Subtle Brand Glow */}
      <div className="pointer-events-none absolute left-1/2 top-0 size-96 -translate-x-1/2 rounded-full bg-primary/5 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
            Our Capabilities
          </p>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-[2.25rem] lap:text-[2.6rem] desk:text-5xl">
            Technology services built
            <span className="block text-primary">around your goals</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
            From product discovery to production support, we provide focused
            engineering capabilities designed to help your business grow.
          </p>
        </div>

        {/* Services Grid */}
        <div className="mt-14 grid min-w-0 grid-cols-1 gap-5 sm:mt-16 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}

