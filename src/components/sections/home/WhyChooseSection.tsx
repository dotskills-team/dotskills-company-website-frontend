import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

import { Container } from "@/components/shared/container";
import { AiBackground, Eyebrow } from "@/components/shared/ai-ui";
import { reasons, stats } from "./home.content";
import { CtaStrip } from "./HomeCtas";

export default function WhyChooseSection() {
  return (
    <section aria-labelledby="why-heading" className="relative isolate overflow-hidden py-16 sm:py-20 lg:py-24">
      <AiBackground />
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Eyebrow>Why DotSkills</Eyebrow>
            <h2
              id="why-heading"
              className="mt-5 text-[2rem] font-black leading-[1.08] tracking-[-0.035em] text-foreground sm:text-4xl lg:text-[2.75rem]"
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

          <ol className="divide-y divide-border border-y border-border">
            {reasons.map((r) => (
              <li key={r.title} className="flex gap-4 py-7 sm:gap-6 sm:py-8">
                <CheckCircle2 className="mt-1 size-6 shrink-0 text-secondary" aria-hidden />
                <div>
                  <h3 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">{r.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">{r.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <CtaStrip text="Ready to see what your project would cost?" action="quote" />
      </Container>
    </section>
  );
}
