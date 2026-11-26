import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

import { Container } from "@/components/shared/container";
import { AiBackground, Eyebrow } from "@/components/shared/ai-ui";
import { reasons, stats } from "./home.content";
import { CtaStrip } from "./HomeCtas";

export default function WhyChooseSection() {
  return (
    <section aria-labelledby="why-heading" className="relative isolate overflow-hidden py-16 sm:py-20 lg:py-14 lap:py-18 desk:py-24">
      <AiBackground />
      <Container>
        <div className="grid items-start gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-10 lap:gap-12 desk:gap-16">
          <div>
            <Eyebrow>Why DotSkills</Eyebrow>
            <h2
              id="why-heading"
              className="mt-5 text-[2rem] font-black leading-[1.08] tracking-[-0.035em] text-foreground sm:text-4xl lg:text-[2.1rem] lap:text-[2.4rem] desk:text-[2.75rem]"
            >
              Why Businesses Choose DotSkills as Their{" "}
              <span className="ai-text-gradient">Software Development Company in Bangladesh</span>
            </h2>

            <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border">
              {stats.map((s) => (
                <div key={s.label} className="bg-background p-5 sm:p-6">
                  <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                    {s.label}
                  </dt>
                  <dd className="ai-text-gradient mt-2 text-4xl font-black tracking-tight sm:text-5xl">
                    {s.value}
                  </dd>
                </div>
              ))}
            </dl>

            <Link
              href="/about"
              className="mt-6 inline-block text-sm font-semibold text-secondary underline-offset-4 hover:underline"
            >
              Meet our development team
            </Link>
          </div>

          {/* Right: fixed-height panel; reasons scroll inside it (desktop) */}
          <div className="relative lg:rounded-3xl lg:border lg:border-border lg:bg-muted/20 lg:p-3">
          <ol className="space-y-3 lg:max-h-[520px] lg:overflow-y-auto lg:overscroll-contain lg:pr-2 [scrollbar-width:thin] [scrollbar-color:color-mix(in_oklab,var(--secondary)_40%,transparent)_transparent]">
            {reasons.map((r) => (
              <li
                key={r.title}
                className="flex gap-4 rounded-2xl border border-border bg-background/70 p-5 transition-all duration-300 hover:border-secondary/30 hover:bg-background hover:shadow-[0_20px_50px_-30px] hover:shadow-secondary/30 sm:gap-5 sm:p-6"
              >
                <CheckCircle2 className="mt-1 size-6 shrink-0 text-secondary" aria-hidden />
                <div>
                  <h3 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">{r.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">{r.body}</p>
                </div>
              </li>
            ))}
          </ol>
          {/* fade at the bottom hints that the list scrolls */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-3 bottom-3 hidden h-12 rounded-b-2xl bg-gradient-to-t from-background to-transparent lg:block"
          />
          </div>
        </div>

        <CtaStrip text="Ready to see what your project would cost?" action="quote" />
      </Container>
    </section>
  );
}
