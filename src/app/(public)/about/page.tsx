import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronRight,
  Code2,
  LayoutGrid,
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
import { OurTeam } from "@/components/sections/aboutUs/OurTeam"
import WhatWeValue from "@/components/sections/aboutUs/WhatWeValue";
import AboutHero from "@/components/about/about-hero";

export const metadata: Metadata = {
  title: "About Us | Your Company",
  description: "Learn about our software development company, our expertise, values, development approach, and commitment to building scalable digital products.",
};

export default function AboutPage() {
  return (
    <main className="overflow-hidden">
      {/* Hero */}
      <AboutHero />
      <OurTeam />
      <WhatWeValue />
      {/* ========================================================= VALUES ========================================================= */}
      <section className="relative overflow-hidden bg-background py-14 sm:py-12 lg:py-7 lap:py-10 desk:py-14 lap:py-16 desk:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.28em] text-secondary">
                What We Believe
              </p>

              <h2 className="mt-5 max-w-xl text-4xl font-bold leading-[0.95] tracking-[-0.045em] sm:text-5xl lg:text-[2.6rem] lap:text-[3.1rem] desk:text-6xl">
                Principles that
                <span className="block text-muted-foreground">
                  shape everything.
                </span>
              </h2>
            </div>

            <p className="max-w-xl text-base leading-7 text-muted-foreground lg:ml-auto lg:text-[15px] lap:text-base desk:text-lg">
              Great products are not only defined by what they do. They are defined
              by the thinking, discipline, and values behind every decision.
            </p>
          </div>

          {/* Values */}
          <div className="mt-20 border-t border-border">
            {aboutValues.map((value, index) => {
              const Icon = value.icon;

              return (
                <div
                  key={value.title}
                  className="group relative border-b border-border"
                >
                  <div className="grid min-h-[190px] lg:min-h-[140px] desk:min-h-[190px] items-center gap-8 py-10 transition-all duration-500 lg:grid-cols-[120px_1fr_auto] lg:py-7 lap:py-9 desk:py-12">
                    {/* Number */}
                    <div className="relative">
                      <span className="text-6xl font-bold tracking-[-0.06em] text-muted-foreground/20 transition-all duration-500 group-hover:text-secondary/20 sm:text-7xl">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>

                    {/* Content */}
                    <div className="flex items-start gap-5">
                      <div className="mt-1 hidden size-12 shrink-0 items-center justify-center rounded-full border border-border transition-all duration-500 group-hover:border-secondary group-hover:bg-secondary group-hover:text-secondary-foreground sm:flex">
                        <Icon className="size-5" />
                      </div>

                      <div>
                        <h3 className="text-2xl font-semibold tracking-[-0.025em] transition-transform duration-500 group-hover:translate-x-2 sm:text-3xl lg:text-[1.9rem] lap:text-[2.1rem] desk:text-4xl">
                          {value.title}
                        </h3>

                        <p className="mt-4 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
                          {value.description}
                        </p>
                      </div>
                    </div>

                    {/* Arrow */}
                    <div className="flex size-14 shrink-0 items-center justify-center rounded-full border border-border transition-all duration-500 group-hover:-rotate-45 group-hover:border-secondary group-hover:bg-secondary group-hover:text-secondary-foreground">
                      <ArrowRight className="size-5" />
                    </div>
                  </div>

                  {/* Hover accent */}
                  <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-secondary transition-all duration-700 group-hover:w-full" />
                </div>
              );
            })}
          </div>
        </div>
      </section>
      {/* ========================================================= EXPERTISE ========================================================= */}
      <section className="relative overflow-hidden bg-muted/30 py-14 sm:py-22 lg:py-7 lap:py-10 desk:py-14 lap:py-16 desk:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-[0.28em] text-secondary">
                Our Expertise
              </p>

              <h2 className="mt-5 text-4xl font-bold leading-[0.95] tracking-[-0.05em] sm:text-5xl lg:text-[2.25rem] lap:text-[2.6rem] desk:text-5xl lap:text-6xl desk:text-7xl">
                We turn complex ideas
                <span className="block text-muted-foreground">
                  into simple products.
                </span>
              </h2>
            </div>

            <Link
              href="/services"
              className="group inline-flex w-fit items-center gap-3 border-b border-foreground pb-2 text-sm font-semibold"
            >
              Explore our capabilities
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
          </div>

          {/* Bento Expertise */}
          <div className="mt-20 grid gap-4 lg:grid-cols-12">
            {aboutExpertise.map((item, index) => {
              const Icon = item.icon;

              const isLarge = index === 0;
              const isWide = index === 3;

              return (
                <div
                  key={item.title}
                  className={`
              group relative overflow-hidden rounded-[2rem] border border-border
              bg-background p-7 transition-all duration-500
              hover:-translate-y-1 hover:border-secondary/40
              hover:shadow-2xl hover:shadow-secondary/5
              sm:p-9
              ${isLarge
                      ? "min-h-[380px] lg:min-h-[300px] desk:min-h-[380px] lg:col-span-7"
                      : isWide
                        ? "min-h-[280px] lg:min-h-[230px] desk:min-h-[280px] lg:col-span-7"
                        : "min-h-[280px] lg:min-h-[230px] desk:min-h-[280px] lg:col-span-5"
                    }
            `}
                >
                  {/* Background number */}
                  <span className="pointer-events-none absolute -right-4 -top-10 text-[160px] font-black leading-none tracking-[-0.08em] text-muted-foreground/[0.045] transition-transform duration-700 group-hover:scale-110">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  {/* Icon */}
                  <div className="relative flex size-14 items-center justify-center rounded-2xl bg-secondary/10 text-secondary transition-all duration-500 group-hover:scale-110 group-hover:bg-secondary group-hover:text-secondary-foreground">
                    <Icon className="size-6" />
                  </div>

                  {/* Content */}
                  <div className="relative mt-14 max-w-xl">
                    <h3
                      className={`
                  font-semibold tracking-[-0.035em]
                  ${isLarge ? "text-3xl sm:text-4xl" : "text-2xl sm:text-3xl"}
                `}
                    >
                      {item.title}
                    </h3>

                    <p className="mt-4 max-w-lg text-sm leading-7 text-muted-foreground sm:text-base">
                      {item.description}
                    </p>
                  </div>

                  {/* Bottom arrow */}
                  <div className="absolute bottom-7 right-7 flex size-11 items-center justify-center rounded-full border border-border transition-all duration-500 group-hover:-rotate-45 group-hover:border-secondary group-hover:bg-secondary group-hover:text-secondary-foreground">
                    <ArrowUpRight className="size-4" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
      {/* ========================================================= PROCESS ========================================================= */}
      <section className="relative overflow-hidden bg-background py-14 sm:py-22 lg:py-7 lap:py-10 desk:py-14 lap:py-16 desk:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="grid gap-10 lg:grid-cols-[1fr_0.8fr] lg:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.28em] text-secondary">
                How We Work
              </p>

              <h2 className="mt-5 max-w-3xl text-4xl font-bold leading-[0.95] tracking-[-0.05em] sm:text-5xl lg:text-[2.25rem] lap:text-[2.6rem] desk:text-5xl lap:text-6xl desk:text-7xl">
                A better process
                <span className="block text-muted-foreground">
                  creates better products.
                </span>
              </h2>
            </div>

            <p className="max-w-md text-base leading-7 text-muted-foreground lg:ml-auto lg:text-[15px] lap:text-base desk:text-lg">
              From the first conversation to the final launch, we keep the process
              focused, transparent, and intentional.
            </p>
          </div>

          {/* Timeline */}
          <div className="relative mt-24">
            {/* Desktop line */}
            <div className="absolute left-[42px] top-0 hidden h-full w-px bg-border lg:block" />

            <div className="space-y-0">
              {aboutProcess.map((item, index) => (
                <div
                  key={item.step}
                  className="group relative border-b border-border py-10 lg:py-7 lap:py-10 desk:py-14"
                >
                  <div className="grid gap-8 lg:grid-cols-[86px_280px_1fr_auto] lg:items-center">
                    {/* Step */}
                    <div className="relative z-10 flex size-[86px] items-center justify-center rounded-full border border-border bg-background transition-all duration-500 group-hover:border-secondary group-hover:bg-secondary group-hover:text-secondary-foreground">
                      <span className="text-sm font-bold tracking-wider">
                        {item.step}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-2xl font-semibold tracking-[-0.03em] transition-transform duration-500 group-hover:translate-x-2 sm:text-3xl">
                      {item.title}
                    </h3>

                    {/* Description */}
                    <p className="max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
                      {item.description}
                    </p>

                    {/* Arrow */}
                    <div className="flex size-12 items-center justify-center rounded-full border border-border transition-all duration-500 group-hover:-rotate-45 group-hover:border-secondary group-hover:bg-secondary group-hover:text-secondary-foreground">
                      <ArrowUpRight className="size-5" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      {/* ========================================================= EXPERTISE ========================================================= */}
    </main>
  );
}