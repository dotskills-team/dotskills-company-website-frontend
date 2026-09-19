import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Service } from "@/data/types";
import { ServiceIcon } from "./Icon";

export function ServiceCard({ service }: { service: Service }) {
  return (
    <article className="group flex min-w-0 flex-col rounded-2xl border bg-card p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-secondary/60 hover:shadow-xl hover:shadow-primary/5">
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent text-primary transition group-hover:bg-secondary group-hover:text-secondary-foreground">
        <ServiceIcon name={service.icon} />
      </div>
      <p className="mt-6 text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">{service.category}</p>
      <h2 className="mt-2 text-xl font-semibold tracking-tight text-card-foreground">{service.title}</h2>
      <p className="mt-3 flex-1 text-sm leading-6 text-muted-foreground">{service.shortDescription}</p>
      <Link href={`/services/${service.id}`} className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary">
        Learn More <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-1 group-hover:-translate-y-1" />
      </Link>
    </article>
  );
}
