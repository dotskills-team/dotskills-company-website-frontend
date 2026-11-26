
import type { FeatureItem } from "@/data/types";
import { ServiceIcon } from "./Icon";

const fallback: FeatureItem[] = [
  {
    title: "High-performance applications",
    description:
      "Responsive products designed for real-world performance.",
    icon: "Code2",
  },
  {
    title: "Scalable architecture",
    description:
      "Foundations that can evolve with the business.",
    icon: "Layers3",
  },
  {
    title: "Secure authentication",
    description:
      "Identity and access built around safe defaults.",
    icon: "ShieldCheck",
  },
  {
    title: "Payment integration",
    description:
      "Reliable transaction workflows and integrations.",
    icon: "ShoppingCart",
  },
  {
    title: "Admin dashboards",
    description:
      "Operational tools for visibility and control.",
    icon: "Server",
  },
  {
    title: "API integration",
    description:
      "Clean connections between products and services.",
    icon: "GitBranch",
  },
];

interface FeaturesSectionProps {
  title?: string;
  items?: FeatureItem[];
}

export function FeaturesSection({
  title = "What We Deliver",
  items = fallback,
}: FeaturesSectionProps) {
  return (
    <section className="relative overflow-hidden bg-background py-20 sm:py-24 lg:py-16 lap:py-20 desk:py-28">
      {/* Subtle Brand Glow */}
      <div
        className="
          pointer-events-none absolute
          right-0 top-0
          size-80
          rounded-full
          bg-secondary/5
          blur-3xl
        "
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-secondary">
            Our Expertise
          </p>

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-[2.25rem] lap:text-[2.6rem] desk:text-5xl">
            {title}
          </h2>

          <p className="mt-4 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg">
            Practical technology solutions designed to help your products
            perform better, scale confidently, and operate efficiently.
          </p>
        </div>

        {/* Features Grid */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-9 lap:mt-11 desk:mt-14 lg:grid-cols-3">
          {items.map((item) => (
            <article
              key={item.title}
              className="
                group relative overflow-hidden
                rounded-2xl
                border border-border
                bg-card
                p-6
                shadow-sm
                transition-all duration-300
                hover:-translate-y-1
                hover:border-secondary/40
                hover:shadow-md
              "
            >
              {/* Hover Glow */}
              <div
                className="
                  pointer-events-none absolute
                  -right-8 -top-8
                  size-24
                  rounded-full
                  bg-secondary/10
                  opacity-0
                  blur-2xl
                  transition-opacity duration-300
                  group-hover:opacity-100
                "
              />

              {/* Icon */}
              <div
                className="
                  relative flex size-11
                  items-center justify-center
                  rounded-xl
                  border border-secondary/20
                  bg-secondary/10
                  text-secondary
                  transition-all duration-300
                  group-hover:border-secondary/30
                  group-hover:bg-secondary
                  group-hover:text-secondary-foreground
                "
              >
                <ServiceIcon name={item.icon} />
              </div>

              {/* Content */}
              <div className="relative mt-5">
                <h3
                  className="
                    text-lg font-semibold
                    tracking-tight
                    text-card-foreground
                  "
                >
                  {item.title}
                </h3>

                <p
                  className="
                    mt-2
                    text-sm leading-6
                    text-muted-foreground
                  "
                >
                  {item.description}
                </p>
              </div>

              {/* Bottom Accent */}
              <div className="relative mt-6 h-px w-full bg-border">
                <div
                  className="
                    h-px w-0
                    bg-secondary
                    transition-all duration-500
                    group-hover:w-full
                  "
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

