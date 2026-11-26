"use client";

import { motion } from "framer-motion";
import { MapPin, Quote, Star } from "lucide-react";

import { testimonials, type TestimonialClient } from "../testimonials/testimonials.data";
import { Container } from "@/components/shared/container";
import { AiBackground, Eyebrow, useRise } from "@/components/shared/ai-ui";
import { CtaStrip } from "./HomeCtas";

const reviews: TestimonialClient[] = testimonials.flatMap((g) => g.clients);
const average = reviews.length
  ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
  : "5.0";

const initials = (name: string) =>
  name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

function Stars({ rating, className = "size-4" }: { rating: number; className?: string }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          aria-hidden
          className={`${className} ${i < rating ? "fill-amber-400 text-amber-400" : "text-border"}`}
        />
      ))}
    </div>
  );
}

function Author({ r, dark = false }: { r: TestimonialClient; dark?: boolean }) {
  const place = [r.designation, r.country].filter(Boolean).join(", ");
  return (
    <figcaption className="flex items-center gap-3">
      <span
        className={`flex size-11 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
          dark
            ? "bg-white/10 text-white ring-1 ring-white/20"
            : "bg-gradient-to-br from-[color:var(--ai-blue)]/15 to-[color:var(--ai-violet)]/20 text-secondary ring-1 ring-secondary/15"
        }`}
      >
        {initials(r.name)}
      </span>
      <span className="min-w-0">
        <span className={`block truncate text-sm font-semibold ${dark ? "text-white" : "text-foreground"}`}>
          {r.name}
        </span>
        {place && (
          <span
            className={`mt-0.5 flex items-center gap-1 text-xs ${dark ? "text-white/60" : "text-muted-foreground"}`}
          >
            <MapPin className="size-3" aria-hidden /> {place}
          </span>
        )}
      </span>
    </figcaption>
  );
}

export default function TestimonialsSection() {
  const rise = useRise();
  const [featured, ...rest] = reviews;

  return (
    <section className="relative isolate overflow-hidden py-16 sm:py-20 md:py-24 lg:py-16 lap:py-20 desk:py-28">
      <AiBackground />

      <Container>
        {/* HEADER */}
        <motion.div {...rise()} className="mx-auto mb-12 w-full max-w-3xl text-center lg:mb-10 lap:mb-12 desk:mb-16">
          <Eyebrow>Client Stories</Eyebrow>
          <h2 className="mx-auto mt-5 max-w-[900px] text-[clamp(2rem,5vw,4rem)] font-black leading-[1.05] tracking-[-0.045em] text-foreground">
            What Our <span className="ai-text-gradient">Clients Say</span>
          </h2>
          <div className="ai-hairline mx-auto mt-6 w-24 sm:w-32" />
        </motion.div>

        {/* BENTO GRID */}
        <div className="grid gap-4 sm:gap-5 lg:grid-cols-3">
          {/* Featured review */}
          {featured && (
            <motion.figure
              {...rise(0.05, 24)}
              className="group relative overflow-hidden rounded-[1.75rem] p-7 text-white shadow-[0_40px_90px_-40px] shadow-secondary/50 sm:p-10 lg:col-span-2"
              style={{ backgroundColor: "oklch(0.21 0.03 275)" }}
            >
              <div
                aria-hidden
                className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full bg-[color:var(--ai-blue)]/25 blur-3xl transition-transform duration-700 group-hover:scale-110"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute -bottom-28 -left-20 size-72 rounded-full bg-[color:var(--ai-violet)]/20 blur-3xl"
              />
              <Quote aria-hidden className="relative size-12 text-white/15" />
              <div className="relative mt-4">
                <Stars rating={featured.rating} className="size-5" />
                <blockquote className="mt-5 text-xl font-medium leading-relaxed tracking-[-0.01em] sm:text-2xl lg:text-[1.4rem] lap:text-[1.55rem] desk:text-[1.75rem] lg:leading-[1.45]">
                  “{featured.review}”
                </blockquote>
                <div className="mt-8 border-t border-white/10 pt-6">
                  <Author r={featured} dark />
                </div>
              </div>
            </motion.figure>
          )}

          {/* Rating summary */}
          <motion.div
            {...rise(0.1, 24)}
            className="relative flex flex-col justify-between overflow-hidden rounded-[1.75rem] border border-border bg-background p-7 sm:p-8"
          >
            <div
              aria-hidden
              className="pointer-events-none absolute -right-16 -top-16 size-48 rounded-full bg-gradient-to-br from-[color:var(--ai-blue)]/15 to-[color:var(--ai-violet)]/15 blur-2xl"
            />
            <div className="relative">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                Average client rating
              </p>
              <p className="ai-text-gradient mt-3 text-7xl font-black tracking-tight">{average}</p>
              <Stars rating={Math.round(Number(average))} className="mt-3 size-5" />
            </div>
            <div className="relative mt-8">
              <div className="flex -space-x-2.5">
                {reviews.map((r) => (
                  <span
                    key={r.id}
                    className="flex size-10 items-center justify-center rounded-full border-2 border-background bg-gradient-to-br from-[color:var(--ai-blue)]/20 to-[color:var(--ai-violet)]/25 text-xs font-bold text-secondary"
                    title={r.name}
                  >
                    {initials(r.name)}
                  </span>
                ))}
              </div>
              <p className="mt-3 text-sm text-muted-foreground">
                Based on {reviews.length} client reviews
              </p>
            </div>
          </motion.div>

          {/* Other reviews */}
          {rest.map((r, i) => (
            <motion.figure
              key={r.id}
              {...rise(0.12 + i * 0.06, 24)}
              className="group relative flex flex-col overflow-hidden rounded-[1.75rem] border border-border bg-background/80 p-7 backdrop-blur transition-all duration-500 hover:-translate-y-1 hover:border-secondary/30 hover:shadow-[0_30px_70px_-40px] hover:shadow-secondary/40"
            >
              <span
                aria-hidden
                className="absolute inset-x-7 top-0 h-px bg-gradient-to-r from-transparent via-secondary/40 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              />
              <div className="flex items-center justify-between">
                <Stars rating={r.rating} />
                <Quote aria-hidden className="size-7 text-secondary/15" />
              </div>
              <blockquote className="mt-5 flex-1 text-[15px] leading-7 text-foreground/85">
                “{r.review}”
              </blockquote>
              <div className="mt-6 border-t border-border pt-5">
                <Author r={r} />
              </div>
            </motion.figure>
          ))}
        </div>

        <CtaStrip text="Join the businesses growing with DotSkills." action="consult" />

        {/* BOTTOM META */}
        <motion.div
          {...rise(0.15, 10)}
          className="mt-8 flex w-full flex-col items-center justify-between gap-3 border-t border-border pt-5 sm:mt-10 sm:flex-row sm:gap-5 sm:pt-6 lg:mt-8 lap:mt-10 desk:mt-12"
        >
          <div className="flex items-center gap-2">
            <span className="size-1.5 rounded-full bg-[color:var(--ai-blue)]" />
            <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
              Trusted partnerships
            </p>
          </div>
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            Experience / 001
          </p>
        </motion.div>
      </Container>
    </section>
  );
}
