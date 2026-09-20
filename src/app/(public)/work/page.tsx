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

import { CaseStudiesSection } from "@/components/services/CaseStudiesSection";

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


<section
  className="relative min-h-[calc(100vh-4rem)] overflow-hidden border-b border-white/10"
  style={{ backgroundColor: "oklch(0.21 0.03 275)" }}
>
  {/* Background */}
  <div className="pointer-events-none absolute inset-0">
    <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:64px_64px]" />

    <div className="absolute right-[-12rem] top-1/2 size-[34rem] -translate-y-1/2 rounded-full bg-secondary/10 blur-3xl" />
  </div>

  <div className="relative mx-auto flex min-h-[calc(100vh-4rem)] max-w-7xl items-center px-4 py-16 sm:px-6 lg:px-8">
    <div className="grid w-full items-center gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">

      {/* =====================================================
          LEFT CONTENT
      ===================================================== */}
      <div className="max-w-3xl">

        {/* Label */}
        <div className="inline-flex items-center gap-2 border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-white/70">
          <span className="size-1.5 rounded-full bg-secondary" />
          Our Work
        </div>

        {/* Heading */}
        <h1 className="mt-7 text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-7xl">
          Digital products
          <br />
          built for{" "}
          <span className="text-secondary">
            real business.
          </span>
        </h1>

        {/* Description */}
        <p className="mt-7 max-w-2xl text-base leading-8 text-white/60 sm:text-lg">
          Explore selected software, SaaS, web, and mobile products
          designed and developed to solve real business challenges
          and support long-term growth.
        </p>

        {/* Buttons */}
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/contact"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-secondary px-7 text-sm font-semibold text-secondary-foreground transition-colors hover:bg-secondary/90"
          >
            Start Your Project
            <ArrowRight className="size-4" />
          </Link>

          <Link
            href="/services"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-7 text-sm font-semibold text-white transition-colors hover:bg-white/[0.08]"
          >
            Explore Services
            <ChevronRight className="size-4" />
          </Link>
        </div>

        {/* Trust Points */}
        <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-sm text-white/50">
          <span>✓ Business-focused</span>
          <span>✓ Scalable architecture</span>
          <span>✓ Modern technology</span>
        </div>
      </div>

      {/* =====================================================
          RIGHT — DIGITAL DASHBOARD
      ===================================================== */}
      <div className="relative">

        {/* Dashboard Window */}
        <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#f8f9fb] shadow-2xl">

          {/* Browser / App Header */}
          <div className="flex h-10 items-center gap-2 border-b border-border bg-white px-4">
            <span className="size-2.5 rounded-full bg-[#d7d9df]" />
            <span className="size-2.5 rounded-full bg-[#d7d9df]" />
            <span className="size-2.5 rounded-full bg-[#d7d9df]" />

            <div className="ml-4 flex h-6 flex-1 items-center rounded-md bg-[#f1f2f5] px-3">
              <span className="text-[8px] text-muted-foreground">
                dashboard.business.com
              </span>
            </div>
          </div>

          {/* Dashboard */}
          <div className="grid grid-cols-[68px_1fr]">

            {/* ===============================================
                SIDEBAR
            =============================================== */}
            <aside className="hidden border-r border-border bg-white p-3 sm:block">

              {/* Logo */}
              <div className="flex size-9 items-center justify-center rounded-lg bg-secondary text-secondary-foreground">
                <span className="text-xs font-bold">
                  DS
                </span>
              </div>

              {/* Navigation */}
              <div className="mt-7 space-y-2">

                <div className="flex h-9 items-center justify-center rounded-lg bg-secondary/10">
                  <div className="size-4 rounded bg-secondary/70" />
                </div>

                <div className="flex h-9 items-center justify-center rounded-lg">
                  <div className="size-4 rounded bg-muted" />
                </div>

                <div className="flex h-9 items-center justify-center rounded-lg">
                  <div className="size-4 rounded bg-muted" />
                </div>

                <div className="flex h-9 items-center justify-center rounded-lg">
                  <div className="size-4 rounded bg-muted" />
                </div>

                <div className="flex h-9 items-center justify-center rounded-lg">
                  <div className="size-4 rounded bg-muted" />
                </div>

              </div>

              {/* Bottom */}
              <div className="mt-16 flex h-9 items-center justify-center rounded-lg">
                <div className="size-4 rounded bg-muted" />
              </div>
            </aside>

            {/* ===============================================
                MAIN CONTENT
            =============================================== */}
            <main className="min-w-0 bg-[#f8f9fb] p-4 sm:p-5">

              {/* Dashboard Header */}
              <div className="flex items-center justify-between">

                <div>
                  <p className="text-[8px] font-medium uppercase tracking-wider text-muted-foreground">
                    Overview
                  </p>

                  <h3 className="mt-1 text-sm font-bold text-foreground sm:text-base">
                    Business Dashboard
                  </h3>
                </div>

                <div className="flex items-center gap-2">
                  <div className="hidden h-7 w-16 rounded-md border border-border bg-white sm:block" />

                  <div className="flex size-7 items-center justify-center rounded-full bg-secondary/15">
                    <div className="size-2 rounded-full bg-secondary" />
                  </div>
                </div>
              </div>

              {/* ============================================
                  KPI CARDS
              ============================================ */}
              <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">

                {[
                  ["Revenue", "$48.2K", "+12.5%"],
                  ["Orders", "1,284", "+8.2%"],
                  ["Customers", "3,842", "+15.4%"],
                  ["Growth", "24.8%", "+4.6%"],
                ].map(([label, value, growth]) => (
                  <div
                    key={label}
                    className="rounded-lg border border-border bg-white p-3"
                  >
                    <p className="text-[8px] font-medium text-muted-foreground">
                      {label}
                    </p>

                    <p className="mt-1 text-sm font-bold text-foreground">
                      {value}
                    </p>

                    <p className="mt-1 text-[8px] font-medium text-secondary">
                      {growth}
                    </p>
                  </div>
                ))}
              </div>

              {/* ============================================
                  CHART + ACTIVITY
              ============================================ */}
              <div className="mt-3 grid gap-3 lg:grid-cols-[1.5fr_0.8fr]">

                {/* Revenue Chart */}
                <div className="rounded-lg border border-border bg-white p-4">

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[8px] text-muted-foreground">
                        Revenue Overview
                      </p>

                      <p className="mt-1 text-sm font-bold text-foreground">
                        $48,240
                      </p>
                    </div>

                    <div className="rounded-md bg-secondary/10 px-2 py-1 text-[8px] font-medium text-secondary">
                      This Year
                    </div>
                  </div>

                  {/* Chart */}
                  <div className="relative mt-5 h-28">

                    {/* Grid */}
                    <div className="absolute inset-0 flex flex-col justify-between">
                      <div className="border-t border-dashed border-border" />
                      <div className="border-t border-dashed border-border" />
                      <div className="border-t border-dashed border-border" />
                      <div className="border-t border-dashed border-border" />
                    </div>

                    {/* Bars */}
                    <div className="absolute inset-0 flex items-end gap-1.5 px-1">
                      {[
                        32,
                        48,
                        38,
                        62,
                        52,
                        74,
                        58,
                        82,
                        68,
                        88,
                        76,
                        94,
                      ].map((height, index) => (
                        <div
                          key={index}
                          className="flex h-full flex-1 items-end"
                        >
                          <div
                            className={`w-full rounded-t-sm ${
                              index === 11
                                ? "bg-secondary"
                                : "bg-secondary/20"
                            }`}
                            style={{
                              height: `${height}%`,
                            }}
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Months */}
                  <div className="mt-2 flex justify-between text-[7px] text-muted-foreground">
                    <span>Jan</span>
                    <span>Mar</span>
                    <span>May</span>
                    <span>Jul</span>
                    <span>Sep</span>
                    <span>Nov</span>
                  </div>
                </div>

                {/* Activity */}
                <div className="rounded-lg border border-border bg-white p-4">

                  <div className="flex items-center justify-between">
                    <p className="text-[8px] font-semibold text-foreground">
                      Recent Activity
                    </p>

                    <span className="text-[7px] text-secondary">
                      View all
                    </span>
                  </div>

                  <div className="mt-4 space-y-3">

                    {[
                      ["New order", "$1,240"],
                      ["Payment received", "$840"],
                      ["New customer", "Added"],
                      ["Order completed", "$620"],
                    ].map(([title, value]) => (
                      <div
                        key={title}
                        className="flex items-center gap-2"
                      >
                        <div className="flex size-6 shrink-0 items-center justify-center rounded-full bg-secondary/10">
                          <div className="size-1.5 rounded-full bg-secondary" />
                        </div>

                        <div className="min-w-0 flex-1">
                          <p className="truncate text-[8px] font-medium text-foreground">
                            {title}
                          </p>

                          <p className="text-[7px] text-muted-foreground">
                            Today
                          </p>
                        </div>

                        <span className="text-[8px] font-semibold text-foreground">
                          {value}
                        </span>
                      </div>
                    ))}

                  </div>
                </div>
              </div>

              {/* ============================================
                  BOTTOM SECTION
              ============================================ */}
              <div className="mt-3 grid grid-cols-3 gap-2">

                {[
                  ["Active Users", "2,481"],
                  ["Conversion", "68.4%"],
                  ["Transactions", "8,924"],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="rounded-lg border border-border bg-white px-3 py-3"
                  >
                    <p className="text-[7px] text-muted-foreground">
                      {label}
                    </p>

                    <p className="mt-1 text-xs font-bold text-foreground">
                      {value}
                    </p>

                    <div className="mt-2 h-1 overflow-hidden rounded-full bg-muted">
                      <div className="h-full w-3/4 rounded-full bg-secondary" />
                    </div>
                  </div>
                ))}

              </div>
            </main>
          </div>
        </div>

        {/* Floating Project Info */}
        <div className="absolute -bottom-6 -left-6 rounded-xl border border-white/10 bg-[#292a3d] px-5 py-4 shadow-xl">
          <p className="text-[10px] font-medium text-white/50">
            Featured Project
          </p>

          <p className="mt-1 text-sm font-semibold text-white">
            Business Management
          </p>

          <p className="mt-1 text-[10px] text-white/50">
            SaaS · Analytics · Operations
          </p>
        </div>
      </div>
    </div>
  </div>
</section>










      {/* =========================================================
          PROJECTS
      ========================================================= */}

      <CaseStudiesSection />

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