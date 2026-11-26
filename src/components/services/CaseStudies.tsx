
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { caseStudies } from "@/data/case-studies";

export function CaseStudies() {
  return (
    <section className="bg-background py-20 sm:py-24 lg:py-16 lap:py-20 desk:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-secondary">
              Selected Work
            </p>

            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl lg:text-[2.25rem] lap:text-[2.6rem] desk:text-5xl">
              Featured Case Studies
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-6 text-muted-foreground sm:text-base">
              A selection of digital products and software solutions we have
              designed to solve real business challenges.
            </p>
          </div>
        </div>

        {/* Case Studies */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:mt-8 lap:mt-10 desk:mt-12 lg:grid-cols-3">
          {caseStudies.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.slug}
                className="
                  group flex h-full flex-col overflow-hidden rounded-2xl
                  border border-border bg-card
                  transition-all duration-300
                  hover:-translate-y-1
                  hover:border-secondary/30
                  hover:shadow-xl hover:shadow-secondary/5
                "
              >
                {/* Visual */}
                <div className="relative overflow-hidden border-b border-border bg-muted/40">
                  <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden">
                    {/* Background Decoration */}
                    <div
                      className="
                        absolute inset-0
                        bg-[radial-gradient(circle_at_center,theme(colors.secondary.DEFAULT)/0.12,transparent_60%)]
                        transition-transform duration-700
                        group-hover:scale-110
                      "
                    />

                    <div className="relative flex size-20 items-center justify-center rounded-2xl border border-secondary/20 bg-background/80 shadow-sm backdrop-blur-sm transition-transform duration-500 group-hover:scale-105 sm:size-24">
                      <Icon className="size-9 text-secondary sm:size-10" />
                    </div>

                    {/* Category */}
                    <div className="absolute left-5 top-5 rounded-full border border-border bg-background/90 px-3 py-1.5 text-xs font-medium backdrop-blur-sm">
                      {item.category}
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="flex flex-1 flex-col p-6">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-secondary">
                      {item.industry}
                    </p>

                    <h3 className="mt-2 text-xl font-semibold tracking-tight">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm leading-6 text-muted-foreground">
                      {item.description}
                    </p>
                  </div>

                  {/* Stats */}
                  <div className="mt-6 grid grid-cols-3 divide-x rounded-xl border border-border bg-muted/30">
                    {item.stats.map((stat) => (
                      <div
                        key={`${item.slug}-${stat.label}`}
                        className="min-w-0 px-2.5 py-3 text-center sm:px-3"
                      >
                        <p className="truncate text-sm font-semibold sm:text-base">
                          {stat.value}
                        </p>

                        <p className="mt-1 truncate text-[10px] leading-4 text-muted-foreground sm:text-xs">
                          {stat.label}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Footer */}
                  <div className="mt-6 flex items-center justify-between gap-4">
                    <span className="text-xs font-medium text-muted-foreground">
                      {item.client}
                    </span>

                    <Link
                      href={`/case-studies/${item.slug}`}
                      className="
                        inline-flex shrink-0 items-center gap-2
                        text-sm font-semibold
                        transition-colors duration-200
                        hover:text-secondary
                      "
                    >
                      View Case Study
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
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

