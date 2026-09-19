import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  ExternalLink,
  Filter,
  Sparkles,
} from "lucide-react";

import { caseStudies } from "@/data/case-studies";

export const metadata: Metadata = {
  title: "Our Work | Digital Products & Software Solutions",
  description:
    "Explore our software projects, digital products, SaaS platforms, dashboards, mobile applications, and custom business solutions.",
};

const categories = [
  "All",
  "Software Development",
  "SaaS Development",
  "Custom Software",
  "Web Application",
  "Mobile Development",
];

export default function OurWorkPage() {
  return (
    <main className="overflow-hidden">
      {/* =========================================================
          HERO
      ========================================================= */}
      <section className="relative border-b bg-background">
        <div className="absolute inset-0 -z-10">
          <div className="absolute right-[-12rem] top-[-10rem] h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
          <div className="absolute bottom-[-12rem] left-[-10rem] h-96 w-96 rounded-full bg-secondary/10 blur-3xl" />
        </div>

        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 rounded-full border bg-card px-3 py-1.5 text-sm font-medium text-muted-foreground shadow-sm">
              <Sparkles className="size-4 text-secondary" />
              Selected work
            </div>

            <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              We turn{" "}
              <span className="text-primary">ideas into products</span>{" "}
              people can use.
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">
              Explore a selection of digital products, software platforms,
              dashboards, and business solutions we have designed and
              developed.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/contact"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-primary px-6 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
              >
                Start Your Project
                <ArrowRight className="size-4" />
              </Link>

              <Link
                href="/services"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border bg-background px-6 text-sm font-semibold transition hover:bg-muted"
              >
                Our Services
                <ChevronRight className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          STATS
      ========================================================= */}
      <section className="border-b bg-muted/30">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-y px-4 sm:px-6 md:grid-cols-4 md:divide-y-0 lg:px-8">
          {[
            ["50+", "Projects"],
            ["15+", "Industries"],
            ["25+", "Technologies"],
            ["100%", "Custom-built"],
          ].map(([value, label]) => (
            <div
              key={label}
              className="px-4 py-8 text-center sm:px-6 sm:py-10"
            >
              <div className="text-3xl font-bold tracking-tight sm:text-4xl">
                {value}
              </div>

              <p className="mt-2 text-xs text-muted-foreground sm:text-sm">
                {label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* =========================================================
          PROJECTS
      ========================================================= */}
      <section className="bg-background py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Section heading */}
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-secondary">
                Selected Projects
              </p>

              <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                Work built around real business needs
              </h2>

              <p className="mt-4 leading-7 text-muted-foreground">
                Every project starts with a problem and ends with a product
                designed to create measurable value.
              </p>
            </div>

            <div className="inline-flex w-fit items-center gap-2 rounded-lg border bg-muted/40 px-3 py-2 text-sm text-muted-foreground">
              <Filter className="size-4" />
              {caseStudies.length} Projects
            </div>
          </div>

          {/* Filter */}
          <div className="mt-10 flex gap-2 overflow-x-auto pb-2 scrollbar-none">
            {categories.map((category, index) => (
              <button
                key={category}
                type="button"
                className={`shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition ${
                  index === 0
                    ? "border-primary bg-primary text-primary-foreground"
                    : "bg-background text-muted-foreground hover:border-primary/40 hover:text-foreground"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Cards */}
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {caseStudies.map((project, index) => {
              const Icon = project.icon;

              return (
                <article
                  key={project.slug}
                  className={`group overflow-hidden rounded-3xl border bg-card transition duration-300 hover:-translate-y-1 hover:border-secondary/50 hover:shadow-2xl hover:shadow-primary/5 ${
                    index === 0 ? "lg:col-span-2" : ""
                  }`}
                >
                  <div
                    className={`grid ${
                      index === 0
                        ? "lg:grid-cols-[1.1fr_0.9fr]"
                        : "md:grid-cols-[0.9fr_1.1fr]"
                    }`}
                  >
                    {/* Visual */}
                    <div className="relative min-h-72 overflow-hidden bg-primary p-7 sm:p-9">
                      <div className="absolute right-[-5rem] top-[-5rem] h-48 w-48 rounded-full bg-secondary/20 blur-3xl" />

                      <div className="relative flex h-full flex-col">
                        <div className="flex items-center justify-between">
                          <span className="rounded-full border border-primary-foreground/15 bg-primary-foreground/10 px-3 py-1.5 text-xs font-medium text-primary-foreground/80">
                            {project.category}
                          </span>

                          <Icon className="size-7 text-primary-foreground/80" />
                        </div>

                        <div className="mt-auto">
                          <div className="mb-5 grid grid-cols-3 gap-2">
                            {project.stats.map((stat) => (
                              <div
                                key={stat.label}
                                className="rounded-xl border border-primary-foreground/10 bg-primary-foreground/5 p-3 backdrop-blur-sm"
                              >
                                <div className="text-lg font-bold text-primary-foreground">
                                  {stat.value}
                                </div>

                                <div className="mt-1 text-[10px] leading-4 text-primary-foreground/55">
                                  {stat.label}
                                </div>
                              </div>
                            ))}
                          </div>

                          <p className="text-xs font-medium uppercase tracking-widest text-primary-foreground/50">
                            {project.industry}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex flex-col p-7 sm:p-9">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-widest text-secondary">
                          {project.client}
                        </p>

                        <h3 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
                          {project.title}
                        </h3>

                        <p className="mt-4 text-sm leading-7 text-muted-foreground">
                          {project.description}
                        </p>
                      </div>

                      <div className="mt-7">
                        <div className="flex flex-wrap gap-2">
                          {project.technologies.map((technology) => (
                            <span
                              key={technology}
                              className="rounded-md border bg-muted/50 px-2.5 py-1 text-xs font-medium text-muted-foreground"
                            >
                              {technology}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="mt-auto pt-8">
                        <Link
                          href={`/our-work/${project.slug}`}
                          className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition group-hover:gap-3"
                        >
                          View Case Study
                          <ArrowRight className="size-4" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================
          WHAT WE DELIVER
      ========================================================= */}
      <section className="bg-muted/40 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-secondary">
                What We Deliver
              </p>

              <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                More than just code
              </h2>

              <p className="mt-5 leading-7 text-muted-foreground">
                We combine strategy, design, engineering, testing, and
                continuous improvement to create products that are ready for
                real users and real business environments.
              </p>

              <Link
                href="/services"
                className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
              >
                Explore our capabilities
                <ArrowRight className="size-4" />
              </Link>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {[
                "Business-focused architecture",
                "Responsive user experiences",
                "Scalable backend systems",
                "Secure authentication",
                "API integrations",
                "Automated testing",
                "Cloud-ready infrastructure",
                "Post-launch support",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 rounded-xl border bg-background p-4"
                >
                  <CheckCircle2 className="size-5 shrink-0 text-secondary" />

                  <span className="text-sm font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          CTA
      ========================================================= */}
      <section className="bg-primary">
        <div className="mx-auto max-w-5xl px-4 py-20 text-center sm:px-6 sm:py-24 lg:px-8">
          <div className="mx-auto flex size-12 items-center justify-center rounded-xl bg-primary-foreground/10 text-primary-foreground">
            <Sparkles className="size-5" />
          </div>

          <h2 className="mx-auto mt-6 max-w-3xl text-3xl font-bold tracking-tight text-primary-foreground sm:text-4xl lg:text-5xl">
            Have a project in mind?
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-primary-foreground/70 sm:text-lg">
            Let&apos;s discuss your idea, understand the challenge, and figure
            out the right technology approach together.
          </p>

          <Link
            href="/contact"
            className="mt-8 inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-background px-6 text-sm font-semibold text-foreground transition hover:bg-background/90"
          >
            Start a Conversation
            <ExternalLink className="size-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}