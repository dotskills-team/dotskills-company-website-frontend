
import { technologies as allTechnologies } from "@/data/technologies";

interface TechnologyGridProps {
  technologies?: string[];
}

export function TechnologyGrid({
  technologies = allTechnologies.map((t) => t.name),
}: TechnologyGridProps) {
  const items = technologies
    .map((name) => allTechnologies.find((t) => t.name === name))
    .filter(
      (tech): tech is (typeof allTechnologies)[number] => Boolean(tech),
    );

  return (
    <section className="border-y border-border bg-muted/30 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-secondary">
              Technology
            </p>

            <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Technologies We Work With
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-6 text-muted-foreground sm:text-base">
              Modern and reliable technologies selected according to
              project requirements, scalability, and performance.
            </p>
          </div>

          <div className="shrink-0 text-sm text-muted-foreground">
            {items.length} Technologies
          </div>
        </div>

        {/* Technology List */}
        <div className="mt-8 overflow-hidden rounded-xl border border-border bg-card">
          <div className="grid grid-cols-2 divide-x divide-y divide-border sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {items.map((tech) => {
              const Icon = tech.icon;

              return (
                <div
                  key={tech.name}
                  className="group flex items-center gap-3 px-4 py-4 transition-colors hover:bg-muted/50 sm:px-5"
                >
                  {/* Icon */}
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-secondary/10 text-secondary">
                    <Icon
                      className="size-4.5"
                      strokeWidth={1.8}
                    />
                  </div>

                  {/* Name + Category */}
                  <div className="min-w-0">
                    <h3 className="truncate text-sm font-semibold text-foreground">
                      {tech.name}
                    </h3>

                    <p className="mt-0.5 truncate text-xs text-muted-foreground">
                      {tech.category}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}

