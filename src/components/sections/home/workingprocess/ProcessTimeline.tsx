"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  type MotionValue,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";

import { Container } from "@/components/shared/container";
import { processSteps } from "./process.data";
import { AiBackground, Eyebrow, useRise } from "@/components/shared/ai-ui";

const pad = (n: number) => String(n).padStart(2, "0");

/* Desktop wave layout (all values in % of the row width).
   Steps alternate top/bottom, so each row holds every other card. With N
   steps spaced `step` apart, a card can be as wide as two steps minus a gap:
     card = 2·step − gap   and   (N−1)·step + card = 100
   → step = (100 + gap) / (N + 1). Six steps give ~27% wide cards
   (vs ~16% when every step had its own column). */
const WAVE_GAP = 2;
const WAVE_STEP = (100 + WAVE_GAP) / (processSteps.length + 1);
const WAVE = { gap: WAVE_GAP, step: WAVE_STEP, card: 2 * WAVE_STEP - WAVE_GAP };
/** centre (x %) of step i — where its node and card meet */
const waveX = (i: number) => WAVE.card / 2 + i * WAVE.step;

/* Vertical line that fills as the section scrolls into view ("data flow") */
function FlowFill({ progress, reduce }: { progress: MotionValue<number>; reduce: boolean | null }) {
  const smooth = useSpring(progress, { stiffness: 120, damping: 30, mass: 0.3 });
  return (
    <motion.div
      style={{ scaleY: reduce ? 1 : smooth }}
      className="h-full w-full origin-top bg-gradient-to-b from-[color:var(--ai-blue)] to-[color:var(--ai-violet)] shadow-[0_0_14px_oklch(62.3%_0.214_259.8/0.7)]"
    />
  );
}

export default function ProcessTimeline() {
  const rise = useRise();
  const reduce = useReducedMotion();

  const deskRef = useRef<HTMLDivElement>(null);
  const mobRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress: deskP } = useScroll({
    target: deskRef,
    offset: ["start 70%", "end 55%"],
  });
  const { scrollYProgress: mobP } = useScroll({
    target: mobRef,
    offset: ["start 70%", "end 55%"],
  });

  return (
    <section
      className="relative isolate overflow-hidden py-20 text-white sm:py-28 lg:py-16 lap:py-20 desk:py-32"
      style={{ backgroundColor: "oklch(0.21 0.03 275)" }}
    >
      <AiBackground dark />

      <Container>
        {/* HEADER */}
        <motion.div
          {...rise(0, 30)}
          className="grid gap-8 lg:grid-cols-[1fr_0.75fr] lg:items-end lg:gap-10"
        >
          <div>
            <Eyebrow dark>How We Work</Eyebrow>
            <h2 className="mt-5 max-w-4xl text-[2.5rem] font-black leading-[0.98] tracking-[-0.05em] sm:text-5xl lg:text-[2.6rem] xl:text-5xl lap:text-6xl desk:text-7xl">
              Our Software
              <span className="ai-text-gradient-dark block">Development Process</span>
            </h2>
          </div>

          <p className="max-w-md text-base leading-7 text-white/65 lg:ml-auto lg:text-[15px] lap:text-base desk:text-lg">
            A simple, six-step workflow that keeps your project on time and on
            budget.
          </p>
        </motion.div>

        {/* DESKTOP TIMELINE — winding path, cards alternate above / below */}
        <div ref={deskRef} className="relative mt-20 hidden lg:block">
          {/* top row: steps 1, 3, 5 — wide cards (~27% each), centred on their node */}
          <div className="flex items-end" style={{ gap: `${WAVE.gap}%` }}>
            {processSteps.map((step, index) =>
              index % 2 === 0 ? (
                <motion.div
                  key={step.id}
                  {...rise(index * 0.06, 24)}
                  className="flex shrink-0 self-stretch"
                  style={{ width: `${WAVE.card}%` }}
                >
                  <WaveCard step={step} index={index} />
                </motion.div>
              ) : null,
            )}
          </div>

          {/* the winding line + numbered nodes */}
          <div className="relative my-4 h-[180px]">
            <WavePath progress={deskP} reduce={reduce} />
            {processSteps.map((step, index) => {
              const up = index % 2 === 0;
              return (
                <div
                  key={step.id}
                  className="group absolute -translate-x-1/2 -translate-y-1/2"
                  style={{ left: `${waveX(index)}%`, top: up ? "22%" : "78%" }}
                >
                  {/* stem towards the card */}
                  <span
                    aria-hidden
                    className={`absolute left-1/2 h-10 w-px -translate-x-1/2 bg-gradient-to-b from-white/30 to-transparent ${
                      up ? "bottom-full rotate-180" : "top-full"
                    }`}
                  />
                  <div className="relative flex size-[68px] items-center justify-center rounded-full border border-white/15 bg-[oklch(0.25_0.04_276)] shadow-lg shadow-black/30 transition-all duration-500 group-hover:scale-110 group-hover:border-[color:var(--ai-blue)] group-hover:shadow-[0_0_30px_oklch(62.3%_0.214_259.8/0.5)]">
                    <span className="absolute inset-2 rounded-full border border-white/10" />
                    <span className="ai-text-gradient-dark relative z-10 font-mono text-base font-black">
                      {pad(index + 1)}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* bottom row: steps 2, 4, 6 — offset by one step so they sit under their nodes */}
          <div className="flex items-start" style={{ gap: `${WAVE.gap}%` }}>
            {/* spacer (not padding, so card % widths stay relative to the full row) */}
            <span aria-hidden className="shrink-0" style={{ width: `${WAVE.step - WAVE.gap}%` }} />
            {processSteps.map((step, index) =>
              index % 2 === 1 ? (
                <motion.div
                  key={step.id}
                  {...rise(index * 0.06, 24)}
                  className="flex shrink-0 self-stretch"
                  style={{ width: `${WAVE.card}%` }}
                >
                  <WaveCard step={step} index={index} />
                </motion.div>
              ) : null,
            )}
          </div>
        </div>

        {/* TABLET + MOBILE TIMELINE */}
        <div ref={mobRef} className="relative mt-14 lg:hidden">
          <div className="absolute bottom-0 left-[22px] top-0 w-px bg-white/10 sm:left-[27px]">
            <FlowFill progress={mobP} reduce={reduce} />
          </div>

          <div className="space-y-12 sm:space-y-16">
            {processSteps.map((step, index) => (
              <motion.div
                key={step.id}
                {...rise(index * 0.05, 20)}
                className="group relative pl-16 sm:pl-[76px]"
              >
                <div className="absolute left-0 top-0 z-20 flex size-[45px] items-center justify-center rounded-full border border-white/15 bg-[oklch(0.25_0.04_276)] font-mono text-sm font-black text-white shadow-lg shadow-black/30 transition-all duration-500 group-hover:border-[color:var(--ai-blue)] group-hover:shadow-[0_0_24px_oklch(62.3%_0.214_259.8/0.45)] sm:size-[55px]">
                  {pad(index + 1)}
                </div>
                <ProcessContent step={step} index={index} align="left" />
              </motion.div>
            ))}
          </div>
        </div>

        {/* BOTTOM STATEMENT */}
        <motion.div
          {...rise(0, 20)}
          className="mt-16 border-t border-white/10 pt-8 lg:mt-14 lap:mt-16 desk:mt-24"
        >
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-xl text-sm leading-6 text-white/60">
              Every stage is designed to keep communication clear, decisions
              intentional, and progress measurable.
            </p>
            <div className="flex items-center gap-3 text-sm font-semibold text-white">
              <span className="size-2 rounded-full bg-[color:var(--ai-blue)] shadow-[0_0_10px_var(--ai-blue)]" />
              From idea to launch
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}

/* =========================================================
   WINDING PATH (desktop)
   A smooth wave through every node; it draws itself as you scroll.
========================================================= */
function WavePath({ progress, reduce }: { progress: MotionValue<number>; reduce: boolean | null }) {
  const smooth = useSpring(progress, { stiffness: 120, damping: 30, mass: 0.3 });
  const n = processSteps.length;
  const W = 1200;
  const pts = Array.from({ length: n }, (_, i) => [(waveX(i) / 100) * W, i % 2 === 0 ? 40 : 140] as const);
  let d = `M 0 90 C ${pts[0]![0] / 2} 90, ${pts[0]![0] / 2} ${pts[0]![1]}, ${pts[0]![0]} ${pts[0]![1]}`;
  for (let i = 1; i < n; i++) {
    const [x0, y0] = pts[i - 1]!;
    const [x1, y1] = pts[i]!;
    const mid = (x0 + x1) / 2;
    d += ` C ${mid} ${y0}, ${mid} ${y1}, ${x1} ${y1}`;
  }
  const [xl, yl] = pts[n - 1]!;
  d += ` C ${(xl + W) / 2} ${yl}, ${(xl + W) / 2} 90, ${W} 90`;

  return (
    <svg
      aria-hidden
      viewBox="0 0 1200 180"
      preserveAspectRatio="none"
      className="absolute inset-0 h-full w-full overflow-visible"
    >
      <defs>
        <linearGradient id="process-wave" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0%" stopColor="var(--ai-blue)" />
          <stop offset="100%" stopColor="var(--ai-violet)" />
        </linearGradient>
      </defs>
      {/* faint track */}
      <path d={d} fill="none" stroke="white" strokeOpacity={0.1} strokeWidth={2} vectorEffect="non-scaling-stroke" />
      {/* glowing line that draws on scroll */}
      <motion.path
        d={d}
        fill="none"
        stroke="url(#process-wave)"
        strokeWidth={3}
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
        style={{ pathLength: reduce ? 1 : smooth, filter: "drop-shadow(0 0 8px oklch(62.3% 0.214 259.8 / 0.7))" }}
      />
    </svg>
  );
}

/* =========================================================
   WAVE CARD (desktop)
========================================================= */
function WaveCard({ step, index }: { step: { id: number; title: string; description: string }; index: number }) {
  return (
    <div className="group/card relative h-full overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-sm transition-all duration-500 hover:-translate-y-1 hover:border-[color:var(--ai-blue)]/50 hover:bg-white/[0.07] hover:shadow-[0_24px_60px_-30px_oklch(62.3%_0.214_259.8/0.6)]">
      <span aria-hidden className="absolute -right-3 -top-5 font-mono text-7xl font-black text-white/[0.04]">
        {pad(index + 1)}
      </span>
      <p className="ai-accent-dark font-mono text-[11px] font-bold uppercase tracking-[0.2em]">Step {pad(index + 1)}</p>
      <h3 className="mt-3 text-xl font-bold tracking-[-0.03em] text-white xl:text-2xl">{step.title}</h3>
      <p className="mt-2 text-[13px] leading-6 text-white/60 xl:text-sm">{step.description}</p>
      <div className="mt-4 flex size-9 items-center justify-center rounded-full border border-white/15 text-white transition-all duration-500 group-hover/card:-rotate-45 group-hover/card:border-transparent group-hover/card:bg-secondary">
        <ArrowUpRight className="size-4" />
      </div>
    </div>
  );
}

/* =========================================================
   PROCESS CONTENT
========================================================= */

function ProcessContent({
  step,
  index,
  align,
}: {
  step: { id: number; title: string; description: string };
  index: number;
  align: "left" | "right";
}) {
  const isRight = align === "right";

  return (
    <div className={`group/content max-w-xl ${isRight ? "ml-auto text-right" : "text-left"}`}>
      <div
        className={`ai-accent-dark mb-4 flex items-center gap-3 font-mono text-xs font-bold uppercase tracking-[0.2em] ${
          isRight ? "justify-end" : "justify-start"
        }`}
      >
        {!isRight && <span className="h-px w-8 bg-white/25" />}
        <span>Step {pad(index + 1)}</span>
        {isRight && <span className="h-px w-8 bg-white/25" />}
      </div>

      <h3 className="text-2xl font-bold tracking-[-0.04em] text-white transition-transform duration-500 group-hover/content:translate-x-1 sm:text-3xl lg:text-[1.9rem] lap:text-[2.1rem] desk:text-4xl">
        {step.title}
      </h3>

      <p className="mt-4 text-sm leading-7 text-white/60 sm:text-base">
        {step.description}
      </p>

      <div className={`mt-6 flex ${isRight ? "justify-end" : "justify-start"}`}>
        <div className="flex size-11 items-center justify-center rounded-full border border-white/15 text-white transition-all duration-500 group-hover/content:-rotate-45 group-hover/content:border-transparent group-hover/content:bg-secondary">
          <ArrowUpRight className="size-4" />
        </div>
      </div>
    </div>
  );
}
