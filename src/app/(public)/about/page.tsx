import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Code2,
  MessageSquare,
  Sparkles,
} from "lucide-react";

import {
  aboutExpertise,
  aboutIndustries,
  aboutProcess,
  aboutStats,
  aboutValues,
} from "@/data/about";

export const metadata: Metadata = {
  title: "About Us | Your Company",
  description:
    "Learn about our software development company, our expertise, values, development approach, and commitment to building scalable digital products.",
};

export default function AboutPage() {
  return (
    <main className="overflow-hidden">
      {/* Hero */}
      <section className="relative border-b bg-background">
        <div className="absolute inset-0 -z-10">
          <div className="absolute right-[-10rem] top-[-8rem] h-80 w-80 rounded-full bg-primary/10 blur-3xl" />
          <div className="absolute bottom-[-10rem] left-[-8rem] h-80 w-80 rounded-full bg-secondary/10 blur-3xl" />
        </div>

        <div className="mx-auto grid max-w-7xl gap-14 px-4 py-20 sm:px-6 sm:py-28 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:px-8 lg:py-32">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border bg-card px-3 py-1.5 text-sm font-medium text-muted-foreground shadow-sm">
              <Sparkles className="size-4 text-secondary" />
              Building technology for ambitious businesses
            </div>

            <h1 className="mt-6 max-w-4xl text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              We build digital products that{" "}
              <span className="text-primary">move businesses forward.</span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">
              We are a software development team focused on creating modern,
              scalable, secure, and meaningful digital experiences for
              businesses of all sizes.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/contact"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-primary px-6 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
              >
                Start a Project
                <ArrowRight className="size-4" />
              </Link>

              <Link
                href="/services"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border bg-background px-6 text-sm font-semibold transition hover:bg-muted"
              >
                Explore Services
                <ChevronRight className="size-4" />
              </Link>
            </div>
          </div>

          {/* Hero visual */}
          <div className="relative mx-auto w-full max-w-xl">
            <div className="relative rounded-3xl border bg-card p-5 shadow-2xl shadow-primary/5 sm:p-7">
              <div className="rounded-2xl border bg-muted/40 p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
                      Our Approach
                    </p>
                    <h2 className="mt-2 text-xl font-semibold">
                      Ideas into products
                    </h2>
                  </div>

                  <div className="flex size-11 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                    <Code2 className="size-5" />
                  </div>
                </div>

                <div className="mt-8 space-y-4">
                  {[
                    "Business-first thinking",
                    "Modern technology",
                    "Scalable architecture",
                    "Long-term partnership",
                  ].map((item, index) => (
                    <div
                      key={item}
                      className="flex items-center gap-3 rounded-xl border bg-background p-4"
                    >
                      <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-secondary/10 text-secondary">
                        <span className="text-xs font-bold">
                          0{index + 1}
                        </span>
                      </div>
                      <span className="text-sm font-medium">{item}</span>
                      <CheckCircle2 className="ml-auto size-4 text-secondary" />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="absolute -bottom-5 -left-5 hidden rounded-2xl border bg-card px-5 py-4 shadow-xl sm:block">
              <p className="text-xs text-muted-foreground">Focused on</p>
              <p className="mt-1 font-semibold">Quality & Innovation</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b bg-muted/30">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-y px-4 sm:px-6 md:grid-cols-4 md:divide-y-0 lg:px-8">
          {aboutStats.map((stat) => (
            <div
              key={stat.label}
              className="px-4 py-8 text-center sm:px-6 sm:py-10"
            >
              <div className="text-3xl font-bold tracking-tight sm:text-4xl">
                {stat.value}
              </div>
              <p className="mt-2 text-xs text-muted-foreground sm:text-sm">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Who We Are */}
      <section className="bg-background py-20 sm:py-24 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-secondary">
              Who We Are
            </p>

            <h2 className="mt-3 max-w-xl text-3xl font-bold tracking-tight sm:text-4xl">
              Technology should solve problems, not create more of them.
            </h2>
          </div>

          <div className="space-y-5 text-base leading-8 text-muted-foreground">
            <p>
              We are a technology-focused software development company helping
              organizations transform ideas into reliable digital products.
            </p>

            <p>
              Our team combines product thinking, thoughtful design, and
              modern engineering practices to create solutions that are easy
              to use today and ready to scale tomorrow.
            </p>

            <p>
              From an early-stage idea to a complex business platform, we work
              closely with our clients throughout the product lifecycle.
            </p>
          </div>
        </div>
      </section>

      {/* Mission / Vision */}
      <section className="bg-muted/40 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-secondary">
              Our Purpose
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              Built around meaningful outcomes
            </h2>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border bg-background p-7 sm:p-9">
              <div className="flex size-12 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <Code2 className="size-5" />
              </div>

              <h3 className="mt-6 text-2xl font-semibold">Our Mission</h3>

              <p className="mt-4 leading-7 text-muted-foreground">
                To help businesses use technology effectively by creating
                reliable, accessible, scalable, and thoughtfully engineered
                digital products.
              </p>
            </div>

            <div className="rounded-2xl border bg-primary p-7 text-primary-foreground shadow-xl shadow-primary/10 sm:p-9">
              <div className="flex size-12 items-center justify-center rounded-xl bg-white/10">
                <Sparkles className="size-5" />
              </div>

              <h3 className="mt-6 text-2xl font-semibold">Our Vision</h3>

              <p className="mt-4 leading-7 text-primary-foreground/75">
                To become a trusted technology partner for businesses that
                want to build, improve, and scale exceptional digital
                experiences.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-background py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-secondary">
              What We Believe
            </p>

            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              Principles behind our work
            </h2>

            <p className="mt-4 leading-7 text-muted-foreground">
              The way we work matters just as much as what we build.
            </p>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {aboutValues.map((value) => {
              const Icon = value.icon;

              return (
                <div
                  key={value.title}
                  className="group rounded-2xl border bg-card p-6 transition duration-300 hover:-translate-y-1 hover:border-secondary/50 hover:shadow-lg hover:shadow-primary/5"
                >
                  <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary transition group-hover:bg-primary group-hover:text-primary-foreground">
                    <Icon className="size-5" />
                  </div>

                  <h3 className="mt-5 text-lg font-semibold">
                    {value.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Expertise */}
      <section className="bg-muted/40 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-secondary">
                Our Expertise
              </p>

              <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                From ideas to scalable digital products
              </h2>
            </div>

            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
            >
              View all services
              <ArrowRight className="size-4" />
            </Link>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {aboutExpertise.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="group rounded-2xl border bg-background p-6 transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <Icon className="size-7 text-primary" />

                  <h3 className="mt-6 text-lg font-semibold">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-background py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-secondary">
              How We Work
            </p>

            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              A clear process from idea to launch
            </h2>
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {aboutProcess.map((item) => (
              <div
                key={item.step}
                className="relative rounded-2xl border bg-card p-6"
              >
                <span className="text-sm font-bold text-secondary">
                  {item.step}
                </span>

                <h3 className="mt-4 text-xl font-semibold">{item.title}</h3>

                <p className="mt-3 text-sm leading-6 text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="bg-muted/40 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-secondary">
              Industries
            </p>

            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              Technology across industries
            </h2>

            <p className="mt-4 leading-7 text-muted-foreground">
              We adapt our technology and product approach to the unique
              requirements of different industries.
            </p>
          </div>

          <div className="mx-auto mt-12 grid max-w-5xl grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {aboutIndustries.map((industry) => {
              const Icon = industry.icon;

              return (
                <div
                  key={industry.title}
                  className="flex items-center gap-3 rounded-xl border bg-background p-4 transition hover:-translate-y-0.5 hover:border-secondary/50"
                >
                  <Icon className="size-5 shrink-0 text-primary" />
                  <span className="text-sm font-medium">
                    {industry.title}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-primary">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute right-0 top-0 h-72 w-72 rounded-full bg-secondary blur-3xl" />
          <div className="absolute bottom-0 left-0 h-72 w-72 rounded-full bg-white blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-5xl px-4 py-20 text-center sm:px-6 sm:py-24 lg:px-8">
          <div className="mx-auto flex size-12 items-center justify-center rounded-xl bg-white/10 text-white">
            <MessageSquare className="size-5" />
          </div>

          <h2 className="mx-auto mt-6 max-w-3xl text-3xl font-bold tracking-tight text-primary-foreground sm:text-4xl lg:text-5xl">
            Have an idea? Let&apos;s build it together.
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-primary-foreground/75 sm:text-lg">
            Tell us what you are building, what you want to improve, or what
            challenge you are trying to solve.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-background px-6 text-sm font-semibold text-foreground transition hover:bg-background/90"
            >
              Start a Conversation
              <ArrowRight className="size-4" />
            </Link>

            <Link
              href="/services"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-primary-foreground/20 bg-primary-foreground/5 px-6 text-sm font-semibold text-primary-foreground transition hover:bg-primary-foreground/10"
            >
              Explore Services
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}