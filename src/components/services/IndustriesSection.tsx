import { industries } from "@/data/industries";

export function IndustriesSection() {
  return (
    <section className="bg-muted/50 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-secondary">Industries</p>
        <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">Industries We Serve</h2>
        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {industries.map((industry) => <div key={industry} className="rounded-xl border bg-card p-5 font-medium">{industry}</div>)}
        </div>
      </div>
    </section>
  );
}
