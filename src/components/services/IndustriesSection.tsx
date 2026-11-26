
import { industries } from "@/data/industries";

export function IndustriesSection() {
  return (
    <section className="relative isolate overflow-hidden bg-primary py-24 text-primary-foreground sm:py-32">
      {/* Grid pattern */}
     <div className="pointer-events-none absolute inset-0 opacity-[0.04]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(to right, currentColor 1px, transparent 1px),
              linear-gradient(to bottom, currentColor 1px, transparent 1px)
            `,
            backgroundSize: "64px 64px",
          }}
        />
      </div>

      {/* Soft background accents */}
      <div className="pointer-events-none absolute -right-32 -top-32 size-96 rounded-full bg-secondary/10 blur-3xl" />

      <div className="pointer-events-none absolute -bottom-40 -left-32 size-96 rounded-full bg-secondary/5 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-secondary">
            Industries
          </p>

          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-[2.25rem] lap:text-[2.6rem] desk:text-5xl">
            Industries We Serve
          </h2>

          <p className="mt-4 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg">
            We provide reliable technology solutions for businesses across
            different industries.
          </p>
        </div>

        {/* Industries */}
      
{/* Industries */}
<div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
  {industries.map((industry) => (
    <div
      key={industry}
      className="
        group
        rounded-lg
        border border-white/10
        bg-white/[0.04]
        px-4 py-3.5
        transition-colors
        hover:border-secondary/30
        hover:bg-secondary/10
      "
    >
      <div className="flex items-center gap-2.5">
        <span className="size-1.5 shrink-0 rounded-full bg-secondary/60 transition-colors group-hover:bg-secondary" />

        <span className="text-sm font-medium text-white/75 transition-colors group-hover:text-white">
          {industry}
        </span>
      </div>
    </div>
  ))}
</div>


      </div>
    </section>
  );
}

