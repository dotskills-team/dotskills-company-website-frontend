import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

export function ServicesHero() {
  return (
    <section className="relative isolate overflow-hidden bg-primary py-24 text-primary-foreground sm:py-32">
      <div className="absolute -right-32 top-10 h-80 w-80 rounded-full bg-secondary/20 blur-3xl" />
      <div className="absolute -left-24 bottom-0 h-64 w-64 rounded-full bg-secondary/10 blur-3xl" />
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-[1.1fr_.9fr] lg:px-8">
        <div className="relative">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-sm">
            <Sparkles className="h-4 w-4 text-secondary" />
            Digital engineering for modern businesses
          </div>
          <h1 className="max-w-4xl text-4xl font-semibold tracking-tight sm:text-5xl lg:text-7xl">
            Digital Solutions Built for Modern Businesses
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-white/70 sm:text-lg">
            From custom software to AI-powered solutions, we help businesses build scalable, secure and high-performance digital products.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href="/contact" className="inline-flex items-center justify-center gap-2 rounded-xl bg-secondary px-5 py-3 font-medium text-secondary-foreground transition hover:-translate-y-0.5">
              Start a Project <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="#services" className="inline-flex items-center justify-center rounded-xl border border-white/20 px-5 py-3 font-medium transition hover:bg-white/10">
              Explore Services
            </Link>
          </div>
        </div>
        <div className="relative mx-auto aspect-square w-full max-w-lg">
          <div className="absolute inset-8 rounded-[2rem] border border-secondary/30 bg-white/[0.04] shadow-2xl shadow-secondary/10" />
          <div className="absolute inset-20 rounded-[1.5rem] border border-white/10 bg-gradient-to-br from-secondary/15 to-transparent" />
          <div className="absolute left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-3xl bg-secondary/20 blur-xl" />
          <div className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-2xl border border-secondary/40 bg-primary shadow-xl">
            <Sparkles className="h-8 w-8 text-secondary" />
          </div>
        </div>
      </div>
    </section>
  );
}
