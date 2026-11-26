"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Check,
  Database,
  Rocket,
  Sparkles,
  TrendingUp,
  Workflow,
} from "lucide-react";

import { Container } from "@/components/shared/container";
import { AiBackground, Eyebrow } from "@/components/shared/ai-ui";
import { CONSULT_HREF, QUOTE_HREF, trustLine } from "./home.content";

/* =============================================================
   STYLES
============================================================= */

const HERO_CSS = `
.ax-root {
  --ai-blue: oklch(62.3% 0.214 259.815);
  --ai-violet: oklch(0.6 0.19 290);
  --ai-cyan: oklch(0.82 0.11 210);
}
.ax-cap { font-size: 11px; font-weight: 700; letter-spacing: .18em; text-transform: uppercase; color: rgba(255,255,255,.6); }
.ax-acc { color: oklch(0.78 0.13 250); }
.ax-grad { background: linear-gradient(to top, var(--ai-blue), var(--ai-violet)); }

/* Heading: width AND height aware */
.ax-title { font-size: clamp(2.25rem, 10.5vw, 3.5rem); }
@media (min-width: 640px)  { .ax-title { font-size: clamp(3rem, 8vw, 4.5rem); } }
@media (min-width: 1024px) { .ax-title { font-size: clamp(2.4rem, min(3.1vw, 7svh), 3.4rem); } }
@media (min-width: 1680px) { .ax-title { font-size: clamp(3rem, min(4vw, 9svh), 5rem); } }
@media (min-width: 1024px) and (max-height: 760px) { .ax-meta { display: none !important; } }

/* Visual box (measured area) */
.ax-box { position: relative; width: min(100%, 26rem); aspect-ratio: 1/1; margin-inline: auto; }
@media (min-width: 640px)  { .ax-box { width: min(100%, 32rem); } }
@media (min-width: 1024px) { .ax-box { width: 100%; aspect-ratio: auto; height: min(40rem, calc(100svh - 7rem)); } }
@media (min-width: 1024px) and (max-width: 1179px) { .ax-box { height: min(32rem, calc(100svh - 14rem)); } }

/* Visible immediately (no waiting for JS): a CSS fallback scale per screen size
   is used until the script measures the box and fine-tunes --hs. */
.ax-stage {
  --hs-fallback: .56;
  position: absolute; left: 50%; top: 50%; width: 640px; height: 640px;
  transform: translate(-50%, -50%) scale(var(--hs, var(--hs-fallback)));
  transition: transform .4s ease;
}
@media (min-width: 640px)  { .ax-stage { --hs-fallback: .78; } }
@media (min-width: 1024px) { .ax-stage { --hs-fallback: .88; } }
@media (min-width: 1440px) { .ax-stage { --hs-fallback: .97; } }
@media (min-width: 1680px) { .ax-stage { --hs-fallback: 1; } }

/* 3D */
.ax-persp { perspective: 1600px; position: absolute; inset: 0; }
.ax-sway  { transform-style: preserve-3d; position: absolute; inset: 0; animation: ax-sway 18s ease-in-out infinite; }
.ax-scene {
  transform-style: preserve-3d; position: absolute; inset: 0;
  transform: rotateX(calc(var(--py, 0) * -5deg)) rotateY(calc(var(--px, 0) * 7deg));
  transition: transform .5s ease-out;
}
.ax-node {
  position: absolute; left: var(--x); top: var(--y);
  transform: translate(-50%, -50%) translateZ(var(--z, 0px));
}
.ax-float { animation: ax-float 7s ease-in-out infinite; animation-delay: var(--dl, 0s); }

/* Cards / tiles */
.ax-card {
  border: 1px solid rgba(255,255,255,.14); border-radius: 20px; padding: 16px;
  background: linear-gradient(180deg, oklch(0.31 0.05 278 / .94), oklch(0.25 0.04 276 / .94));
  box-shadow: 0 24px 60px -22px rgba(0,0,0,.65), inset 0 1px 0 rgba(255,255,255,.08);
}
.ax-tile {
  display: none; width: 92px; height: 92px; align-items: center; justify-content: center;
  border: 1px solid rgba(255,255,255,.16); border-radius: 26px;
  background: linear-gradient(180deg, oklch(0.31 0.05 278 / .95), oklch(0.25 0.04 276 / .95));
  box-shadow: 0 20px 50px -20px rgba(0,0,0,.65), inset 0 1px 0 rgba(255,255,255,.1);
}
.ax-legend { display: none; }

/* Core */
.ax-ring1 { animation: ax-spin 44s linear infinite; }
.ax-ring2 { animation: ax-spin 28s linear infinite reverse; }
.ax-orb   { animation: ax-breathe 5s ease-in-out infinite; }

/* Data flow + widgets */
.ax-flow  { stroke-dasharray: 4 10; animation: ax-dash 1.8s linear infinite; }
.ax-bar   { transform-origin: bottom; animation: ax-bar 3s ease-in-out infinite; }
.ax-spark { stroke-dasharray: 1; stroke-dashoffset: 1; animation: ax-draw 6s ease-in-out infinite; }
.ax-prog  { animation: ax-prog 4.5s ease-in-out infinite; }
.ax-live  { animation: ax-pulse 2s ease-in-out infinite; }

@keyframes ax-float   { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-9px); } }
@keyframes ax-sway    { 0%,100% { transform: rotateY(-3deg); } 50% { transform: rotateY(3deg); } }
@keyframes ax-spin    { to { transform: rotate(360deg); } }
@keyframes ax-breathe { 0%,100% { transform: scale(1); } 50% { transform: scale(1.05); } }
@keyframes ax-dash    { to { stroke-dashoffset: -28; } }
@keyframes ax-bar     { 0%,100% { transform: scaleY(.6); } 50% { transform: scaleY(1); } }
@keyframes ax-draw    { 0% { stroke-dashoffset: 1; } 45%,100% { stroke-dashoffset: 0; } }
@keyframes ax-prog    { 0% { width: 8%; } 80%,100% { width: 100%; } }
@keyframes ax-pulse   { 0%,100% { opacity: .35; } 50% { opacity: 1; } }
@keyframes ax-drift   { 0%,100% { transform: translate(0,0); } 50% { transform: translate(28px,22px); } }
.ax-drift { animation: ax-drift 18s ease-in-out infinite; }

/* Compact composition: phones + narrow laptops -> icon tiles + legend, no tiny text */
@media (max-width: 767px), (min-width: 1024px) and (max-width: 1179px) {
  .ax-card, .ax-caption { display: none; }
  .ax-tile { display: flex; }
  .ax-legend { display: flex; }
}

/* Lighter on phones */
@media (max-width: 767px) {
  .ax-sway, .ax-ring2, .ax-bar, .ax-drift { animation: none; }
}

.ax-paused, .ax-paused * { animation-play-state: paused !important; }
.ax-paused animateMotion { display: none; }

@media (prefers-reduced-motion: reduce) {
  .ax-sway, .ax-float, .ax-ring1, .ax-ring2, .ax-orb, .ax-flow, .ax-bar, .ax-prog, .ax-live, .ax-drift { animation: none !important; }
  .ax-spark { animation: none !important; stroke-dashoffset: 0 !important; }
  .ax-dot { display: none; }
  .ax-scene, .ax-stage { transition: none; }
}
`;

/* =============================================================
   HERO SECTION
============================================================= */

export default function HeroSection() {
  return (
    <section
      className="ax-root relative isolate min-h-[calc(100svh-4rem)] overflow-hidden border-b border-white/10 text-white"
      style={{ backgroundColor: "oklch(0.21 0.03 275)" }}
    >
      <style>{HERO_CSS}</style>

      <AiBackground dark />

      <div className="pointer-events-none absolute -right-32 top-1/2 -z-10 size-[26rem] -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,oklch(0.6_0.19_290/0.22),transparent)] ax-drift sm:size-[34rem] lg:-right-40 lg:size-[42rem]" />

      <Container className="relative flex min-h-[inherit] items-center">
        <div className="grid w-full items-center gap-10 py-10 sm:gap-12 sm:py-14 lg:grid-cols-[1.08fr_0.92fr] lg:gap-8 lg:py-10 xl:gap-9 lap:gap-11 desk:gap-14">

          {/* ===================== LEFT ===================== */}

          <div className="relative z-10 min-w-0 max-w-3xl">
            <div className="mb-6 sm:mb-8">
              <Eyebrow dark>Dhaka, Bangladesh</Eyebrow>
            </div>

            <h1 className="break-words text-[2.1rem] font-black leading-[1.02] tracking-[-0.045em] text-white sm:text-5xl lg:text-[2.4rem] xl:text-[2.6rem] lap:text-[3.1rem] desk:text-6xl lap:text-[3.5rem] desk:text-[4.25rem]">
              <span className="ai-accent-dark block">
                Software Development Company in Bangladesh
              </span>
              <span className="mt-2 block text-white/80">
                That Builds What Your Business Needs Next
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-7 text-white/70 sm:mt-8 sm:text-lg sm:leading-8 lg:text-[1.05rem] lg:leading-8 xl:max-w-2xl">
              DotSkills designs and develops custom software, websites, e-commerce stores and web
              applications for startups, SMEs and growing brands, in Bangladesh and abroad.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3 sm:mt-8 lg:mt-7 desk:mt-9">
              <Link
                href={QUOTE_HREF}
                className="group inline-flex h-12 items-center gap-3 rounded-full bg-secondary pl-6 pr-1.5 text-sm font-semibold lg:h-11 lg:pl-5 desk:h-12 desk:pl-6 text-secondary-foreground shadow-[0_0_0_1px_rgba(255,255,255,0.12)_inset] transition-all duration-300 hover:-translate-y-0.5 hover:bg-secondary/90 hover:shadow-xl hover:shadow-secondary/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:px-7 sm:py-4 sm:text-base"
              >
                Get a Free Quote

                <span className="flex size-9 items-center justify-center rounded-full bg-white/15 transition-transform duration-300 group-hover:translate-x-0.5 lg:size-8 desk:size-9">
                  <ArrowRight className="size-4" />
                </span>
              </Link>

              <a
                href={CONSULT_HREF}
                className="group inline-flex h-12 items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 text-sm font-semibold text-white transition-colors hover:border-white/30 hover:bg-white/[0.08] hover:text-[color:var(--ai-cyan)] lg:h-11 lg:px-5 desk:h-12 desk:px-6 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:text-base"
              >
                Book a Free Consultation

                <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
              </a>
            </div>

            <ul className="ax-meta mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/10 pt-6 lg:mt-8 lap:mt-10 desk:mt-12">
              {trustLine.map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm font-medium text-white/85">
                  <Check className="size-4 text-[color:var(--ai-cyan)]" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* ===================== RIGHT ===================== */}

          <AiEcosystem />
        </div>
      </Container>
    </section>
  );
}

/* =============================================================
   SOFTWARE COMPANY ECOSYSTEM VISUAL

   Business Data -> Software Core -> Analytics / Automation /
   Insights -> Business Growth
============================================================= */

const STAGE = 640;

const PATHS = [
  "M320 52 L320 320",
  "M320 320 C 262 320, 190 258, 101 255",
  "M320 320 C 378 320, 450 258, 539 255",
  "M320 320 C 270 380, 200 440, 136 485",
  "M320 320 C 370 380, 440 440, 504 485",
];

const LEGEND = [
  { icon: Database, label: "Business Data" },
  { icon: Sparkles, label: "Software Core" },
  { icon: BarChart3, label: "Analytics" },
  { icon: Workflow, label: "Automation" },
  { icon: TrendingUp, label: "Insights" },
  { icon: Rocket, label: "Growth" },
];

function Node({
  x,
  y,
  z = 0,
  dl = 0,
  float = true,
  children,
}: {
  x: number;
  y: number;
  z?: number;
  dl?: number;
  float?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div
      className="ax-node"
      style={{
        "--x": `${x}px`,
        "--y": `${y}px`,
        "--z": `${z}px`,
      } as React.CSSProperties}
    >
      <div
        className={float ? "ax-float" : ""}
        style={{ "--dl": `${dl}s` } as React.CSSProperties}
      >
        {children}
      </div>
    </div>
  );
}

function AiEcosystem() {
  const boxRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = boxRef.current;
    const stage = stageRef.current;

    if (!box || !stage) return;

    const fit = () => {
      const { width, height } = box.getBoundingClientRect();

      const s = Math.max(
        0.3,
        Math.min(width, height) / STAGE
      );

      stage.style.setProperty("--hs", s.toFixed(3));
      box.classList.add("ax-ready");
    };

    fit();

    const ro = new ResizeObserver(fit);
    ro.observe(box);

   const io = new IntersectionObserver((entries) => {
  const entry = entries[0];

  if (!entry) return;

  box.classList.toggle("ax-paused", !entry.isIntersecting);
});

    io.observe(box);

    return () => {
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  /* soft depth parallax — mouse only */

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !sceneRef.current) return;

    if (
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
    ) {
      return;
    }

    const r = e.currentTarget.getBoundingClientRect();

    const x =
      ((e.clientX - r.left) / r.width - 0.5) * 2;

    const y =
      ((e.clientY - r.top) / r.height - 0.5) * 2;

    sceneRef.current.style.setProperty(
      "--px",
      x.toFixed(3)
    );

    sceneRef.current.style.setProperty(
      "--py",
      y.toFixed(3)
    );
  };

  const onLeave = () => {
    sceneRef.current?.style.setProperty("--px", "0");
    sceneRef.current?.style.setProperty("--py", "0");
  };

  return (
    <div className="min-w-0">
      <div
        ref={boxRef}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        className="ax-box"
        aria-hidden="true"
      >
        <div ref={stageRef} className="ax-stage">

          {/* ambient glow */}

          <div className="absolute left-1/2 top-1/2 size-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,oklch(0.6_0.19_275/0.35),transparent)]" />

          <div className="ax-persp">
            <div className="ax-sway">
              <div ref={sceneRef} className="ax-scene">

                {/* connection layer */}

                <svg
                  className="absolute inset-0"
                  width="640"
                  height="640"
                  viewBox="0 0 640 640"
                  fill="none"
                >
                  <circle
                    cx="320"
                    cy="320"
                    r="150"
                    stroke="rgba(255,255,255,.07)"
                  />

                  <circle
                    cx="320"
                    cy="320"
                    r="255"
                    stroke="rgba(255,255,255,.05)"
                    strokeDasharray="3 9"
                  />

                  {PATHS.map((d, i) => (
                    <g key={i}>
                      <path
                        d={d}
                        stroke="rgba(255,255,255,.10)"
                        strokeWidth="1.5"
                      />

                      <path
                        d={d}
                        className="ax-flow"
                        strokeWidth="2"
                        strokeLinecap="round"
                        style={{
                          stroke: "var(--ai-blue)",
                          opacity: 0.85,
                        }}
                      />

                      <circle
                        r="3.4"
                        className="ax-dot"
                        style={{
                          fill: "var(--ai-cyan)",
                        }}
                      >
                        <animateMotion
                          dur={`${3.4 + i * 0.4}s`}
                          begin={`${i * 0.5}s`}
                          repeatCount="indefinite"
                          path={d}
                        />
                      </circle>
                    </g>
                  ))}
                </svg>

                {/* BUSINESS DATA */}

                <Node
                  x={320}
                  y={52}
                  z={20}
                  dl={0}
                >
                  <div className="ax-card flex w-[190px] items-center gap-3 !p-3">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white/10 ax-acc">
                      <Database className="size-5" />
                    </span>

                    <span className="min-w-0">
                      <span className="ax-cap block">
                        Business Data
                      </span>

                      <span className="mt-0.5 block truncate text-[12px] text-white/60">
                        ERP · CRM · APIs
                      </span>
                    </span>

                    <span className="ax-live ml-auto size-2 shrink-0 rounded-full bg-[color:var(--ai-cyan)]" />
                  </div>

                  <div className="ax-tile ax-acc">
                    <Database className="size-9" />
                  </div>
                </Node>

                {/* ANALYTICS */}

                <Node
                  x={101}
                  y={255}
                  z={40}
                  dl={-1.5}
                >
                  <div className="ax-card w-[190px]">
                    <div className="flex items-center justify-between">
                      <span className="ax-cap">
                        Analytics
                      </span>

                      <BarChart3 className="ax-acc size-4" />
                    </div>

                    <p className="mt-2 text-[26px] font-black leading-none text-white">
                      +32.8%
                    </p>

                    <p className="mt-1 text-[12px] text-white/55">
                      Business efficiency
                    </p>

                    <div className="mt-3 flex h-10 items-end gap-1.5">
                      {[40, 62, 50, 78, 66, 92].map(
                        (h, i) => (
                          <span
                            key={i}
                            className="ax-bar ax-grad w-full rounded-sm"
                            style={{
                              height: `${h}%`,
                              animationDelay: `${i * 0.25}s`,
                            }}
                          />
                        )
                      )}
                    </div>
                  </div>

                  <div className="ax-tile ax-acc">
                    <BarChart3 className="size-9" />
                  </div>
                </Node>

                {/* AUTOMATION */}

                <Node
                  x={539}
                  y={255}
                  z={40}
                  dl={-3}
                >
                  <div className="ax-card w-[190px]">
                    <div className="flex items-center justify-between">
                      <span className="ax-cap">
                        Automation
                      </span>

                      <Workflow className="ax-acc size-4" />
                    </div>

                    <ul className="mt-3 space-y-2">
                      {[
                        "Order processing",
                        "Invoice sync",
                        "Report generation",
                      ].map((t, i) => (
                        <li
                          key={t}
                          className="flex items-center justify-between text-[12px] text-white/75"
                        >
                          {t}

                          {i < 2 ? (
                            <Check className="ax-acc size-3.5" />
                          ) : (
                            <span className="ax-live size-2 rounded-full bg-[color:var(--ai-cyan)]" />
                          )}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-3 h-1 overflow-hidden rounded-full bg-white/10">
                      <div className="ax-prog ax-grad h-full rounded-full" />
                    </div>
                  </div>

                  <div className="ax-tile ax-acc">
                    <Workflow className="size-9" />
                  </div>
                </Node>

                {/* SOFTWARE INSIGHT */}

                <Node
                  x={136}
                  y={485}
                  z={30}
                  dl={-4.5}
                >
                  <div className="ax-card w-[220px]">
                    <div className="flex items-center justify-between">
                      <span className="ax-cap">
                        Software Insight
                      </span>

                      <Sparkles className="ax-acc size-4" />
                    </div>

                    <p className="mt-2 text-[13px] font-semibold leading-snug text-white">
                      Business workflows are becoming more efficient
                    </p>

                    <svg
                      viewBox="0 0 190 40"
                      className="mt-2 h-10 w-full"
                      fill="none"
                    >
                      <defs>
                        <linearGradient
                          id="ax-spark-g"
                          x1="0"
                          x2="1"
                        >
                          <stop
                            offset="0"
                            style={{
                              stopColor:
                                "var(--ai-blue)",
                            }}
                          />

                          <stop
                            offset="1"
                            style={{
                              stopColor:
                                "var(--ai-violet)",
                            }}
                          />
                        </linearGradient>
                      </defs>

                      <path
                        pathLength={1}
                        className="ax-spark"
                        d="M2 34 C 22 30, 34 12, 58 20 S 96 36, 118 16 S 160 8, 188 4"
                        stroke="url(#ax-spark-g)"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                      />
                    </svg>

                    <span className="mt-1 inline-flex rounded-full bg-white/10 px-2 py-0.5 text-[11px] font-semibold text-white/80">
                      +24% productivity
                    </span>
                  </div>

                  <div className="ax-tile ax-acc">
                    <Sparkles className="size-9" />
                  </div>
                </Node>

                {/* BUSINESS GROWTH */}

                <Node
                  x={504}
                  y={485}
                  z={30}
                  dl={-6}
                >
                  <div className="ax-card w-[220px]">
                    <div className="flex items-center justify-between">
                      <span className="ax-cap">
                        Business Growth
                      </span>

                      <TrendingUp className="ax-acc size-4" />
                    </div>

                    <p className="mt-2 text-[26px] font-black leading-none text-white">
                      40%
                    </p>

                    <p className="mt-1 text-[12px] text-white/55">
                      Faster digital operations
                    </p>

                    <div className="mt-3 flex gap-1">
                      {Array.from({ length: 10 }).map(
                        (_, i) => (
                          <span
                            key={i}
                            className={`h-1.5 flex-1 rounded-full ${
                              i < 8
                                ? "ax-grad"
                                : "bg-white/10"
                            }`}
                          />
                        )
                      )}
                    </div>
                  </div>

                  <div className="ax-tile ax-acc">
                    <Rocket className="size-9" />
                  </div>
                </Node>

                {/* SOFTWARE CORE */}

                <Node
                  x={320}
                  y={320}
                  z={80}
                  dl={-2}
                >
                  <div className="relative size-[168px]">
                    <div className="ax-ring1 absolute inset-0 rounded-full border border-dashed border-white/25" />

                    <div
                      className="ax-ring2 absolute inset-[12px] rounded-full"
                      style={{
                        background:
                          "conic-gradient(from 0deg, transparent 0 55%, var(--ai-blue) 85%, var(--ai-violet) 100%)",

                        WebkitMask:
                          "radial-gradient(farthest-side, transparent calc(100% - 3px), #000 calc(100% - 2px))",

                        mask:
                          "radial-gradient(farthest-side, transparent calc(100% - 3px), #000 calc(100% - 2px))",
                      }}
                    />

                    <div
                      className="ax-orb absolute inset-[30px] rounded-full"
                      style={{
                        background:
                          "radial-gradient(circle at 35% 30%, oklch(0.88 0.09 240), var(--ai-blue) 45%, var(--ai-violet) 100%)",

                        boxShadow:
                          "0 0 60px 8px oklch(62.3% 0.214 259.8 / .45), inset 0 -10px 30px oklch(0.3 0.15 290 / .6)",
                      }}
                    />

                    <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                      <Sparkles className="size-7" />

                      <span className="mt-1 text-[11px] font-bold tracking-[0.3em]">
                        SOFTWARE CORE
                      </span>
                    </div>
                  </div>
                </Node>
              </div>
            </div>
          </div>

          {/* story caption */}

          <p className="ax-caption absolute bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap font-mono text-[12px] uppercase tracking-[0.22em] text-white/40">
            Data → Software → Automation → Insight → Growth
          </p>
        </div>
      </div>

      {/* Legend replaces in-scene text on phones / narrow laptops */}

      <ul className="ax-legend mx-auto mt-5 max-w-[32rem] flex-wrap justify-center gap-2">
        {LEGEND.map(({ icon: Icon, label }) => (
          <li
            key={label}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-3 py-1.5 text-xs font-medium text-white/80"
          >
            <Icon className="ax-acc size-3.5" />

            {label}
          </li>
        ))}
      </ul>
    </div>
  );
}