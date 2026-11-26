
import { processes } from "@/data/processes";
import type { ProcessStep } from "@/data/types";

interface ProcessSectionProps {
  items?: ProcessStep[];
}

export function ProcessSection({
  items = processes,
}: ProcessSectionProps) {
  return (
    <section className="relative max-w-7xl mx-auto overflow-hidden bg-background py-20 sm:py-24 lg:py-16 lap:py-20 desk:py-28">
      {/* Background Accent */}
      <div
        className="
          pointer-events-none absolute
          left-1/2 top-0
          size-96
          -translate-x-1/2
          rounded-full
          bg-secondary/5
          blur-3xl
        "
      />

      <div className="relative mx-auto  px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <p
            className="
              text-sm font-semibold uppercase
              tracking-[0.18em]
              text-secondary
            "
          >
            How We Work
          </p>

          <h2
            className="
              mt-3
              text-3xl font-bold tracking-tight
              text-foreground
              sm:text-4xl lg:text-[2.25rem] lap:text-[2.6rem] desk:text-5xl
            "
          >
            A clear path from idea to production
          </h2>

          <p
            className="
              mx-auto mt-5 max-w-2xl
              text-base leading-7
              text-muted-foreground
              sm:text-lg
            "
          >
            A structured development process that keeps every stage clear,
            collaborative, and focused on delivering measurable results.
          </p>
        </div>

        {/* Process Steps */}
        <div
          className="
            relative mt-14
            grid gap-5
            sm:mt-16
            md:grid-cols-2
            lg:grid-cols-4
            xl:grid-cols-4
          "
        >
          {items.map((step, index) => (
            <article
              key={step.number}
              className="
                group relative
                overflow-hidden
                rounded-2xl
                border border-border
                bg-card
                p-5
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

              {/* Step Number */}
              <div className="relative flex items-center justify-between">
                <span
                  className="
                    flex size-10
                    items-center justify-center
                    rounded-xl
                    border border-secondary/20
                    bg-secondary/10
                    text-sm font-bold
                    text-secondary
                    transition-all duration-300
                    group-hover:border-secondary/30
                    group-hover:bg-secondary
                    group-hover:text-secondary-foreground
                  "
                >
                  {step.number}
                </span>

                <span
                  className="
                    text-xs font-medium
                    text-muted-foreground
                  "
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              {/* Content */}
              <div className="relative mt-5">
                <h3
                  className="
                    text-base font-semibold
                    tracking-tight
                    text-card-foreground
                    sm:text-lg
                  "
                >
                  {step.title}
                </h3>

                <p
                  className="
                    mt-2
                    text-sm leading-6
                    text-muted-foreground
                  "
                >
                  {step.description}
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

