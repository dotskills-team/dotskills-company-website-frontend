"use client";

import { Container } from "@/components/shared/container";
import { processSteps } from "./process.data";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function ProcessTimeline() {
  return (
    <section className="relative overflow-hidden bg-background py-24 sm:py-32 lg:py-40">
      {/* =========================================================
          BACKGROUND
      ========================================================= */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-1/2 top-[-180px] h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-secondary/[0.06] blur-[130px]" />

        <div className="absolute -left-40 top-1/2 h-96 w-96 rounded-full bg-primary/[0.04] blur-[130px]" />

        <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-secondary/[0.05] blur-[130px]" />
      </div>

      <Container>
        {/* =========================================================
            HEADER
        ========================================================= */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="grid gap-10 lg:grid-cols-[1fr_0.75fr] lg:items-end"
        >
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-secondary">
              How We Work
            </p>

            <h2 className="mt-5 max-w-4xl text-4xl font-black leading-[0.95] tracking-[-0.05em] text-foreground sm:text-5xl lg:text-7xl">
              How We
              <span className="block bg-gradient-to-r from-secondary to-primary bg-clip-text text-transparent">
                Build Your Project
              </span>
            </h2>
          </div>

          <p className="max-w-md text-base leading-7 text-muted-foreground lg:ml-auto lg:text-lg">
            A clear, collaborative process that transforms an idea into a
            reliable, scalable, and meaningful digital product.
          </p>
        </motion.div>

        {/* =========================================================
            DESKTOP TIMELINE
        ========================================================= */}
     {/* =========================================================
    DESKTOP TIMELINE
========================================================= */}
<div className="relative mt-16 hidden lg:block">
  {/* Center Timeline */}
  <div className="absolute bottom-0 left-1/2 top-0 w-px -translate-x-1/2 bg-border" />

  <div>
    {processSteps.map((step, index) => {
      const isLeft = index % 2 === 0;

      return (
        <motion.div
          key={step.id}
          initial={{
            opacity: 0,
            y: 25,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            margin: "-60px",
          }}
          transition={{
            duration: 0.55,
            delay: index * 0.06,
          }}
          className="group relative grid min-h-[255px] grid-cols-[1fr_92px_1fr] items-center"
        >
          {/* LEFT */}
          <div className="pr-12">
            {isLeft && (
              <ProcessContent
                step={step}
                index={index}
                align="right"
              />
            )}
          </div>

          {/* CENTER */}
          <div className="relative z-20 flex items-center justify-center">
            <div
              className="
                relative
                flex
                size-[76px]
                items-center
                justify-center
                rounded-full
                border
                border-border
                bg-background
                shadow-sm
                transition-all
                duration-500
                group-hover:border-secondary
                group-hover:shadow-lg
                group-hover:shadow-secondary/10
              "
            >
              {/* Inner ring */}
              <div
                className="
                  absolute
                  inset-2
                  rounded-full
                  border
                  border-border
                  transition-all
                  duration-500
                  group-hover:scale-110
                  group-hover:border-secondary/40
                "
              />

              <span
                className="
                  relative
                  z-10
                  text-base
                  font-black
                  tracking-[-0.03em]
                  transition-colors
                  duration-300
                  group-hover:text-secondary
                "
              >
                {String(index + 1).padStart(2, "0")}
              </span>

              {/* Active dot */}
              <span
                className="
                  absolute
                  -right-1
                  top-1/2
                  size-2
                  -translate-y-1/2
                  rounded-full
                  bg-secondary
                  opacity-0
                  shadow-lg
                  shadow-secondary/30
                  transition-all
                  duration-500
                  group-hover:opacity-100
                "
              />
            </div>
          </div>

          {/* RIGHT */}
          <div className="pl-12">
            {!isLeft && (
              <ProcessContent
                step={step}
                index={index}
                align="left"
              />
            )}
          </div>
        </motion.div>
      );
    })}
  </div>
</div>

        {/* =========================================================
            TABLET + MOBILE TIMELINE
        ========================================================= */}
        <div className="relative mt-20 lg:hidden">
          {/* Timeline Line */}
          <div className="absolute bottom-0 left-[22px] top-0 w-px bg-border sm:left-[27px]" />

          <div className="space-y-12 sm:space-y-16">
            {processSteps.map((step, index) => (
              <motion.div
                key={step.id}
                initial={{
                  opacity: 0,
                  x: -25,
                }}
                whileInView={{
                  opacity: 1,
                  x: 0,
                }}
                viewport={{
                  once: true,
                  margin: "-60px",
                }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.06,
                }}
                className="group relative pl-16 sm:pl-[76px]"
              >
                {/* Number */}
                <div className="absolute left-0 top-0 z-20 flex size-[45px] items-center justify-center rounded-full border border-border bg-background text-sm font-black shadow-sm transition-all duration-500 group-hover:border-secondary group-hover:bg-secondary group-hover:text-secondary-foreground group-hover:shadow-lg group-hover:shadow-secondary/10 sm:size-[55px]">
                  {String(index + 1).padStart(2, "0")}
                </div>

                <ProcessContent
                  step={step}
                  index={index}
                  align="left"
                />
              </motion.div>
            ))}
          </div>
        </div>

        {/* =========================================================
            BOTTOM STATEMENT
        ========================================================= */}
        <motion.div
          initial={{
            opacity: 0,
            y: 25,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.6,
          }}
          className="mt-20 border-t border-border pt-8 lg:mt-24"
        >
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-xl text-sm leading-6 text-muted-foreground">
              Every stage is designed to keep communication clear, decisions
              intentional, and progress measurable.
            </p>

            <div className="flex items-center gap-3 text-sm font-semibold">
              <span className="size-2 rounded-full bg-secondary" />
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
  step: {
    id: number;
    title: string;
    description: string;
  };
  index: number;
  align: "left" | "right";
}) {
  const isRight = align === "right";

  return (
    <div
      className={`
        group/content
        max-w-xl
        ${isRight ? "ml-auto text-right" : "text-left"}
      `}
    >
      {/* Step Label */}
      <div
        className={`
          mb-4 flex items-center gap-3 text-xs font-bold uppercase
          tracking-[0.2em] text-secondary
          ${isRight ? "justify-end" : "justify-start"}
        `}
      >
        {!isRight && <span className="h-px w-8 bg-secondary/40" />}

        <span>
          Step {String(index + 1).padStart(2, "0")}
        </span>

        {isRight && <span className="h-px w-8 bg-secondary/40" />}
      </div>

      {/* Title */}
      <h3
        className="
          text-3xl
          font-bold
          tracking-[-0.04em]
          text-foreground
          transition-transform
          duration-500
          group-hover/content:translate-x-1
          sm:text-4xl
        "
      >
        {step.title}
      </h3>

      {/* Description */}
      <p className="mt-4 text-sm leading-7 text-muted-foreground sm:text-base">
        {step.description}
      </p>

      {/* Arrow */}
      <div
        className={`
          mt-7 flex
          ${isRight ? "justify-end" : "justify-start"}
        `}
      >
        <div
          className="
            flex
            size-11
            items-center
            justify-center
            rounded-full
            border
            border-border
            transition-all
            duration-500
            group-hover/content:-rotate-45
            group-hover/content:border-secondary
            group-hover/content:bg-secondary
            group-hover/content:text-secondary-foreground
          "
        >
          <ArrowUpRight className="size-4" />
        </div>
      </div>
    </div>
  );
}

