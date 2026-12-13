"use client";

import { motion } from "framer-motion";
import { Check, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";

import { Container } from "@/components/shared/container";
import { AiBackground, Eyebrow, useRise } from "@/components/shared/ai-ui";
import CalendlyBooking from "./../CalendlyBooking";
import { CONTACT } from "../home.content";
import { QuoteButton } from "../HomeCtas";

const COVER = [
  "Understand your goals, challenges and current setup.",
  "Share honest ideas and possible approaches.",
  "Outline clear next steps, timeline and budget range.",
];

export default function CallToAction() {
  const rise = useRise();

  const contacts = [
    { icon: Phone, label: "Phone / WhatsApp", value: CONTACT.phone, href: "tel:" + CONTACT.phoneIntl },
    { icon: Mail, label: "Email", value: CONTACT.email, href: "mailto:" + CONTACT.email },
    { icon: MapPin, label: "Office", value: CONTACT.city },
  ];

  return (
    <section
      id="contact"
      className="relative isolate overflow-hidden border-t border-border bg-background py-16 sm:py-20 lg:py-16 lap:py-20 desk:py-28"
    >
      <AiBackground />
      {/* ambient glows */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-40 top-24 -z-10 size-[30rem] rounded-full bg-[color:var(--ai-blue)]/10 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 bottom-0 -z-10 size-[30rem] rounded-full bg-[color:var(--ai-violet)]/10 blur-3xl"
      />

      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:gap-9 xl:gap-10 lap:gap-14 desk:gap-20">
          {/* ───────── LEFT: pitch + contact ───────── */}
          <motion.div {...rise()} className="lg:sticky lg:top-28 lg:self-start">
            <Eyebrow>Start Your Project</Eyebrow>

            <h2 className="mt-5 text-[2.6rem] font-black leading-[0.96] tracking-[-0.05em] text-foreground sm:text-5xl lg:text-[2.6rem] lap:text-[3rem] desk:text-[3.6rem]">
              Let&apos;s Build Your Next
              <span className="ai-text-gradient block">Software Project</span>
            </h2>

            <p className="mt-6 max-w-xl text-sm leading-7 text-muted-foreground sm:text-base lg:text-[15px] lap:text-base desk:text-lg lg:leading-8">
              Tell us what you want to build. You will get a clear plan, timeline and fixed quote, with no
              obligation.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <QuoteButton />
              <span className="text-sm text-muted-foreground">or book a free consultation</span>
            </div>

            {/* contact cards */}
            <address className="mt-10 grid gap-3 not-italic sm:grid-cols-2 lg:grid-cols-1">
              {contacts.map(({ icon: Icon, label, value, href }) => {
                const body = (
                  <>
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-secondary/10 text-secondary transition-colors duration-300 group-hover:bg-secondary group-hover:text-secondary-foreground">
                      <Icon className="size-4" aria-hidden />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-muted-foreground">
                        {label}
                      </span>
                      <span className="mt-0.5 block truncate text-sm font-semibold text-foreground">{value}</span>
                    </span>
                  </>
                );
                const cls =
                  "group flex items-center gap-3 rounded-2xl border border-border bg-background/80 p-3.5 backdrop-blur transition-all duration-300 hover:border-secondary/30 hover:shadow-[0_16px_40px_-24px] hover:shadow-secondary/40";
                return href ? (
                  <a key={label} href={href} className={cls}>
                    {body}
                  </a>
                ) : (
                  <div key={label} className={cls}>
                    {body}
                  </div>
                );
              })}
            </address>

            {/* what we'll cover */}
            <div className="mt-6 rounded-2xl border border-border bg-background/80 p-5 backdrop-blur sm:p-6">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
                What we&apos;ll cover
              </p>
              <ul className="mt-4 space-y-3">
                {COVER.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
                      <Check className="size-3" aria-hidden />
                    </span>
                    <span className="text-sm leading-6 text-foreground/80">{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 flex items-start gap-2 border-t border-border pt-4 text-xs leading-5 text-muted-foreground">
                <ShieldCheck className="mt-0.5 size-4 shrink-0 text-secondary" aria-hidden />
                Your details are used only to prepare for our conversation. We reply within one business day.
              </p>
            </div>
          </motion.div>

          {/* ───────── RIGHT: calendar ───────── */}
          <motion.div {...rise(0.1, 24)} id="schedule" className="min-w-0 scroll-mt-26">
            <CalendlyBooking className="" />

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs leading-5 text-muted-foreground">
                Can&apos;t find a suitable time? Email us and we&apos;ll arrange one.
              </p>
              <div className="flex items-center gap-2 text-xs font-medium text-foreground">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-[color:var(--ai-blue)]/40" />
                  <span className="relative inline-flex size-2 rounded-full bg-[color:var(--ai-blue)]" />
                </span>
                Secure scheduling
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
