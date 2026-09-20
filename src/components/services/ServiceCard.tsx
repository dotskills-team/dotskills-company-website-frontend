
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import type { Service } from "@/data/types";
import { ServiceIcon } from "./Icon";

export function ServiceCard({ service }: { service: Service }) {
  return (
    <article
      className="
        group relative flex min-w-0 flex-col overflow-hidden
        rounded-2xl border border-border
        bg-card p-6
        shadow-sm
        transition-all duration-300
        hover:-translate-y-1
        hover:border-secondary/50
        hover:shadow-lg
      "
    >
      {/* Subtle Brand Glow */}
      <div
        className="
          pointer-events-none absolute
          -right-8 -top-8 size-24
          rounded-full
          bg-secondary/10
          opacity-0 blur-2xl
          transition-opacity duration-300
          group-hover:opacity-100
        "
      />

      {/* Icon */}
      <div
        className="
          relative flex size-12 items-center justify-center
          rounded-xl
          border border-secondary/20
          bg-secondary/10
          text-secondary
          transition-all duration-300
          group-hover:bg-secondary
          group-hover:text-secondary-foreground
          group-hover:shadow-sm
        "
      >
        <ServiceIcon name={service.icon} />
      </div>

      {/* Category */}
      <p
        className="
          relative mt-6
          text-xs font-semibold uppercase
          tracking-[0.16em]
          text-secondary
        "
      >
        {service.category}
      </p>

      {/* Title */}
      <h2
        className="
          relative mt-2
          text-xl font-semibold
          tracking-tight
          text-card-foreground
        "
      >
        {service.title}
      </h2>

      {/* Description */}
      <p
        className="
          relative mt-3 flex-1
          text-sm leading-6
          text-muted-foreground
        "
      >
        {service.shortDescription}
      </p>

      {/* Footer */}
      <div className="relative mt-6">
        {/* Accent Line */}
        <div className="mb-5 h-px w-full bg-border">
          <div
            className="
              h-px w-0
              bg-secondary
              transition-all duration-500
              group-hover:w-full
            "
          />
        </div>

        {/* Learn More */}
        <Link
          href={`/services/${service.id}`}
          className="
            inline-flex items-center gap-2
            text-sm font-semibold
            text-foreground
            transition-colors duration-300
            group-hover:text-secondary
          "
        >
          Learn More

          <ArrowUpRight
            className="
              size-4
              transition-transform duration-300
              group-hover:-translate-y-0.5
              group-hover:translate-x-0.5
            "
          />
        </Link>
      </div>
    </article>
  );
}

