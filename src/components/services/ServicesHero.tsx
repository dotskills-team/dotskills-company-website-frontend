
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

export function ServicesHero() {
  const services = [
    {
      title: "Web Development",
      short: "WEB",
      description: "Modern web platforms",
      active: true,
    },
    {
      title: "SaaS Development",
      short: "SAAS",
      description: "Scalable cloud products",
    },
    {
      title: "Mobile Apps",
      short: "APP",
      description: "iOS & Android solutions",
    },
    {
      title: "UI / UX Design",
      short: "UI",
      description: "Simple user experiences",
    },
    {
      title: "AI & Machine Learning",
      short: "AI",
      description: "Intelligent solutions",
    },
    {
      title: "Cloud & DevOps",
      short: "CLOUD",
      description: "Reliable infrastructure",
    },
  ];

  return (
    <section className="relative isolate overflow-hidden bg-primary py-24 text-primary-foreground sm:py-32">
      {/* Background grid */}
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

      {/* Soft accent */}
      <div className="pointer-events-none absolute -left-24 bottom-0 size-64 rounded-full bg-secondary/10 blur-3xl" />

      {/* Main container */}
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:px-8">
        {/* Left content */}
        <div className="relative">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-sm">
            <Sparkles className="size-4 text-secondary" />
            Digital engineering for modern businesses
          </div>

          <h1 className="max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            Digital Solutions Built for Modern Businesses
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-7 text-white/70 sm:text-lg">
            From custom software to AI-powered solutions, we help businesses
            build scalable, secure and high-performance digital products.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-secondary px-5 py-3 font-medium text-secondary-foreground transition hover:-translate-y-0.5"
            >
              Start a Project
              <ArrowRight className="size-4" />
            </Link>

            <Link
              href="#services"
              className="inline-flex items-center justify-center rounded-xl border border-white/20 px-5 py-3 font-medium transition hover:bg-white/10"
            >
              Explore Services
            </Link>
          </div>
        </div>

        {/* Right services panel */}
        <div className="relative mx-auto w-full max-w-xl">
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.06] p-4 shadow-2xl backdrop-blur-sm sm:p-5">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-wider text-white/40">
                  Digital Services
                </p>

                <p className="mt-1 text-sm font-semibold text-white">
                  Technology Solutions
                </p>
              </div>

              <div className="flex items-center gap-2 rounded-full border border-secondary/20 bg-secondary/10 px-2.5 py-1">
                <span className="size-1.5 rounded-full bg-secondary" />

                <span className="text-[10px] font-medium text-secondary">
                  Available
                </span>
              </div>
            </div>

            {/* Services */}
            <div className="mt-4 grid grid-cols-2 gap-3">
              {services.map((service) => (
                <div
                  key={service.title}
                  className={`rounded-xl border p-3.5 transition-colors ${
                    service.active
                      ? "border-secondary/30 bg-secondary/10"
                      : "border-white/10 bg-white/[0.03]"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div
                      className={`flex size-9 shrink-0 items-center justify-center rounded-lg text-[9px] font-bold ${
                        service.active
                          ? "bg-secondary text-secondary-foreground"
                          : "bg-white/10 text-white/60"
                      }`}
                    >
                      {service.short}
                    </div>

                    <span className="mt-1 text-[10px] text-white/30">
                      →
                    </span>
                  </div>

                  <p className="mt-3 text-sm font-semibold text-white">
                    {service.title}
                  </p>

                  <p className="mt-1 text-[10px] leading-4 text-white/40">
                    {service.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Stats */}
            <div className="mt-4 grid grid-cols-3 gap-2 border-t border-white/10 pt-4">
              <div className="rounded-lg bg-white/[0.04] px-3 py-2.5">
                <p className="text-[9px] uppercase tracking-wide text-white/30">
                  Services
                </p>

                <p className="mt-1 text-sm font-semibold text-white">12+</p>
              </div>

              <div className="rounded-lg bg-white/[0.04] px-3 py-2.5">
                <p className="text-[9px] uppercase tracking-wide text-white/30">
                  Solutions
                </p>

                <p className="mt-1 text-sm font-semibold text-white">
                  Custom
                </p>
              </div>

              <div className="rounded-lg bg-white/[0.04] px-3 py-2.5">
                <p className="text-[9px] uppercase tracking-wide text-white/30">
                  Approach
                </p>

                <p className="mt-1 text-sm font-semibold text-white">
                  Scalable
                </p>
              </div>
            </div>
          </div>

          {/* Floating card */}
          <div className="absolute -bottom-5 -left-5 hidden rounded-xl border border-white/10 bg-[#292a3d] px-4 py-3 shadow-xl sm:block">
            <div className="flex items-center gap-3">
              <div className="flex size-9 items-center justify-center rounded-lg bg-secondary/15">
                <Sparkles className="size-4 text-secondary" />
              </div>

              <div>
                <p className="text-[10px] text-white/40">
                  Our Approach
                </p>

                <p className="mt-0.5 text-xs font-semibold text-white">
                  Strategy → Design → Build
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

