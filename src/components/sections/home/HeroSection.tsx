"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Container } from "@/components/shared/container";
import Image from "next/image";
import { TypeAnimation } from "react-type-animation";
import RotatingText from "@/components/animation/rotatingText";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      {/* Background Glow */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-secondary/10 blur-[140px]" />

        <div className="absolute right-0 top-0 h-[520px] w-[520px] rounded-full bg-secondary/5 blur-[180px]" />

        <div className="absolute bottom-0 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-primary/10 blur-[150px]" />
      </div>

      <Container className="relative flex min-h-[92vh] items-center py-20 lg:py-0">
        <div className="grid w-full items-center gap-16 xl:gap-24 lg:grid-cols-2">
          {/* ================= LEFT CONTENT ================= */}

         <div className="max-w-3xl">
  {/* Heading */}
 <h1
  className="
    text-4xl
    font-black
    leading-[1.09]
    tracking-[-0.03em]
    text-foreground

    sm:text-5xl
    md:text-6xl
    lg:text-7xl
    xl:text-8xl
    2xl:text-[96px]
  "
>
    Innovative

  <div className="mt-2 sm:mt-3">
    <RotatingText />
  </div>

    <span className="mt-2 block sm:mt-3">
      for ambitious
    </span>

    <span className="mt-2 block sm:mt-3">
      businesses
    </span>
  </h1>

  {/* Description */}
  <p
    className="
      mt-6
      max-w-2xl
      text-base
      leading-7
      text-muted-foreground

      sm:mt-7
      sm:text-lg
      sm:leading-8

      lg:mt-8
      lg:text-xl
      lg:leading-9
    "
  >
    We build premium websites, scalable web applications,
    SaaS platforms, ERP systems and digital products that
    help businesses grow faster with modern technology.
  </p>

  {/* CTA */}
  <div
    className="
      mt-8
      flex
      flex-wrap
      items-center
      gap-4

      sm:mt-10
      sm:gap-5

      lg:mt-12
      lg:gap-6
    "
  >
    <Link
      href="/contact"
      className="
        inline-flex
        items-center
        gap-2.5
        rounded-full
        bg-secondary
        px-6
        py-3
        text-sm
        font-semibold
        text-secondary-foreground
        shadow-lg
        shadow-secondary/20
        transition-all
        duration-300
        hover:-translate-y-1
        hover:bg-secondary/90

        sm:px-7
        sm:py-3.5
        sm:text-base

        lg:px-8
        lg:py-4
      "
    >
      Start Project
      <ArrowRight className="size-4 sm:size-5" />
    </Link>

    <Link
      href="/services"
      className="
        inline-flex
        items-center
        gap-2.5
        text-sm
        font-semibold
        text-foreground
        transition-colors
        hover:text-secondary

        sm:text-base
      "
    >
      View Services
      <ArrowRight className="size-4 sm:size-5" />
    </Link>
  </div>
</div>
          {/* ================= RIGHT CONTENT ================= */}

           <div className="relative hidden h-[720px] items-center justify-center lg:flex">
            <div className="absolute h-[520px] w-[520px] rounded-full bg-secondary/10 blur-[140px]" />

            <div className="absolute h-[520px] w-[520px] rounded-full border border-secondary/15" />

            <div className="absolute h-[420px] w-[420px] rounded-full border border-border/60" />

            <div className="relative z-20 flex h-[420px] w-[320px] rotate-12 items-center justify-center rounded-[42px] border border-border/70 bg-card/50 shadow-[0_30px_80px_rgba(0,0,0,0.15)] backdrop-blur-3xl transition-transform duration-500 hover:rotate-6 hover:scale-105">
              <div className="absolute inset-6 rounded-[32px] bg-gradient-to-br from-secondary via-secondary to-primary opacity-95" />

              <div className="absolute inset-0 rounded-[42px] bg-secondary/20 blur-3xl" />

              <div className="absolute -right-8 top-10 h-20 w-20 rounded-full border border-border bg-card/70 backdrop-blur-xl" />

              <div className="absolute -left-6 bottom-12 h-14 w-14 rounded-full bg-secondary/40 blur-xl" />

              <div className="absolute left-10 top-10 h-24 w-px bg-border" />

              <div className="absolute bottom-12 right-12 h-20 w-px bg-border" />

              <div className="relative z-10 text-center text-white">
                <h3 className="text-5xl font-black">AI</h3>

                <p className="mt-3 text-sm font-medium uppercase tracking-[0.35em] text-white/80">
                  Software
                </p>
              </div>
            </div>

            <div className="absolute left-2 top-24 rounded-3xl border border-border bg-card/70 px-6 py-5 shadow-xl backdrop-blur-xl">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-secondary">
                Performance
              </p>

              <h3 className="mt-2 text-3xl font-bold text-foreground">
                +240%
              </h3>

              <p className="mt-2 text-sm text-muted-foreground">
                Business Growth
              </p>
            </div>

            <div className="absolute bottom-24 right-0 rounded-3xl border border-border bg-card/70 px-6 py-5 shadow-xl backdrop-blur-xl">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-secondary">
                Clients
              </p>

              <h3 className="mt-2 text-3xl font-bold text-foreground">
                500+
              </h3>

              <p className="mt-2 text-sm text-muted-foreground">
                Worldwide
              </p>
            </div>

            <div className="absolute right-14 top-10 rounded-2xl border border-border bg-card/60 px-5 py-4 backdrop-blur-xl">
              <p className="text-xs uppercase tracking-[0.25em] text-secondary">
                Success
              </p>

              <h3 className="mt-2 text-2xl font-bold text-foreground">
                99%
              </h3>
            </div>

            <div className="absolute right-12 top-24 grid grid-cols-4 gap-3">
              {Array.from({ length: 16 }).map((_, index) => (
                <span
                  key={index}
                  className="h-1.5 w-1.5 rounded-full bg-secondary/60"
                />
              ))}
            </div>
            <div className="absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center">
            <span className="animate-gradient mt-2 block bg-gradient-to-r from-secondary via-secondary to-primary bg-clip-text text-transparent">

                Scroll
              </span>

              <div className="flex h-14 w-8 justify-center rounded-full border border-border">
                <span className="mt-2 h-3 w-1 animate-bounce rounded-full bg-secondary" />
              </div>
            </div>
          </div>  
          
        </div>
      </Container>
    </section>
  );
}