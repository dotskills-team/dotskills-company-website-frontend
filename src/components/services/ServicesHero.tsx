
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
    <section className="relative isolate overflow-hidden bg-primary py-16 text-primary-foreground sm:py-20 lg:py-16 lap:py-20 desk:py-28">
      {/* =========================================================
          AMBIENT BACKGROUND
      ========================================================= */}

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Main glow */}
        <div className="absolute left-1/2 top-[-220px] h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-secondary/15 blur-[130px]" />

        {/* Bottom left glow */}
        <div className="absolute -bottom-40 -left-40 h-[420px] w-[420px] rounded-full bg-secondary/10 blur-[110px]" />

        {/* Right glow */}
        <div className="absolute right-[-180px] top-1/3 h-[420px] w-[420px] rounded-full bg-blue-400/10 blur-[120px]" />
      </div>

      {/* =========================================================
          FUTURISTIC GRID
      ========================================================= */}

      <div className="pointer-events-none absolute inset-0 opacity-[0.055]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(to right, currentColor 1px, transparent 1px),
              linear-gradient(to bottom, currentColor 1px, transparent 1px)
            `,
            backgroundSize: "56px 56px",
          }}
        />
      </div>

      {/* =========================================================
          NEURAL CONNECTION LINES
      ========================================================= */}

      <div className="pointer-events-none absolute inset-0 hidden opacity-20 lg:block">
        <div className="absolute left-[8%] top-[22%] h-px w-[180px] rotate-[18deg] bg-gradient-to-r from-transparent via-secondary to-transparent" />

        <div className="absolute right-[8%] top-[28%] h-px w-[220px] -rotate-[22deg] bg-gradient-to-r from-transparent via-secondary to-transparent" />

        <div className="absolute bottom-[18%] right-[18%] h-px w-[160px] rotate-[15deg] bg-gradient-to-r from-transparent via-blue-300 to-transparent" />
      </div>

      {/* =========================================================
          MAIN CONTAINER
      ========================================================= */}

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.02fr_0.98fr] lg:gap-10 lap:gap-12 desk:gap-16 lg:px-8">
        {/* =======================================================
            LEFT CONTENT
        ======================================================= */}

        <div className="relative z-10">
          {/* Badge */}
          <div className="mb-6 inline-flex max-w-full items-center gap-2 rounded-full border border-white/10 bg-white/[0.055] px-3 py-1.5 text-xs text-white/70 shadow-lg backdrop-blur-md sm:text-sm">
            <span className="relative flex size-2 shrink-0">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-secondary opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-secondary" />
            </span>

            <Sparkles className="size-3.5 shrink-0 text-secondary sm:size-4" />

            <span className="truncate">
              Digital engineering for modern businesses
            </span>
          </div>

          {/* Heading */}
          <h1 className="max-w-3xl text-4xl font-semibold leading-[1.08] tracking-[-0.03em] sm:text-5xl lg:text-[2.6rem] xl:text-5xl lap:text-6xl desk:text-7xl">
            Digital Solutions{" "}
            <span className="bg-gradient-to-r from-white via-white to-white/55 bg-clip-text text-transparent">
              Built for
            </span>{" "}
            Modern Businesses
          </h1>

          {/* Description */}
          <p className="mt-6 max-w-2xl text-sm leading-6 text-white/60 sm:text-base sm:leading-7 lg:text-[15px] lap:text-base desk:text-lg">
            From custom software to AI-powered solutions, we help businesses
            build scalable, secure and high-performance digital products.
          </p>

          {/* CTA */}
          <div className="mt-8 flex flex-col gap-3 sm:mt-9 sm:flex-row">
            <Link
              href="/contact"
              className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-secondary px-5 py-3 text-sm font-semibold text-secondary-foreground shadow-[0_0_30px_rgba(255,255,255,0.08)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_35px_rgba(255,255,255,0.12)] sm:text-base"
            >
              Start a Project

              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>

            <Link
              href="#services"
              className="inline-flex min-h-12 items-center justify-center rounded-xl border border-white/15 bg-white/[0.03] px-5 py-3 text-sm font-semibold text-white/80 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-white/25 hover:bg-white/[0.07] sm:text-base"
            >
              Explore Services
            </Link>
          </div>

          {/* Trust indicators */}
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-[11px] text-white/35 sm:text-xs">
            <span className="flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-secondary" />
              Scalable Architecture
            </span>

            <span className="flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-secondary" />
              AI-Ready Solutions
            </span>

            <span className="flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-secondary" />
              Cloud Native
            </span>
          </div>
        </div>

        {/* =======================================================
            RIGHT 3D AI INTERFACE
        ======================================================= */}

        <div className="relative z-10 mx-auto flex w-full max-w-xl items-center justify-center py-8 sm:py-10 lg:min-h-[440px] lap:min-h-[500px] desk:min-h-[560px] lg:py-0">
          {/* Main ambient glow */}
          <div className="pointer-events-none absolute left-1/2 top-1/2 size-[280px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-secondary/10 blur-[90px] sm:size-[380px]" />

          {/* 3D scene */}
          <div
            className="relative h-[390px] w-full max-w-[520px] sm:h-[470px]"
            style={{
              perspective: "1200px",
            }}
          >
            {/* ===================================================
                OUTER ROTATING RING
            =================================================== */}

            <div
              className="services-hero-rotate absolute left-1/2 top-1/2 size-[280px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.08] sm:size-[360px]"
              style={{
                transformStyle: "preserve-3d",
              }}
            >
              <div className="absolute left-1/2 top-0 size-2 -translate-x-1/2 rounded-full bg-secondary shadow-[0_0_20px_currentColor]" />

              <div className="absolute bottom-0 left-1/2 size-1.5 -translate-x-1/2 rounded-full bg-white/40" />

              <div className="absolute left-0 top-1/2 size-1.5 -translate-y-1/2 rounded-full bg-white/20" />

              <div className="absolute right-0 top-1/2 size-1.5 -translate-y-1/2 rounded-full bg-secondary/50" />
            </div>

            {/* ===================================================
                TILTED ORBIT
            =================================================== */}

            <div
              className="services-hero-orbit absolute left-1/2 top-1/2 size-[230px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-secondary/20"
              style={{
                transformStyle: "preserve-3d",
              }}
            >
              <span className="absolute -right-1 top-1/2 size-2.5 -translate-y-1/2 rounded-full bg-secondary shadow-[0_0_18px_currentColor]" />

              <span className="absolute -left-1 top-1/2 size-1.5 -translate-y-1/2 rounded-full bg-secondary/40" />
            </div>

            {/* ===================================================
                SECOND ORBIT
            =================================================== */}

            <div
              className="services-hero-orbit-reverse absolute left-1/2 top-1/2 size-[190px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10"
              style={{
                transformStyle: "preserve-3d",
              }}
            >
              <span className="absolute -left-1 top-1/2 size-2 -translate-y-1/2 rounded-full bg-blue-300 shadow-[0_0_16px_currentColor]" />

              <span className="absolute -right-1 top-1/2 size-1.5 -translate-y-1/2 rounded-full bg-white/30" />
            </div>

            {/* ===================================================
                NEURAL CONNECTION LINES
            =================================================== */}

            <div className="pointer-events-none absolute inset-0">
              <span className="absolute left-[16%] top-[35%] h-px w-[130px] rotate-[20deg] bg-gradient-to-r from-transparent via-secondary/40 to-transparent" />

              <span className="absolute right-[14%] top-[38%] h-px w-[125px] -rotate-[18deg] bg-gradient-to-r from-transparent via-secondary/30 to-transparent" />

              <span className="absolute bottom-[28%] left-[22%] h-px w-[115px] -rotate-[25deg] bg-gradient-to-r from-transparent via-blue-300/30 to-transparent" />

              <span className="absolute bottom-[25%] right-[20%] h-px w-[100px] rotate-[25deg] bg-gradient-to-r from-transparent via-white/20 to-transparent" />
            </div>

            {/* ===================================================
                NEURAL NODES
            =================================================== */}

            <div className="absolute left-[13%] top-[29%] size-2 rounded-full bg-secondary/80 shadow-[0_0_15px_currentColor]" />

            <div className="absolute right-[13%] top-[34%] size-1.5 rounded-full bg-blue-300/80 shadow-[0_0_12px_currentColor]" />

            <div className="absolute bottom-[25%] left-[20%] size-1.5 rounded-full bg-white/50" />

            <div className="absolute bottom-[23%] right-[19%] size-1.5 rounded-full bg-secondary/40" />

            {/* ===================================================
                MAIN 3D CORE
            =================================================== */}

            <div
              className="services-hero-float absolute left-1/2 top-1/2 size-[170px] -translate-x-1/2 -translate-y-1/2 sm:size-[205px]"
              style={{
                transformStyle: "preserve-3d",
              }}
            >
              {/* Core glow */}
              <div className="absolute inset-[-35px] rounded-full bg-secondary/10 blur-[45px]" />

              {/* Main glass body */}
              <div
                className="absolute inset-0 rounded-[38%] border border-white/15 bg-white/[0.055] shadow-2xl backdrop-blur-xl"
                style={{
                  transform:
                    "rotateX(58deg) rotateZ(45deg) translateZ(15px)",
                }}
              />

              {/* Inner glass layer */}
              <div
                className="absolute inset-[25px] rounded-[32%] border border-secondary/20 bg-gradient-to-br from-secondary/20 via-white/[0.03] to-transparent"
                style={{
                  transform:
                    "rotateX(58deg) rotateZ(45deg) translateZ(35px)",
                }}
              />

              {/* Inner light */}
              <div className="absolute left-1/2 top-1/2 size-16 -translate-x-1/2 -translate-y-1/2 rounded-full bg-secondary/15 blur-xl" />

              {/* AI icon */}
              <div className="absolute left-1/2 top-1/2 flex size-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-2xl border border-secondary/30 bg-secondary/10 shadow-[0_0_35px_rgba(255,255,255,0.08)]">
                <Sparkles className="size-5 text-secondary" />
              </div>
            </div>

            {/* ===================================================
                FLOATING AI CARD
            =================================================== */}

            <div className="services-hero-card-float absolute left-1/2 top-2 w-[190px] -translate-x-1/2 sm:left-auto sm:right-4 sm:top-5 sm:translate-x-0">
              <div className="rounded-2xl border border-white/10 bg-[#292a3d]/80 p-3 shadow-2xl backdrop-blur-xl">
                <div className="flex items-center gap-3">
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-secondary/20 bg-secondary/10">
                    <Sparkles className="size-4 text-secondary" />
                  </div>

                  <div className="min-w-0">
                    <p className="text-[9px] uppercase tracking-wider text-white/30">
                      AI Engine
                    </p>

                    <p className="mt-1 truncate text-xs font-semibold text-white">
                      Intelligent Systems
                    </p>
                  </div>
                </div>

                {/* Progress */}
                <div className="mt-3 flex gap-1">
                  <span className="h-1 flex-1 rounded-full bg-secondary/60" />
                  <span className="h-1 flex-1 rounded-full bg-secondary/30" />
                  <span className="h-1 flex-1 rounded-full bg-white/10" />
                  <span className="h-1 flex-1 rounded-full bg-white/10" />
                </div>
              </div>
            </div>

            {/* ===================================================
                FLOATING DATA CARD
            =================================================== */}

            <div className="services-hero-card-float-reverse absolute bottom-7 left-1 hidden w-[180px] sm:block">
              <div className="rounded-2xl border border-white/10 bg-white/[0.055] p-3 shadow-2xl backdrop-blur-xl">
                <div className="flex items-center justify-between">
                  <p className="text-[9px] uppercase tracking-wider text-white/30">
                    Data Flow
                  </p>

                  <span className="flex items-center gap-1 text-[9px] text-secondary">
                    <span className="size-1.5 rounded-full bg-secondary" />
                    Live
                  </span>
                </div>

                {/* Mini data visualization */}
                <div className="mt-3 flex h-10 items-end gap-1">
                  {[30, 45, 25, 60, 42, 72, 50, 82, 62, 90].map(
                    (height, index) => (
                      <span
                        key={index}
                        className="w-full rounded-t-sm bg-secondary/30 transition-all duration-500 hover:bg-secondary/70"
                        style={{
                          height: `${height}%`,
                        }}
                      />
                    ),
                  )}
                </div>
              </div>
            </div>

            {/* ===================================================
                FLOATING SYSTEM STATUS
            =================================================== */}

            <div className="services-hero-card-float absolute bottom-16 right-0 hidden sm:block">
              <div className="rounded-xl border border-white/10 bg-[#292a3d]/80 px-3 py-2 shadow-xl backdrop-blur-xl">
                <div className="flex items-center gap-2">
                  <div className="relative flex size-7 items-center justify-center rounded-lg bg-secondary/10">
                    <span className="size-1.5 rounded-full bg-secondary shadow-[0_0_10px_currentColor]" />
                  </div>

                  <div>
                    <p className="text-[8px] uppercase tracking-wider text-white/30">
                      System
                    </p>

                    <p className="text-[10px] font-semibold text-white">
                      Operational
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* ===================================================
                BOTTOM LABEL
            =================================================== */}

            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 whitespace-nowrap">
              <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 backdrop-blur-md">
                <span className="relative flex size-1.5">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-secondary opacity-50" />

                  <span className="relative size-1.5 rounded-full bg-secondary" />
                </span>

                <span className="text-[9px] font-medium uppercase tracking-[0.16em] text-white/40">
                  AI • Cloud • Software
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

