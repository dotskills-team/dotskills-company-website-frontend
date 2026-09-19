import { default as React } from "react";
import { ServiceIcon } from "./Icon";
import type { FeatureItem } from "@/data/types";

const fallback: FeatureItem[] = [
  { title: "High-performance applications", description: "Responsive products designed for real-world performance.", icon: "Code2" },
  { title: "Scalable architecture", description: "Foundations that can evolve with the business.", icon: "Layers3" },
  { title: "Secure authentication", description: "Identity and access built around safe defaults.", icon: "ShieldCheck" },
  { title: "Payment integration", description: "Reliable transaction workflows and integrations.", icon: "ShoppingCart" },
  { title: "Admin dashboards", description: "Operational tools for visibility and control.", icon: "Server" },
  { title: "API integration", description: "Clean connections between products and services.", icon: "GitBranch" },
];

export function FeaturesSection({ title = "What We Deliver", items = fallback }: { title?: string; items?: FeatureItem[] }) {
  return (
    <section className="bg-background py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <article key={item.title} className="rounded-2xl border bg-card p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent text-secondary">
                <ServiceIcon name={item.icon} />
              </div>
              <h3 className="mt-5 font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
