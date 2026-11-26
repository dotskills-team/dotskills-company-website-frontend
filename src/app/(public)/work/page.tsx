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
      {/* 3D animation styles */}
      <style>{`
        .ow-scene { perspective: 1400px; }
        .ow-stack {
          transform-style: preserve-3d;
          transform: rotateX(58deg) rotateZ(-38deg);
          animation: ow-sway 14s ease-in-out infinite;
        }
        .ow-layer {
          transform-style: preserve-3d;
          transform: translateZ(var(--z));
          animation: ow-float 6s ease-in-out infinite;
          animation-delay: var(--d);
        }
        .ow-shadow { transform: translateZ(-40px); }
        .ow-chip { animation: ow-chip 5s ease-in-out infinite; animation-delay: var(--d); }

        @keyframes ow-sway {
          0%, 100% { transform: rotateX(58deg) rotateZ(-38deg); }
          50%      { transform: rotateX(54deg) rotateZ(-30deg); }
        }
        @keyframes ow-float {
          0%, 100% { transform: translateZ(var(--z)); }
          50%      { transform: translateZ(calc(var(--z) + 22px)); }
        }
        @keyframes ow-chip {
          0%, 100% { transform: translateY(0); }
          50%      { transform: translateY(-8px); }
        }
        @media (prefers-reduced-motion: reduce) {
          .ow-stack, .ow-layer, .ow-chip { animation: none; }
        }
      `}</style>

      {/* Background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:64px_64px]" />
        <div className="absolute right-[-12rem] top-1/2 size-[34rem] -translate-y-1/2 rounded-full bg-secondary/10 blur-3xl" />
      </div>

      <div className="relative mx-auto flex min-h-[calc(100vh-4rem)] max-w-7xl items-center px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid w-full items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-10 lap:gap-12 desk:gap-16">
          {/* =====================================================
              LEFT CONTENT
          ===================================================== */}
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-white/70">
              <span className="size-1.5 rounded-full bg-secondary" />
              Our Work
            </div>

            <h1 className="mt-7 text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-[2.6rem] xl:text-5xl lap:text-6xl desk:text-7xl">
              Digital products
              <br />
              built for <span className="text-secondary">real business.</span>
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-8 text-white/60 sm:text-lg">
              Explore selected software, SaaS, web, and mobile products
              designed and developed to solve real business challenges and
              support long-term growth.
            </p>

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

            <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-sm text-white/50">
              <span>✓ Business-focused</span>
              <span>✓ Scalable architecture</span>
              <span>✓ Modern technology</span>
            </div>
          </div>

          {/* =====================================================
              RIGHT — 3D PRODUCT STACK
          ===================================================== */}
          <div
            className="relative mx-auto h-[340px] w-full max-w-[560px] sm:h-[440px] lg:h-[440px] lap:h-[480px] desk:h-[540px]"
            aria-hidden="true"
          >
            {/* Scene (scaled per breakpoint so it never overflows) */}
            <div className="ow-scene absolute left-1/2 top-[56%] size-[420px] -translate-x-1/2 -translate-y-1/2 scale-[0.62] sm:scale-[0.85] lg:scale-[0.78] lap:scale-[0.88] desk:top-1/2 desk:scale-100">
              <div className="ow-stack relative size-full">
                {/* Ground shadow */}
                <div className="ow-shadow absolute inset-6 rounded-3xl bg-black/40 blur-2xl" />

                {/* Layer 0 — Infrastructure */}
                <div
                  className="ow-layer absolute inset-0"
                  style={{ ["--z" as string]: "0px", ["--d" as string]: "0s" }}
                >
                  <div className="size-full rounded-3xl border border-white/15 bg-white/[0.06] p-6 backdrop-blur-sm">
                    <div className="grid size-full grid-cols-4 grid-rows-4 gap-3">
                      {Array.from({ length: 16 }).map((_, i) => (
                        <div
                          key={i}
                          className={`rounded-md border border-white/10 ${
                            i % 5 === 0 ? "bg-secondary/25" : "bg-white/[0.04]"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Layer 1 — API / Data */}
                <div
                  className="ow-layer absolute inset-0"
                  style={{ ["--z" as string]: "70px", ["--d" as string]: "0.6s" }}
                >
                  <div className="size-full rounded-3xl border border-white/20 bg-[#2b2c42]/80 p-7 backdrop-blur-sm">
                    <div className="space-y-3">
                      {[85, 60, 72, 45, 66].map((w, i) => (
                        <div key={i} className="flex items-center gap-3">
                          <div className="size-3 rounded-full bg-secondary/70" />
                          <div
                            className="h-3 rounded-full bg-white/15"
                            style={{ width: `${w}%` }}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Layer 2 — Mobile / Web UI */}
                <div
                  className="ow-layer absolute inset-0"
                  style={{ ["--z" as string]: "140px", ["--d" as string]: "1.2s" }}
                >
                  <div className="size-full rounded-3xl border border-white/25 bg-[#34355a]/85 p-6 backdrop-blur-sm">
                    <div className="grid size-full grid-cols-2 gap-4">
                      <div className="rounded-xl border border-white/15 bg-white/10" />
                      <div className="rounded-xl border border-secondary/40 bg-secondary/25" />
                      <div className="col-span-2 rounded-xl border border-white/15 bg-white/10" />
                    </div>
                  </div>
                </div>

                {/* Layer 3 — Dashboard (top) */}
                <div
                  className="ow-layer absolute inset-0"
                  style={{ ["--z" as string]: "210px", ["--d" as string]: "1.8s" }}
                >
                  <div className="flex size-full flex-col rounded-3xl border border-white/30 bg-[#f8f9fb] p-6 shadow-2xl">
                    <div className="flex items-center justify-between">
                      <div className="h-3 w-24 rounded-full bg-[#d7d9df]" />
                      <div className="size-5 rounded-full bg-secondary/25" />
                    </div>

                    <div className="mt-5 grid grid-cols-3 gap-3">
                      {["$48K", "1.2K", "24%"].map((v) => (
                        <div
                          key={v}
                          className="rounded-lg border border-border bg-white p-2.5"
                        >
                          <div className="h-1.5 w-8 rounded-full bg-[#e3e5ea]" />
                          <p className="mt-2 text-sm font-bold text-foreground">
                            {v}
                          </p>
                        </div>
                      ))}
                    </div>

                    <div className="mt-5 flex flex-1 items-end gap-2 rounded-lg border border-border bg-white p-3">
                      {[35, 52, 40, 66, 55, 78, 62, 90].map((h, i) => (
                        <div
                          key={i}
                          className={`flex-1 rounded-t-sm ${
                            i === 7 ? "bg-secondary" : "bg-secondary/25"
                          }`}
                          style={{ height: `${h}%` }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating tech chips (flat, sit on top of the 3D scene) */}
            <div
              className="ow-chip absolute left-0 top-[14%] rounded-lg border border-white/10 bg-[#292a3d]/90 px-3 py-2 text-xs font-medium text-white/80 shadow-xl backdrop-blur sm:left-2"
              style={{ ["--d" as string]: "0s" }}
            >
              Web App
            </div>
            <div
              className="ow-chip absolute right-0 top-[30%] rounded-lg border border-white/10 bg-[#292a3d]/90 px-3 py-2 text-xs font-medium text-white/80 shadow-xl backdrop-blur sm:right-2"
              style={{ ["--d" as string]: "1s" }}
            >
              Mobile
            </div>
            <div
              className="ow-chip absolute right-[6%] top-[6%] rounded-lg border border-white/10 bg-[#292a3d]/90 px-3 py-2 text-xs font-medium text-white/80 shadow-xl backdrop-blur"
              style={{ ["--d" as string]: "2s" }}
            >
              API
            </div>

            {/* Featured project card */}
            <div className="absolute bottom-0 left-0 rounded-xl border border-white/10 bg-[#292a3d] px-4 py-3 shadow-xl sm:px-5 sm:py-4">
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

          <h2 className="mx-auto mt-6 max-w-3xl text-3xl font-bold tracking-tight text-primary-foreground sm:text-4xl lg:text-[2.25rem] lap:text-[2.6rem] desk:text-5xl">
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