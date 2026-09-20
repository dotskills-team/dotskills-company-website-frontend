"use client";

import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Layers3,
  MousePointer2,
  Sparkles,
} from "lucide-react";

import { Container } from "@/components/shared/container";
import RotatingText from "@/components/animation/rotatingText";

export default function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden bg-background">
      {/* =========================================================
          BACKGROUND
      ========================================================= */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        {/* Editorial grid */}
        <div
          className="
            absolute inset-0 opacity-[0.035]
            [background-image:linear-gradient(to_right,currentColor_1px,transparent_1px),linear-gradient(to_bottom,currentColor_1px,transparent_1px)]
            [background-size:72px_72px]
          "
        />

        {/* Accent glow */}
        <div className="absolute -left-40 top-20 h-[500px] w-[500px] rounded-full bg-secondary/10 blur-[150px]" />
        <div className="absolute right-[-180px] top-[-120px] h-[600px] w-[600px] rounded-full bg-secondary/5 blur-[180px]" />

        {/* Vertical guide */}
        <div className="absolute left-1/2 top-0 hidden h-full w-px bg-border/40 lg:block" />
      </div>

      <Container className="relative">
        <div className="grid min-h-[92vh] items-center gap-16 py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20 lg:py-16 xl:gap-28">
          {/* =====================================================
              LEFT — EDITORIAL CONTENT
          ===================================================== */}
          <div className="relative z-10 max-w-4xl">
            {/* Eyebrow */}
            <div className="mb-8 flex items-center gap-4 sm:mb-10">
              <span className="h-px w-10 bg-secondary sm:w-14" />

              <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-secondary sm:text-xs">
                Digital Product Studio
              </p>
            </div>

            {/* Main Heading */}
            <h1
              className="
                text-5xl
                font-black
                leading-[0.92]
                tracking-[-0.055em]
                text-foreground

                sm:text-6xl
                md:text-7xl
                lg:text-[78px]
                xl:text-[92px]
                2xl:text-[104px]
              "
            >
              We build
              <span className="mt-2 block sm:mt-3">
                <RotatingText />
              </span>

              <span className="mt-2 block text-muted-foreground sm:mt-3">
                for ambitious
              </span>

              <span className="mt-2 block sm:mt-3">
                businesses.
              </span>
            </h1>

            {/* Description */}
            <p
              className="
                mt-8
                max-w-2xl
                text-base
                leading-7
                text-muted-foreground

                sm:mt-9
                sm:text-lg
                sm:leading-8

                lg:mt-10
                lg:text-xl
                lg:leading-9
              "
            >
              We transform complex business ideas into scalable digital
              products — from high-performance websites and web applications
              to SaaS platforms, ERP systems, and custom software.
            </p>

            {/* CTA */}
            <div className="mt-9 flex flex-wrap items-center gap-5 sm:mt-11 sm:gap-7">
              <Link
                href="/contact"
                className="
                  group
                  inline-flex
                  items-center
                  gap-3
                  rounded-full
                  bg-secondary
                  px-6
                  py-3.5
                  text-sm
                  font-semibold
                  text-secondary-foreground
                  transition-all
                  duration-300
                  hover:-translate-y-1
                  hover:bg-secondary/90
                  hover:shadow-xl
                  hover:shadow-secondary/20

                  sm:px-7
                  sm:py-4
                  sm:text-base
                "
              >
                Start a Project

                <span className="flex size-7 items-center justify-center rounded-full bg-secondary-foreground/10 transition-transform duration-300 group-hover:translate-x-1">
                  <ArrowRight className="size-4" />
                </span>
              </Link>

              <Link
                href="/our-work"
                className="
                  group
                  inline-flex
                  items-center
                  gap-2
                  text-sm
                  font-semibold
                  text-foreground
                  transition-colors
                  hover:text-secondary
                  sm:text-base
                "
              >
                Explore our work
                <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link>
            </div>

            {/* Bottom metadata */}
            <div className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-border pt-6 sm:mt-16">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
                  Focus
                </p>

                <p className="mt-1.5 text-sm font-medium text-foreground">
                  Strategy · Design · Engineering
                </p>
              </div>

              <div className="hidden h-8 w-px bg-border sm:block" />

              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
                  Approach
                </p>

                <p className="mt-1.5 text-sm font-medium text-foreground">
                  Think deeply. Build simply.
                </p>
              </div>
            </div>
          </div>

          {/* =====================================================
              RIGHT — DIGITAL SYSTEM VISUAL
          ===================================================== */}
          <div className="relative hidden h-[650px] items-center justify-center lg:flex">
            {/* Large architectural circle */}
            <div className="absolute size-[520px] rounded-full border border-border/70" />

            <div className="absolute size-[430px] rounded-full border border-secondary/20" />

            <div className="absolute size-[340px] rounded-full border border-dashed border-border/70" />

            {/* Center glow */}
            <div className="absolute size-[260px] rounded-full bg-secondary/10 blur-[90px]" />

            {/* Connecting lines */}
            <div className="absolute h-px w-[470px] rotate-[-25deg] bg-border/70" />
            <div className="absolute h-px w-[470px] rotate-[25deg] bg-border/70" />

            <div className="absolute h-[470px] w-px rotate-[25deg] bg-border/50" />
            <div className="absolute h-[470px] w-px rotate-[-25deg] bg-border/50" />

            {/* =================================================
                CENTER NODE
            ================================================= */}
            <div className="relative z-20 flex size-[210px] items-center justify-center rounded-full border border-secondary/30 bg-background shadow-[0_25px_80px_rgba(0,0,0,0.12)]">
              <div className="absolute inset-4 rounded-full border border-border/80" />

              <div className="relative flex flex-col items-center text-center">
                <div className="mb-4 flex size-12 items-center justify-center rounded-2xl bg-secondary text-secondary-foreground shadow-lg shadow-secondary/20">
                  <Sparkles className="size-5" />
                </div>

                <p className="text-2xl font-black tracking-[-0.04em]">
                  DotSkills
                </p>

                <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.25em] text-muted-foreground">
                  Digital Systems
                </p>
              </div>
            </div>

            {/* =================================================
                TOP — STRATEGY
            ================================================= */}
            <div className="absolute left-1/2 top-2 -translate-x-1/2">
              <SystemNode
                icon={<MousePointer2 className="size-4" />}
                number="01"
                title="Strategy"
              />
            </div>

            {/* =================================================
                RIGHT — ENGINEERING
            ================================================= */}
            <div className="absolute right-0 top-1/2 -translate-y-1/2">
              <SystemNode
                icon={<Code2 className="size-4" />}
                number="02"
                title="Engineering"
              />
            </div>

            {/* =================================================
                BOTTOM — SCALE
            ================================================= */}
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2">
              <SystemNode
                icon={<Layers3 className="size-4" />}
                number="03"
                title="Scale"
              />
            </div>

            {/* =================================================
                LEFT — DESIGN
            ================================================= */}
            <div className="absolute left-0 top-1/2 -translate-y-1/2">
              <SystemNode
                icon={<Sparkles className="size-4" />}
                number="04"
                title="Design"
              />
            </div>

            {/* Floating coordinates */}
            <div className="absolute right-8 top-16">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                23.8103° N
              </p>
              <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                90.4125° E
              </p>
            </div>

            {/* System label */}
            <div className="absolute bottom-20 right-4 border-l border-secondary pl-4">
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-secondary">
                System / 001
              </p>

              <p className="mt-1 text-xs text-muted-foreground">
                From idea to impact
              </p>
            </div>

            {/* Decorative dots */}
            <div className="absolute left-14 top-20 grid grid-cols-5 gap-2 opacity-60">
              {Array.from({ length: 25 }).map((_, index) => (
                <span
                  key={index}
                  className="size-1 rounded-full bg-secondary"
                />
              ))}
            </div>
          </div>
        </div>
      </Container>

      {/* =========================================================
          SCROLL INDICATOR
      ========================================================= */}
      <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center lg:flex">
        <span className="mb-3 text-[10px] font-bold uppercase tracking-[0.3em] text-muted-foreground">
          Scroll
        </span>

        <div className="flex h-12 w-7 justify-center rounded-full border border-border">
          <span className="mt-2 h-2.5 w-1 animate-bounce rounded-full bg-secondary" />
        </div>
      </div>
    </section>
  );
}

/* =============================================================
   SYSTEM NODE
============================================================= */

function SystemNode({
  icon,
  number,
  title,
}: {
  icon: React.ReactNode;
  number: string;
  title: string;
}) {
  return (
    <div className="group flex items-center gap-3">
      <div className="flex size-11 items-center justify-center rounded-full border border-border bg-background transition-all duration-300 group-hover:border-secondary group-hover:bg-secondary group-hover:text-secondary-foreground">
        {icon}
      </div>

      <div className="whitespace-nowrap">
        <p className="text-[9px] font-bold uppercase tracking-[0.25em] text-secondary">
          {number}
        </p>

        <p className="mt-0.5 text-sm font-semibold text-foreground">
          {title}
        </p>
      </div>
    </div>
  );
}