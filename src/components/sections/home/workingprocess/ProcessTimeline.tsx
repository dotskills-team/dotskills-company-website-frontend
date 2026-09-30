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
      className="relative isolate overflow-hidden py-20 text-white sm:py-28 lg:py-32"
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
            <h2 className="mt-5 max-w-4xl text-[2.5rem] font-black leading-[0.98] tracking-[-0.05em] sm:text-5xl lg:text-6xl xl:text-7xl">
              How We
              <span className="ai-text-gradient-dark block">Build Your Project</span>
            </h2>
          </div>

          <p className="max-w-md text-base leading-7 text-white/65 lg:ml-auto lg:text-lg">
            A clear, collaborative process that transforms an idea into a
            reliable, scalable, and meaningful digital product.
          </p>
        </motion.div>

        {/* DESKTOP TIMELINE */}
        <div ref={deskRef} className="relative mt-16 hidden lg:block">
          <div className="absolute bottom-0 left-1/2 top-0 w-px -translate-x-1/2 bg-white/10">
            <FlowFill progress={deskP} reduce={reduce} />
          </div>

          {processSteps.map((step, index) => {
            const isLeft = index % 2 === 0;
            return (
              <motion.div
                key={step.id}
                {...rise(index * 0.05, 25)}
                className="group relative grid min-h-[240px] grid-cols-[1fr_92px_1fr] items-center"
              >
                <div className="pr-12">
                  {isLeft && <ProcessContent step={step} index={index} align="right" />}
                </div>

                <div className="relative z-20 flex items-center justify-center">
                  <div className="relative flex size-[76px] items-center justify-center rounded-full border border-white/15 bg-[oklch(0.25_0.04_276)] shadow-lg shadow-black/30 transition-all duration-500 group-hover:border-[color:var(--ai-blue)] group-hover:shadow-[0_0_30px_oklch(62.3%_0.214_259.8/0.45)]">
                    <div className="absolute inset-2 rounded-full border border-white/10 transition-all duration-500 group-hover:scale-110 group-hover:border-[color:var(--ai-blue)]/40" />
                    <span className="ai-text-gradient-dark relative z-10 font-mono text-base font-black">
                      {pad(index + 1)}
                    </span>
                  </div>
                </div>

                <div className="pl-12">
                  {!isLeft && <ProcessContent step={step} index={index} align="left" />}
                </div>
              </motion.div>
            );
          })}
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
          className="mt-16 border-t border-white/10 pt-8 lg:mt-24"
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

      <h3 className="text-2xl font-bold tracking-[-0.04em] text-white transition-transform duration-500 group-hover/content:translate-x-1 sm:text-3xl lg:text-4xl">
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
