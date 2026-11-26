import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  LayoutGrid,
  Sparkles,
} from "lucide-react";

/**
 * About Us — Hero
 * Same dark background as "Our Work", but a different 3D visual:
 * a slowly rotating glass cube (Strategy / Design / Engineering / Scale)
 * with two tilted orbit rings. Pure CSS, no extra library.
 */

const faces = [
  { label: "Strategy", Icon: Sparkles, rotate: "rotateY(0deg)" },
  { label: "Design", Icon: LayoutGrid, rotate: "rotateY(90deg)" },
  { label: "Engineering", Icon: Code2, rotate: "rotateY(180deg)" },
  { label: "Scale", Icon: ArrowUpRight, rotate: "rotateY(-90deg)" },
];

export default function AboutHero() {
  return (
    <section
      className="relative overflow-hidden border-b border-white/10"
      style={{ backgroundColor: "oklch(0.21 0.03 275)" }}
    >
      <style>{`
        .ab-scene { perspective: 1200px; }
        .ab-tilt  { transform-style: preserve-3d; transform: rotateX(-18deg); }
        .ab-cube {
          --s: 150px;
          width: var(--s);
          height: var(--s);
          transform-style: preserve-3d;
          animation: ab-spin 22s linear infinite;
        }
        @media (min-width: 640px)  { .ab-cube { --s: 190px; } }
        @media (min-width: 1024px) { .ab-cube { --s: 220px; } }

        .ab-face {
          position: absolute;
          inset: 0;
          backface-visibility: visible;
        }
        .ab-face-side { transform: var(--r) translateZ(calc(var(--s) / 2)); }
        .ab-face-top    { transform: rotateX(90deg)  translateZ(calc(var(--s) / 2)); }
        .ab-face-bottom { transform: rotateX(-90deg) translateZ(calc(var(--s) / 2)); }

        .ab-ring   { transform-style: preserve-3d; animation: ab-ring-a 18s linear infinite; }
        .ab-ring-2 { transform-style: preserve-3d; animation: ab-ring-b 26s linear infinite reverse; }

        @keyframes ab-spin   { to { transform: rotateY(360deg); } }
        @keyframes ab-ring-a { from { transform: rotateX(74deg) rotateZ(0deg); } to { transform: rotateX(74deg) rotateZ(360deg); } }
        @keyframes ab-ring-b { from { transform: rotateY(74deg) rotateZ(0deg); } to { transform: rotateY(74deg) rotateZ(360deg); } }

        @media (prefers-reduced-motion: reduce) {
          .ab-cube, .ab-ring, .ab-ring-2 { animation: none; }
          .ab-cube { transform: rotateY(-25deg); }
        }
      `}</style>

      {/* Background (same as Our Work) */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:64px_64px]" />
        <div className="absolute right-[-12rem] top-1/2 size-[34rem] -translate-y-1/2 rounded-full bg-secondary/10 blur-3xl" />
        <div className="absolute -bottom-40 -left-32 size-[26rem] rounded-full bg-primary/10 blur-3xl" />
      </div>

      <div className="relative mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 sm:py-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-10 lap:gap-12 desk:gap-16 lg:px-8 lg:py-12 desk:py-14">
        {/* =====================================================
            CONTENT
        ===================================================== */}
        <div>
          <div className="flex items-center gap-4">
            <span className="h-px w-10 bg-secondary" />
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-secondary">
              Digital Product Studio
            </p>
          </div>

          <h1 className="mt-7 max-w-4xl text-5xl font-bold leading-[0.95] tracking-[-0.05em] text-white sm:text-3xl lg:text-[1.9rem] xl:text-[2.25rem] lap:text-[2.6rem] desk:text-5xl">
            We build
            <span className="block text-white/45">digital products</span>
            <span className="block">
              that move
              <span className="text-secondary"> businesses.</span>
            </span>
          </h1>

          <p className="mt-8 max-w-xl text-base leading-7 text-white/60 sm:text-lg">
            We combine strategy, design, engineering, and technology to create
            scalable digital products that solve real business problems.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/contact"
              className="group inline-flex h-12 items-center justify-center gap-3 rounded-full bg-secondary px-7 text-sm font-semibold text-secondary-foreground transition-colors hover:bg-secondary/90"
            >
              Start a Project
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>

            <Link
              href="/services"
              className="group inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-7 text-sm font-semibold text-white transition-colors hover:border-secondary hover:text-secondary"
            >
              Explore Services
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs font-medium text-white/50">
            {["Business-first", "Scalable by design", "Built for growth"].map(
              (t) => (
                <span key={t} className="flex items-center gap-2">
                  <span className="size-1.5 rounded-full bg-secondary" />
                  {t}
                </span>
              ),
            )}
          </div>
        </div>

        {/* =====================================================
            3D VISUAL — ROTATING CUBE + ORBITS
        ===================================================== */}
        <div className="mx-auto w-full max-w-md sm:max-w-lg lg:max-w-[22rem] lap:max-w-[26rem] desk:max-w-xl">
          <div className="ab-scene relative aspect-square w-full" aria-hidden="true">
            <div className="ab-tilt absolute inset-0 flex items-center justify-center">
              {/* Orbit ring 1 */}
              <div className="ab-ring absolute inset-[4%] rounded-full border border-white/15">
                <span className="absolute -top-1.5 left-1/2 size-3 -translate-x-1/2 rounded-full bg-secondary shadow-[0_0_16px] shadow-secondary" />
              </div>

              {/* Orbit ring 2 */}
              <div className="ab-ring-2 absolute inset-[14%] rounded-full border border-dashed border-white/15">
                <span className="absolute -top-1 left-1/2 size-2 -translate-x-1/2 rounded-full bg-primary shadow-[0_0_12px] shadow-primary" />
              </div>

              {/* Cube */}
              <div className="ab-cube relative">
                {faces.map(({ label, Icon, rotate }) => (
                  <div
                    key={label}
                    className="ab-face ab-face-side flex flex-col items-center justify-center gap-3 border border-white/25 bg-white/[0.07]"
                    style={{ ["--r" as string]: rotate }}
                  >
                    <span className="flex size-10 items-center justify-center rounded-xl bg-secondary/20 text-secondary sm:size-12">
                      <Icon className="size-5 sm:size-6" />
                    </span>
                    <span className="text-sm font-semibold text-white sm:text-base">
                      {label}
                    </span>
                  </div>
                ))}
                <div className="ab-face ab-face-top border border-white/25 bg-secondary/15" />
                <div className="ab-face ab-face-bottom border border-white/25 bg-white/[0.05]" />
              </div>
            </div>

            {/* Soft floor shadow */}
            <div className="absolute bottom-[8%] left-1/2 h-6 w-1/2 -translate-x-1/2 rounded-full bg-black/40 blur-xl" />
          </div>

          {/* Caption */}
          <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-4 text-xs text-white/50">
            <span>From idea to scalable product</span>
            <span className="font-medium text-white/70">DotSkills</span>
          </div>
        </div>
      </div>
    </section>
  );
}
