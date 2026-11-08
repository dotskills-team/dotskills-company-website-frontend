"use client";

import { motion } from "framer-motion";
import {
  CalendarDays,
  Check,
  Clock3,
  Globe2,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Video,
} from "lucide-react";

import { Container } from "@/components/shared/container";
import { AiBackground, Eyebrow, useRise } from "@/components/shared/ai-ui";
import CalendlyBooking from "./../CalendlyBooking";
import { CONTACT } from "../home.content";
import { QuoteButton } from "../HomeCtas";

export default function CallToAction() {
  const rise = useRise();

  return (
    <section
  id="contact"
  className="relative isolate overflow-hidden border-t border-border bg-background py-16 sm:py-20 lg:py-24"
>
      <AiBackground />

      <Container>
        <div className="px-4 sm:px-6 lg:px-0">
          {/* ───────── HEADER ───────── */}
          <motion.div {...rise()} className="max-w-4xl">
            <Eyebrow>Start Your Project</Eyebrow>

            <h2 className="mt-5 text-[2.7rem] font-black leading-[0.94] tracking-[-0.055em] text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
              Let&apos;s Build Your Next
              <span className="ai-text-gradient block">Software Project</span>
            </h2>

            <p className="mt-6 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base lg:text-lg lg:leading-8">
              Tell us what you want to build. You will get a clear plan,
              timeline and fixed quote, with no obligation.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <QuoteButton />
              <span className="text-sm text-muted-foreground">or book a free consultation below</span>
            </div>

            <address className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm not-italic text-muted-foreground sm:text-base">
              <a href={"tel:" + CONTACT.phoneIntl} className="inline-flex items-center gap-2 hover:text-secondary">
                <Phone className="size-4 text-secondary" aria-hidden /> Phone / WhatsApp: {CONTACT.phone}
              </a>
              <a href={"mailto:" + CONTACT.email} className="inline-flex items-center gap-2 hover:text-secondary">
                <Mail className="size-4 text-secondary" aria-hidden /> {CONTACT.email}
              </a>
              <span className="inline-flex items-center gap-2">
                <MapPin className="size-4 text-secondary" aria-hidden /> Office: {CONTACT.city}
              </span>
            </address>
          </motion.div>

          {/* ───────── BOOKING GRID ───────── */}
          {/* <div className="mt-12 grid gap-6 lg:mt-16 lg:grid-cols-[360px_minmax(0,1fr)] lg:gap-8 xl:grid-cols-[400px_minmax(0,1fr)]"> */}
            {/* LEFT: content */}
            {/* <motion.aside
              {...rise(0.05, 24)}
              className="flex flex-col gap-6 lg:sticky lg:top-24 lg:self-start"
            >
            
              <div className="overflow-hidden rounded-2xl border border-border bg-background/70 backdrop-blur">
                <div className="flex items-center gap-3 border-b border-border p-5">
                  <div className="flex size-11 items-center justify-center rounded-xl border border-border bg-background shadow-sm">
                    <CalendarDays className="size-5 text-secondary" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">
                      Discovery Call
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Free · No commitment
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1">
                  <BookingMeta
                    icon={<Clock3 className="size-4" />}
                    label="Duration"
                    value="30 minutes"
                  />
                  <BookingMeta
                    icon={<Video className="size-4" />}
                    label="Format"
                    value="Video call"
                  />
                  <BookingMeta
                    icon={<Globe2 className="size-4" />}
                    label="Timezone"
                    value="Auto-detected"
                  />
                </div>
              </div>

             
              <div className="rounded-2xl border border-border bg-background/70 p-5 backdrop-blur sm:p-6">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
                  What we&apos;ll cover
                </p>

                <div className="mt-5 space-y-4">
                  <BookingCheck>
                    Understand your goals, challenges and current setup.
                  </BookingCheck>
                  <BookingCheck>
                    Share honest ideas and possible approaches.
                  </BookingCheck>
                  <BookingCheck>
                    Outline clear next steps, timeline and budget range.
                  </BookingCheck>
                </div>
              </div>

           
              <div className="flex items-start gap-3 rounded-2xl border border-dashed border-border p-4">
                <ShieldCheck className="mt-0.5 size-5 shrink-0 text-secondary" />
                <p className="text-xs leading-5 text-muted-foreground">
                  Your details are used only to prepare for our conversation.
                  We reply within one business day.
                </p>
              </div>
            </motion.aside> */}

            {/* RIGHT: calendar */}
        
              {/* Gradient border */}
              {/* <div className="pointer-events-none absolute -inset-px rounded-[1.6rem] bg-gradient-to-br from-[color:var(--ai-blue)]/50 via-border to-secondary/40 opacity-70 blur-[1px]" />
              <div className="relative rounded-[1.5rem] bg-background p-1.5 shadow-xl sm:p-2"> */}
                <CalendlyBooking />
        
          {/* </div> */}

          {/* ───────── FOOTER NOTE ───────── */}
          <motion.div
            {...rise(0.15, 20)}
            className="mt-8 flex flex-col gap-3 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between"
          >
            <p className="text-xs leading-5 text-muted-foreground">
              Can&apos;t find a suitable time? Email us and we&apos;ll arrange
              one.
            </p>

            <div className="flex items-center gap-2 text-xs font-medium text-foreground">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-[color:var(--ai-blue)]/40" />
                <span className="relative inline-flex size-2 rounded-full bg-[color:var(--ai-blue)]" />
              </span>
              Secure scheduling
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

/* ───────── META ───────── */
function BookingMeta({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-3 border-b border-border p-4 last:border-b-0 sm:border-b-0 sm:border-r sm:last:border-r-0 lg:border-b lg:border-r-0 lg:last:border-b-0">
      <div className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-border bg-background text-secondary">
        {icon}
      </div>
      <div className="min-w-0">
        <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
          {label}
        </p>
        <p className="mt-1 truncate text-sm font-semibold text-foreground">
          {value}
        </p>
      </div>
    </div>
  );
}

/* ───────── CHECK ITEM ───────── */
function BookingCheck({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-3">
      <div className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-secondary/10 text-secondary">
        <Check className="size-3" />
      </div>
      <span className="text-xs leading-5 text-muted-foreground sm:text-sm">
        {children}
      </span>
    </div>
  );
}