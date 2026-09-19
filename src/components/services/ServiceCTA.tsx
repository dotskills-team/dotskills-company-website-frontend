import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function ServiceCTA() {
  return (
    <section className="relative overflow-hidden bg-primary py-20 text-primary-foreground sm:py-24">
      <div className="absolute right-0 top-0 h-64 w-64 translate-x-1/3 -translate-y-1/3 rounded-full bg-secondary/20 blur-3xl" />
      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6">
        <h2 className="text-3xl font-semibold tracking-tight sm:text-5xl">Have a Project in Mind?</h2>
        <p className="mx-auto mt-5 max-w-2xl text-white/70">Let's turn your idea into a scalable digital product.</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/contact" className="inline-flex items-center justify-center gap-2 rounded-xl bg-secondary px-5 py-3 font-medium text-secondary-foreground">
            Start a Project <ArrowRight className="h-4 w-4" />
          </Link>
          <Link href="/contact" className="rounded-xl border border-white/20 px-5 py-3 font-medium hover:bg-white/10">Contact Us</Link>
        </div>
      </div>
    </section>
  );
}
