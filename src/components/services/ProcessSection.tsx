import { processes } from "@/data/processes";
import type { ProcessStep } from "@/data/types";

export function ProcessSection({ items = processes }: { items?: ProcessStep[] }) {
  return (
    <section className="bg-primary py-20 text-primary-foreground sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-secondary">How we work</p>
        <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">A clear path from idea to production</h2>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-7">
          {items.map((step) => (
            <article key={step.number} className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
              <span className="text-sm font-semibold text-secondary">{step.number}</span>
              <h3 className="mt-5 font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm leading-6 text-white/60">{step.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
