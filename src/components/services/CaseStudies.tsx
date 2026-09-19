import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { caseStudies } from "@/data/case-studies";

export function CaseStudies() {
  return (
    <section className="bg-background py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-secondary">Selected work</p>
            <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">Featured Case Studies</h2>
          </div>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {caseStudies.map((item) => (
            <article key={item.name} className="overflow-hidden rounded-2xl border bg-card">
              <div className="relative aspect-[16/10] bg-muted">
                <Image src={item.image} alt={item.name} fill className="object-cover" />
              </div>
              <div className="p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-secondary">{item.industry}</p>
                <h3 className="mt-2 text-xl font-semibold">{item.name}</h3>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">{item.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {item.technologies.map((tech) => <span key={tech} className="rounded-full bg-muted px-2.5 py-1 text-xs">{tech}</span>)}
                </div>
                <Link href="#" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold">View Case Study <ArrowUpRight className="h-4 w-4" /></Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
