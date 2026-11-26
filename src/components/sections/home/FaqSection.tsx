import Link from "next/link";
import { ArrowRight, Mail, MessageCircle, Plus } from "lucide-react";

import { Container } from "@/components/shared/container";
import { Eyebrow } from "@/components/shared/ai-ui";
import { CONSULT_HREF, CONTACT, faqs } from "./home.content";

export default function FaqSection() {
  return (
    <section
      aria-labelledby="faq-heading"
      className="relative isolate overflow-hidden py-16 sm:py-20 lg:py-14 lap:py-18 desk:py-24"
    >
      {/* soft background accent */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-40 top-20 -z-10 size-[28rem] rounded-full bg-[color:var(--ai-blue)]/[0.06] blur-3xl"
      />

      <Container>
        <div className="grid items-start gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-10 lap:gap-12 desk:gap-16">
          {/* Left: heading + help card (top-aligned with the FAQ panel) */}
          <div>
            <Eyebrow>FAQ</Eyebrow>
            <h2
              id="faq-heading"
              className="mt-5 text-[2rem] font-black leading-[1.08] tracking-[-0.035em] text-foreground sm:text-4xl lg:text-[2.25rem] lap:text-[2.6rem] desk:text-5xl"
            >
              Frequently Asked <span className="ai-text-gradient">Questions</span>
            </h2>

            <div className="mt-8 overflow-hidden rounded-3xl border border-border bg-background shadow-[0_24px_60px_-36px] shadow-secondary/30">
              <div className="flex items-center gap-3 border-b border-border bg-muted/40 px-6 py-5">
                <span className="flex size-11 items-center justify-center rounded-xl bg-secondary text-secondary-foreground shadow-lg shadow-secondary/25">
                  <MessageCircle className="size-5" aria-hidden />
                </span>
                <p className="text-base font-semibold text-foreground">Still have questions?</p>
              </div>
              <div className="space-y-4 px-6 py-5">
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="flex items-center gap-3 text-sm text-muted-foreground transition-colors hover:text-secondary"
                >
                  <Mail className="size-4 text-secondary" aria-hidden />
                  {CONTACT.email}
                </a>
                <Link
                  href={CONSULT_HREF}
                  className="group inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-secondary px-5 text-sm font-semibold text-secondary-foreground shadow-lg shadow-secondary/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-secondary/90"
                >
                  Book a Free Consultation
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
                </Link>
              </div>
            </div>
          </div>

          {/* Right: fixed-height panel; questions scroll inside it (desktop) */}
          <div className="relative lg:rounded-3xl lg:border lg:border-border lg:bg-muted/20 lg:p-3">
          <div className="space-y-3 lg:max-h-[520px] lg:overflow-y-auto lg:overscroll-contain lg:pr-2 [scrollbar-width:thin] [scrollbar-color:color-mix(in_oklab,var(--secondary)_40%,transparent)_transparent]">
            {faqs.map((f, i) => (
              <details
                key={f.q}
                name="home-faq"
                open={i === 0}
                className="group rounded-2xl border border-border bg-background/70 px-5 transition-all duration-300 hover:border-secondary/30 open:border-secondary/30 open:bg-background open:shadow-[0_20px_50px_-30px] open:shadow-secondary/30 sm:px-6"
              >
                <summary className="flex cursor-pointer list-none items-start gap-4 py-5 [&::-webkit-details-marker]:hidden">
                  <span className="mt-0.5 font-mono text-xs font-bold text-muted-foreground transition-colors group-open:text-secondary">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="flex-1 text-base font-semibold leading-snug tracking-tight text-foreground sm:text-lg">
                    {f.q}
                  </h3>
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-border text-foreground transition-all duration-300 group-open:rotate-45 group-open:border-secondary group-open:bg-secondary group-open:text-secondary-foreground">
                    <Plus className="size-4" aria-hidden />
                  </span>
                </summary>
                <p className="pb-6 pl-8 pr-2 text-sm leading-7 text-muted-foreground sm:pr-12 sm:text-[15px] sm:leading-8">
                  {f.a}
                </p>
              </details>
            ))}
          </div>
          {/* fade at the bottom hints that the list scrolls */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-3 bottom-3 hidden h-12 rounded-b-2xl bg-gradient-to-t from-background to-transparent lg:block"
          />
          </div>
        </div>
      </Container>
    </section>
  );
}
