import { Plus } from "lucide-react";

import { Container } from "@/components/shared/container";
import { Eyebrow } from "@/components/shared/ai-ui";
import { faqs } from "./home.content";

export default function FaqSection() {
  return (
    <section aria-labelledby="faq-heading" className="relative py-16 sm:py-20 lg:py-24">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <Eyebrow>FAQ</Eyebrow>
            <h2
              id="faq-heading"
              className="mt-5 text-[2rem] font-black leading-[1.08] tracking-[-0.035em] text-foreground sm:text-4xl lg:text-5xl"
            >
              Frequently Asked <span className="ai-text-gradient">Questions</span>
            </h2>
          </div>

          <div className="divide-y divide-border border-y border-border">
            {faqs.map((f, i) => (
              <details key={f.q} className="group py-2" open={i === 0}>
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-4 [&::-webkit-details-marker]:hidden">
                  <h3 className="text-base font-bold leading-snug tracking-tight text-foreground sm:text-lg lg:text-xl">
                    {f.q}
                  </h3>
                  <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full border border-border text-foreground transition-all duration-300 group-open:rotate-45 group-open:border-secondary group-open:bg-secondary group-open:text-secondary-foreground">
                    <Plus className="size-4" aria-hidden />
                  </span>
                </summary>
                <p className="pb-5 pr-12 text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
                  {f.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
