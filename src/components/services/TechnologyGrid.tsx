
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
    <section className="bg-background py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
            Technology
          </p>

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Technologies We Work With
          </h2>

          <p className="mt-4 text-base leading-7 text-muted-foreground sm:text-lg">
            We use modern, reliable technologies to build scalable and
            high-performance digital products.
          </p>
        </div>

        {/* Technology Grid */}
        <div className="mt-12 grid grid-cols-2 gap-4 sm:mt-14 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
          {items.map((tech) => {
            const Icon = tech.icon;

            return (
              <div
                key={tech.name}
                className="
                  group relative overflow-hidden rounded-2xl
                  border border-border
                  bg-card p-5
                  shadow-sm
                  transition-all duration-300
                  hover:-translate-y-1
                  hover:border-primary/30
                  hover:shadow-md
                "
              >
                {/* Subtle Hover Glow */}
                <div
                  className="
                    pointer-events-none absolute
                    -right-10 -top-10 size-24
                    rounded-full
                    bg-primary/10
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
                    border border-border
                    bg-muted/60
                    text-primary
                    transition-all duration-300
                    group-hover:border-primary/20
                    group-hover:bg-primary/10
                  "
                >
                  <Icon
                    className="
                      size-6
                      transition-transform duration-300
                      group-hover:scale-110
                    "
                    strokeWidth={1.8}
                  />
                </div>

                {/* Content */}
                <div className="relative mt-4">
                  <h3 className="line-clamp-1 text-sm font-semibold text-foreground sm:text-base">
                    {tech.name}
                  </h3>

                  <p className="mt-1 text-xs font-medium text-muted-foreground">
                    {tech.category}
                  </p>
                </div>

                {/* Bottom Accent */}
                <div
                  className="
                    mt-4 h-px w-0
                    bg-primary/60
                    transition-all duration-300
                    group-hover:w-full
                  "
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

