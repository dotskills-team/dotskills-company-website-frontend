import { services } from "@/data/services";
import { ServiceCard } from "./ServiceCard";

export function ServicesGrid() {
  return (
    <section id="services" className="bg-background py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-secondary">Our capabilities</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Technology services built around your goals</h2>
          <p className="mt-4 text-muted-foreground">From product discovery to production support, use focused engineering capabilities without unnecessary complexity.</p>
        </div>
        <div className="mt-12 grid min-w-0 grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {services.map((service) => <ServiceCard key={service.id} service={service} />)}
        </div>
      </div>
    </section>
  );
}
