import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Container } from "@/components/shared/container";
import { Eyebrow } from "@/components/shared/ai-ui";
import { portfolio } from "./home.content";

export default function PortfolioHighlightsSection() {
  return (
    <section
      id="featured-projects"
      aria-labelledby="portfolio-heading"
      className="relative border-y border-border bg-muted/30 py-16 sm:py-20 lg:py-14 lap:py-18 desk:py-24"
    >
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <Eyebrow>Selected Work</Eyebrow>
            <h2
              id="portfolio-heading"
              className="mt-5 text-[2rem] font-black leading-[1.08] tracking-[-0.035em] text-foreground sm:text-4xl lg:text-[2.25rem] lap:text-[2.6rem] desk:text-5xl"
            >
              Recent Projects <span className="ai-text-gradient">and Results</span>
            </h2>
            <p className="mt-4 text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
              Real projects for real businesses.
            </p>
          </div>
          <Link
            href="/work"
            className="group inline-flex w-fit items-center gap-2 rounded-full bg-secondary px-6 py-3 text-sm font-semibold text-secondary-foreground transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-secondary/25"
          >
            View our full portfolio
            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="mt-10 overflow-hidden rounded-3xl border border-border bg-background lg:mt-9 lap:mt-11 desk:mt-14">
          <div className="hidden grid-cols-[1.1fr_1fr_1.2fr] gap-6 border-b border-border px-8 py-4 text-[11px] font-bold uppercase tracking-[0.18em] text-muted-foreground md:grid">
            <span>Project</span>
            <span>Industry and location</span>
            <span>What we built</span>
          </div>
          <ul className="divide-y divide-border">
            {portfolio.map((p) => (
              <li
                key={p.project}
                className="grid gap-1.5 px-5 py-5 transition-colors hover:bg-secondary/[0.04] sm:px-8 md:grid-cols-[1.1fr_1fr_1.2fr] md:items-center md:gap-6 md:py-6"
              >
                <h3 className="text-lg font-bold tracking-tight text-foreground sm:text-xl">{p.project}</h3>
                <p className="text-sm text-muted-foreground">
                  {p.industry}
                  {p.location && `, ${p.location}`}
                </p>
                <p className="text-sm font-medium text-foreground">{p.built}</p>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
