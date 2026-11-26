"use client";

import type { MouseEvent } from "react";
import {
  ArrowUpRight,
  Check,
  Factory,
  GraduationCap,
  Leaf,
  ShoppingBag,
  Sparkles,
  Truck,
  type LucideIcon,
} from "lucide-react";

import { Container } from "@/components/shared/container";
import { AiBackground, Eyebrow } from "@/components/shared/ai-ui";
import { industries } from "./home.content";

const pad = (n: number) => String(n).padStart(2, "0");

/* One icon per industry, matched by keyword (falls back to a generic icon). */
const ICONS: [RegExp, LucideIcon][] = [
  [/clean|home/i, Sparkles],
  [/transport|ride/i, Truck],
  [/engineer|labour/i, Factory],
  [/energy/i, Leaf],
  [/retail|commerce/i, ShoppingBag],
  [/educat/i, GraduationCap],
];
/* Cursor-following spotlight: writes the pointer position into CSS vars. */
const spot = (e: MouseEvent<HTMLElement>) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
};

/* What we typically build for each industry (shown as a short checklist). */
const FEATURES: [RegExp, string[]][] = [
  [/clean|home/i, ["Service & area pages", "Online booking and quote forms", "WhatsApp click-to-chat"]],
  [/transport|ride/i, ["Online ride booking", "Fare and route details", "Instant booking confirmations"]],
  [/engineer|labour/i, ["Project and service showcases", "Lead-capture enquiry forms", "Certifications & past work"]],
  [/energy/i, ["Clear product & service pages", "Enquiry and site-survey forms", "Simple explainers for technical offers"]],
  [/retail|commerce/i, ["bKash, Nagad & card payments", "Courier integration", "POS and stock in one place"]],
  [/educat/i, ["Admissions, fees & results", "Parent and teacher access", "Course and batch pages"]],
];
const featuresFor = (name: string) => FEATURES.find(([re]) => re.test(name))?.[1] ?? [];

const iconFor = (name: string) => ICONS.find(([re]) => re.test(name))?.[1] ?? Sparkles;

export default function IndustriesSection() {
  return (
    <section
      aria-labelledby="industries-heading"
      className="relative isolate overflow-hidden border-y border-border bg-muted/30 py-16 sm:py-20 lg:py-16 lap:py-20 desk:py-28"
    >
      <AiBackground />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 top-10 -z-10 size-[30rem] rounded-full bg-[color:var(--ai-violet)]/10 blur-3xl"
      />

      <Container>
        <div className="grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-end lg:gap-9 lap:gap-11 desk:gap-14">
          <div>
            <Eyebrow>Industries</Eyebrow>
            <h2
              id="industries-heading"
              className="mt-5 text-[2rem] font-black leading-[1.08] tracking-[-0.035em] text-foreground sm:text-4xl lg:text-[2.25rem] lap:text-[2.6rem] desk:text-5xl"
            >
              Industries <span className="ai-text-gradient">We Serve</span>
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8 lg:ml-auto">
            We have shipped projects for service businesses, transport, engineering and energy
            companies. Each industry gets features matched to how it earns money.
          </p>
        </div>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:gap-4 desk:gap-5 lg:mt-10 lap:mt-12 desk:mt-16 lg:grid-cols-3">
          {industries.map((item, i) => {
            const Icon = iconFor(item.industry);
            const featured = false; // all cards equal size
            return (
              <li
                key={item.industry}
                onMouseMove={spot}
                className={`group relative flex flex-col overflow-hidden rounded-[1.75rem] border p-6 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_30px_70px_-40px] hover:shadow-secondary/50 sm:p-7 lg:p-5 lap:p-6 desk:p-7 ${
                  featured
                    ? "border-white/10 text-white sm:col-span-2 lg:row-span-2 lg:p-7 lap:p-8 desk:p-10"
                    : "border-border bg-background/80 backdrop-blur hover:border-secondary/30"
                }`}
                style={featured ? { backgroundColor: "oklch(0.21 0.03 275)" } : undefined}
              >
                {/* spotlight that follows the cursor */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  style={{
                    background: featured
                      ? "radial-gradient(420px circle at var(--mx) var(--my), color-mix(in oklab, var(--ai-blue) 30%, transparent), transparent 60%)"
                      : "radial-gradient(320px circle at var(--mx) var(--my), color-mix(in oklab, var(--ai-blue) 12%, transparent), transparent 60%)",
                  }}
                />
                {featured && (
                  <>
                    <span aria-hidden className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full bg-[color:var(--ai-blue)]/25 blur-3xl" />
                    <span aria-hidden className="pointer-events-none absolute -bottom-24 -left-16 size-72 rounded-full bg-[color:var(--ai-violet)]/20 blur-3xl" />
                    <span aria-hidden className="ai-grid pointer-events-none absolute inset-0 text-white opacity-[0.05]" />
                  </>
                )}
                {/* hover glow + top accent line */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute -right-16 -top-16 size-44 rounded-full bg-gradient-to-br from-[color:var(--ai-blue)]/20 to-[color:var(--ai-violet)]/20 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                />
                <span
                  aria-hidden
                  className="absolute inset-x-7 top-0 h-px bg-gradient-to-r from-transparent via-secondary/50 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                />
                {/* big faint number */}
                <span
                  aria-hidden
                  className={`pointer-events-none absolute -bottom-3 right-4 font-mono font-black transition-colors duration-500 ${
                    featured
                      ? "text-[11rem] lg:text-[7.5rem] lap:text-[9rem] desk:text-[11rem] leading-none text-white/[0.09] group-hover:text-white/[0.14]"
                      : "text-8xl lg:text-6xl lap:text-7xl desk:text-8xl leading-none text-foreground/[0.07] group-hover:text-secondary/[0.16]"
                  }`}
                >
                  {pad(i + 1)}
                </span>

                <div className="relative flex items-start justify-between">
                  <span className="flex size-12 lg:size-10 desk:size-12 items-center justify-center rounded-2xl lg:rounded-xl desk:rounded-2xl bg-secondary/10 text-secondary ring-1 ring-secondary/15 transition-all duration-500 group-hover:scale-110 group-hover:bg-secondary group-hover:text-secondary-foreground group-hover:shadow-lg group-hover:shadow-secondary/30">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-1 font-mono text-[11px] font-bold transition-colors ${
                      featured
                        ? "bg-white/10 text-white/80 ring-1 ring-white/15"
                        : "bg-muted text-foreground/60 group-hover:bg-secondary/10 group-hover:text-secondary"
                    }`}
                  >
                    {pad(i + 1)}
                  </span>
                </div>

                <h3 className={`relative mt-6 lg:mt-4 desk:mt-6 font-bold tracking-tight ${featured ? "max-w-[22rem] text-3xl text-white lg:text-[1.75rem] lap:text-[2.1rem] desk:text-5xl lg:leading-[1.1]" : "text-xl text-foreground sm:text-2xl lg:text-lg lap:text-xl desk:text-2xl"}`}>
                  {item.industry}
                </h3>
                <p className={`relative mt-2 text-sm leading-7 sm:text-[15px] lg:text-sm lg:leading-6 desk:text-[15px] desk:leading-7 ${featured ? "text-white/70 lg:mt-3 lap:text-[15px] desk:text-lg" : "text-muted-foreground"}`}>
                  {item.built}
                </p>

                {/* what we build — checklist */}
                <ul className={`relative mt-4 lg:mt-3 desk:mt-4 space-y-2 lg:space-y-1.5 desk:space-y-2 ${featured ? "max-w-[22rem]" : ""}`}>
                  {featuresFor(item.industry).map((f) => (
                    <li key={f} className={`flex items-start gap-2 text-[13px] lg:text-xs desk:text-[13px] leading-5 ${featured ? "text-white/80" : "text-foreground/75"}`}>
                      <span
                        className={`mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full ${
                          featured ? "bg-white/15 text-white" : "bg-secondary/10 text-secondary"
                        }`}
                      >
                        <Check className="size-2.5" aria-hidden />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>

                <div className="relative mt-auto flex items-end justify-between gap-3 pt-6 lg:pt-4 desk:pt-6">
                  {item.examples ? (
                    <p className="flex flex-wrap gap-1.5">
                      {item.examples.split(/,(?!\s*(?:New Zealand|UAE|Bangladesh))\s*/).map((ex) => (
                        <span
                          key={ex}
                          className={`rounded-full border px-2.5 py-1 text-[11px] font-semibold ${featured ? "border-white/15 bg-white/10 text-white/85" : "border-border bg-muted/50 text-foreground/75"}`}
                        >
                          {ex.trim()}
                        </span>
                      ))}
                    </p>
                  ) : (
                    <span />
                  )}
                  <span
                    className={`flex size-9 shrink-0 items-center justify-center rounded-full border transition-all duration-500 group-hover:-rotate-45 group-hover:border-transparent group-hover:bg-secondary group-hover:text-secondary-foreground ${
                      featured ? "border-white/20 text-white" : "border-border text-foreground"
                    }`}
                  >
                    <ArrowUpRight className="size-4" aria-hidden />
                  </span>
                </div>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}

