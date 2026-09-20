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

export const metadata: Metadata = {
  title: "About Us | Your Company",
  description:
    "Learn about our software development company, our expertise, values, development approach, and commitment to building scalable digital products.",
};

export default function AboutPage() {
  return (
    <main className="overflow-hidden">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border bg-background">
  {/* =========================================================
      BACKGROUND
  ========================================================== */}
  <div className="pointer-events-none absolute inset-0">
    {/* Grid */}
    <div
      className="absolute inset-0 opacity-[0.035]"
      style={{
        backgroundImage:
          "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)",
        backgroundSize: "72px 72px",
      }}
    />

    {/* Glows */}
    <div className="absolute -right-32 -top-32 size-[420px] rounded-full bg-primary/10 blur-3xl" />
    <div className="absolute -bottom-40 -left-32 size-[420px] rounded-full bg-secondary/10 blur-3xl" />
  </div>

  <div className="relative mx-auto grid max-w-7xl gap-16 px-4 py-24 sm:px-6 sm:py-32 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:px-8 lg:py-36">
    {/* =====================================================
        CONTENT
    ====================================================== */}
    <div>
      {/* Eyebrow */}
      <div className="flex items-center gap-4">
        <span className="h-px w-10 bg-secondary" />

        <p className="text-xs font-bold uppercase tracking-[0.28em] text-secondary">
          Digital Product Studio
        </p>
      </div>

      {/* Heading */}
      <h1 className="mt-7 max-w-4xl text-5xl font-bold leading-[0.9] tracking-[-0.055em] sm:text-6xl lg:text-7xl xl:text-8xl">
        We build
        <span className="block text-muted-foreground">
          digital products
        </span>
        <span className="block">
          that move
          <span className="text-primary"> businesses.</span>
        </span>
      </h1>

      {/* Description */}
      <p className="mt-8 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg">
        We combine strategy, design, engineering, and technology to create
        scalable digital products that solve real business problems.
      </p>

      {/* Actions */}
      <div className="mt-9 flex flex-col gap-3 sm:flex-row">
        <Link
          href="/contact"
          className="group inline-flex h-12 items-center justify-center gap-3 rounded-full bg-primary px-7 text-sm font-semibold text-primary-foreground transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/20"
        >
          Start a Project

          <span className="flex size-7 items-center justify-center rounded-full bg-primary-foreground/10">
            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
          </span>
        </Link>

        <Link
          href="/services"
          className="group inline-flex h-12 items-center justify-center gap-2 rounded-full border border-border bg-background px-7 text-sm font-semibold transition-all duration-300 hover:-translate-y-1 hover:border-secondary hover:text-secondary"
        >
          Explore Services

          <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
        </Link>
      </div>

      {/* Small credibility line */}
      <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs font-medium text-muted-foreground">
        <span className="flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-secondary" />
          Business-first
        </span>

        <span className="flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-secondary" />
          Scalable by design
        </span>

        <span className="flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-secondary" />
          Built for growth
        </span>
      </div>
    </div>

    {/* =====================================================
        HERO VISUAL
    ====================================================== */}
    <div className="relative mx-auto w-full max-w-2xl lg:pl-8">
      {/* Main visual area */}
      <div className="relative aspect-square">
        {/* Outer Ring */}
        <div className="absolute inset-[7%] rounded-full border border-border" />

        {/* Secondary Ring */}
        <div className="absolute inset-[18%] rounded-full border border-dashed border-border" />

        {/* Rotating-style decorative ring */}
        <div className="absolute inset-[28%] rounded-full border border-secondary/20" />

        {/* =================================================
            CONNECTING LINES
        ================================================== */}

        {/* Horizontal */}
        <div className="absolute left-[15%] right-[15%] top-1/2 h-px bg-border" />

        {/* Vertical */}
        <div className="absolute bottom-[15%] left-1/2 top-[15%] w-px bg-border" />

        {/* Diagonal 1 */}
        <div className="absolute left-[27%] top-[27%] h-px w-[46%] rotate-45 bg-border" />

        {/* Diagonal 2 */}
        <div className="absolute left-[27%] top-[73%] h-px w-[46%] -rotate-45 bg-border" />

        {/* =================================================
            CENTRAL PRODUCT NODE
        ================================================== */}
        <div className="absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2">
          <div className="relative flex size-36 items-center justify-center rounded-full border border-secondary/30 bg-background shadow-2xl shadow-secondary/10 sm:size-44">
            {/* Glow */}
            <div className="absolute inset-3 rounded-full bg-secondary/5 blur-xl" />

            {/* Inner */}
            <div className="relative flex size-24 flex-col items-center justify-center rounded-full border border-border bg-card shadow-sm sm:size-28">
              <Code2 className="size-6 text-secondary" />

              <span className="mt-2 text-xs font-bold uppercase tracking-[0.16em]">
                Product
              </span>
            </div>
          </div>
        </div>

        {/* =================================================
            TOP NODE — STRATEGY
        ================================================== */}
        <div className="absolute left-1/2 top-[2%] z-10 -translate-x-1/2">
          <div className="group rounded-2xl border border-border bg-card px-5 py-4 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-secondary/40">
            <div className="flex items-center gap-3">
              <div className="flex size-9 items-center justify-center rounded-xl bg-secondary/10 text-secondary">
                <Sparkles className="size-4" />
              </div>

              <div>
                <p className="text-xs text-muted-foreground">
                  01
                </p>

                <p className="text-sm font-semibold">
                  Strategy
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* =================================================
            RIGHT NODE — ENGINEERING
        ================================================== */}
        <div className="absolute right-[1%] top-1/2 z-10 -translate-y-1/2">
          <div className="group rounded-2xl border border-border bg-card px-5 py-4 shadow-lg transition-all duration-300 hover:translate-x-1 hover:border-primary/40">
            <div className="flex items-center gap-3">
              <div className="flex size-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Code2 className="size-4" />
              </div>

              <div>
                <p className="text-xs text-muted-foreground">
                  02
                </p>

                <p className="text-sm font-semibold">
                  Engineering
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* =================================================
            BOTTOM NODE — SCALE
        ================================================== */}
        <div className="absolute bottom-[2%] left-1/2 z-10 -translate-x-1/2">
          <div className="group rounded-2xl border border-border bg-card px-5 py-4 shadow-lg transition-all duration-300 hover:translate-y-1 hover:border-secondary/40">
            <div className="flex items-center gap-3">
              <div className="flex size-9 items-center justify-center rounded-xl bg-secondary/10 text-secondary">
                <ArrowUpRight className="size-4" />
              </div>

              <div>
                <p className="text-xs text-muted-foreground">
                  03
                </p>

                <p className="text-sm font-semibold">
                  Scale
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* =================================================
            LEFT NODE — DESIGN
        ================================================== */}
        <div className="absolute left-[1%] top-1/2 z-10 -translate-y-1/2">
          <div className="group rounded-2xl border border-border bg-card px-5 py-4 shadow-lg transition-all duration-300 hover:-translate-x-1 hover:border-primary/40">
            <div className="flex items-center gap-3">
              <div className="flex size-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <LayoutGrid className="size-4" />
              </div>

              <div>
                <p className="text-xs text-muted-foreground">
                  04
                </p>

                <p className="text-sm font-semibold">
                  Design
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* =================================================
            FLOATING STATUS
        ================================================== */}
        <div className="absolute bottom-[17%] right-[8%] z-20 hidden sm:block">
          <div className="flex items-center gap-3 rounded-2xl border border-border bg-card px-4 py-3 shadow-xl">
            <div className="relative flex size-8 items-center justify-center rounded-full bg-secondary/10 text-secondary">
              <span className="absolute size-2 animate-ping rounded-full bg-secondary/60" />
              <span className="relative size-2 rounded-full bg-secondary" />
            </div>

            <div>
              <p className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
                System Status
              </p>

              <p className="text-xs font-semibold">
                Built for growth
              </p>
            </div>
          </div>
        </div>

        {/* =================================================
            SMALL DECORATIVE DOTS
        ================================================== */}
        <div className="absolute left-[18%] top-[18%] size-2 rounded-full bg-secondary" />
        <div className="absolute right-[18%] top-[18%] size-2 rounded-full bg-primary" />
        <div className="absolute bottom-[18%] left-[18%] size-2 rounded-full bg-primary" />
        <div className="absolute bottom-[18%] right-[18%] size-2 rounded-full bg-secondary" />
      </div>

      {/* Bottom Caption */}
      <div className="mt-4 flex items-center justify-between border-t border-border pt-4 text-xs text-muted-foreground">
        <span>From idea to scalable product</span>

        <span className="font-medium">
          DotSkills
        </span>
      </div>
    </div>
  </div>
</section>
      <OurTeam />

      <WhatWeValue />


{/* =========================================================
    VALUES
========================================================= */}
<section className="relative overflow-hidden bg-background py-24 sm:py-32 lg:py-40">
  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    {/* Header */}
    <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.28em] text-secondary">
          What We Believe
        </p>

        <h2 className="mt-5 max-w-xl text-4xl font-bold leading-[0.95] tracking-[-0.045em] sm:text-5xl lg:text-6xl">
          Principles that
          <span className="block text-muted-foreground">
            shape everything.
          </span>
        </h2>
      </div>

      <p className="max-w-xl text-base leading-7 text-muted-foreground lg:ml-auto lg:text-lg">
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
            <div className="grid min-h-[190px] items-center gap-8 py-10 transition-all duration-500 lg:grid-cols-[120px_1fr_auto] lg:py-12">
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
                  <h3 className="text-2xl font-semibold tracking-[-0.025em] transition-transform duration-500 group-hover:translate-x-2 sm:text-3xl lg:text-4xl">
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


{/* =========================================================
    EXPERTISE
========================================================= */}
<section className="relative overflow-hidden bg-muted/30 py-24 sm:py-32 lg:py-40">
  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    {/* Header */}
    <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
      <div className="max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-[0.28em] text-secondary">
          Our Expertise
        </p>

        <h2 className="mt-5 text-4xl font-bold leading-[0.95] tracking-[-0.05em] sm:text-5xl lg:text-7xl">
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
              ${
                isLarge
                  ? "min-h-[380px] lg:col-span-7"
                  : isWide
                    ? "min-h-[280px] lg:col-span-7"
                    : "min-h-[280px] lg:col-span-5"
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


{/* =========================================================
    PROCESS
========================================================= */}
<section className="relative overflow-hidden bg-background py-24 sm:py-32 lg:py-40">
  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    {/* Header */}
    <div className="grid gap-10 lg:grid-cols-[1fr_0.8fr] lg:items-end">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.28em] text-secondary">
          How We Work
        </p>

        <h2 className="mt-5 max-w-3xl text-4xl font-bold leading-[0.95] tracking-[-0.05em] sm:text-5xl lg:text-7xl">
          A better process
          <span className="block text-muted-foreground">
            creates better products.
          </span>
        </h2>
      </div>

      <p className="max-w-md text-base leading-7 text-muted-foreground lg:ml-auto lg:text-lg">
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
            className="group relative border-b border-border py-10 lg:py-14"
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
    </main>
  );
}