import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Service } from "@/data/types";
import { ServiceIcon } from "./Icon";

export function ServiceDetailsHero({ service }: { service: Service }) {
  return (
    <section className="relative overflow-hidden bg-primary py-16 text-primary-foreground sm:py-24">
      <div className="absolute right-0 top-0 h-96 w-96 translate-x-1/3 -translate-y-1/3 rounded-full bg-secondary/20 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-10 flex items-center gap-2 text-sm text-white/60">
          <Link href="/" className="hover:text-white">Home</Link><span>/</span>
          <Link href="/services" className="hover:text-white">Services</Link><span>/</span>
          <span className="text-white/90">{service.title}</span>
        </nav>
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_.9fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-secondary">{service.category}</p>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl lg:text-[2.6rem] lap:text-[3.1rem] desk:text-6xl">{service.title}</h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-white/70 sm:text-lg">{service.description}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/contact" className="inline-flex items-center justify-center gap-2 rounded-xl bg-secondary px-5 py-3 font-medium text-secondary-foreground">Start a Project <ArrowRight className="h-4 w-4" /></Link>
              <Link href="/services" className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 px-5 py-3 font-medium hover:bg-white/10"><ArrowLeft className="h-4 w-4" /> All Services</Link>
            </div>
          </div>
          <div className="flex aspect-square items-center justify-center rounded-[2rem] border border-white/10 bg-white/[0.04]">
            <div className="flex h-28 w-28 items-center justify-center rounded-3xl border border-secondary/40 bg-secondary/10 text-secondary shadow-2xl shadow-secondary/10">
              <ServiceIcon name={service.icon} className="h-12 w-12" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
