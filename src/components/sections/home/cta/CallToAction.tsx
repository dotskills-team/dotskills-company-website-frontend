"use client";

import { motion } from "framer-motion";
import {
  ArrowDownRight,
  ArrowUpRight,
  CalendarDays,
  Check,
  Clock3,
  Sparkles,
} from "lucide-react";

import { Container } from "@/components/shared/container";
import BookingSidebar from "./BookingSidebar";
import Calendar from "./Calendar";
import TimeSlots from "./TimeSlots";

export default function CallToAction() {
  return (
    <section className="relative overflow-hidden border-t border-border bg-background py-24 sm:py-28 lg:py-36">
      {/* =========================================================
          BACKGROUND
      ========================================================= */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        {/* Editorial grid */}
        <div
          className="
            absolute inset-0 opacity-[0.025]
            [background-image:linear-gradient(to_right,currentColor_1px,transparent_1px),linear-gradient(to_bottom,currentColor_1px,transparent_1px)]
            [background-size:72px_72px]
          "
        />

        {/* Accent glow */}
        <div className="absolute left-1/2 top-0 size-[520px] -translate-x-1/2 rounded-full bg-secondary/5 blur-[150px]" />

        <div className="absolute -bottom-40 -left-40 size-[420px] rounded-full bg-secondary/5 blur-[150px]" />

        <div className="absolute right-[-180px] top-1/3 size-[460px] rounded-full bg-secondary/5 blur-[160px]" />
      </div>

      <Container>
        <div className="px-4 sm:px-6 lg:px-0">
          {/* =====================================================
              HEADER
          ===================================================== */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end"
          >
            {/* Main heading */}
            <div className="max-w-4xl">
              <div className="mb-7 flex items-center gap-4">
                <span className="h-px w-10 bg-secondary sm:w-14" />

                <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-secondary sm:text-xs">
                  Start a Conversation
                </p>
              </div>

              <h2
                className="
                  text-4xl
                  font-black
                  leading-[0.94]
                  tracking-[-0.05em]
                  text-foreground

                  sm:text-5xl
                  md:text-6xl
                  lg:text-7xl
                  xl:text-[82px]
                "
              >
                Let&apos;s talk about
                <span className="block text-muted-foreground">
                  what comes next.
                </span>
              </h2>

              <p className="mt-7 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base lg:text-lg">
                Tell us what you&apos;re building, what&apos;s challenging you,
                or where you want to go next. We&apos;ll use the call to
                understand your goals and explore the right way forward.
              </p>
            </div>

            {/* Side message */}
            <div className="hidden max-w-[230px] lg:block">
              <div className="flex size-12 items-center justify-center rounded-full border border-border bg-background">
                <CalendarDays className="size-5 text-secondary" />
              </div>

              <p className="mt-5 text-sm font-semibold leading-6 text-foreground">
                Choose a time that works for you.
              </p>

              <p className="mt-2 text-xs leading-5 text-muted-foreground">
                No pressure. Just a focused conversation about your project.
              </p>

              <ArrowDownRight className="mt-6 size-5 text-secondary" />
            </div>
          </motion.div>

          {/* =====================================================
              BOOKING EXPERIENCE
          ===================================================== */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-16 sm:mt-20"
          >
            {/* Top information bar */}
            <div className="grid border-x border-t border-border bg-muted/20 sm:grid-cols-3">
              <BookingInfo
                icon={<Clock3 className="size-4" />}
                label="Duration"
                value="30 minutes"
              />

              <BookingInfo
                icon={<CalendarDays className="size-4" />}
                label="Format"
                value="Online meeting"
              />

              <BookingInfo
                icon={<Sparkles className="size-4" />}
                label="Conversation"
                value="Project discovery"
              />
            </div>

            {/* Main booking panel */}
            <div
              className="
                overflow-hidden
                border
                border-border
                bg-background
                shadow-[0_30px_100px_rgba(0,0,0,0.06)]
              "
            >
              <div className="grid lg:grid-cols-[280px_1fr_320px]">
                {/* =================================================
                    LEFT — SERVICE
                ================================================= */}
                <div className="border-b border-border bg-muted/30 p-6 sm:p-8 lg:border-b-0 lg:border-r lg:p-9">
                  <div className="flex size-12 items-center justify-center rounded-2xl bg-secondary text-secondary-foreground shadow-lg shadow-secondary/20">
                    <CalendarDays className="size-5" />
                  </div>

                  <p className="mt-8 text-[10px] font-bold uppercase tracking-[0.25em] text-secondary">
                    Discovery Call
                  </p>

                  <h3 className="mt-3 text-2xl font-bold tracking-[-0.035em] text-foreground">
                    Let&apos;s understand your project.
                  </h3>

                  <p className="mt-4 text-sm leading-6 text-muted-foreground">
                    A focused conversation to understand your goals, scope,
                    challenges, and potential next steps.
                  </p>

                  <div className="mt-8 space-y-3 border-t border-border pt-6">
                    <BookingCheck>
                      Understand your requirements
                    </BookingCheck>

                    <BookingCheck>
                      Discuss technical possibilities
                    </BookingCheck>

                    <BookingCheck>
                      Explore the right approach
                    </BookingCheck>
                  </div>

                  <div className="mt-10 hidden lg:block">
                    <div className="flex items-center justify-between border-t border-border pt-5">
                      <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
                        Session
                      </span>

                      <span className="text-sm font-semibold text-foreground">
                        01 / 01
                      </span>
                    </div>
                  </div>
                </div>

                {/* =================================================
                    CENTER — CALENDAR
                ================================================= */}
                <div className="min-w-0 border-b border-border p-5 sm:p-7 lg:border-b-0 lg:border-r lg:p-8">
                  <div className="mb-7 flex items-end justify-between gap-4">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-secondary">
                        Step 01
                      </p>

                      <h3 className="mt-2 text-xl font-bold tracking-[-0.03em] text-foreground sm:text-2xl">
                        Choose a date
                      </h3>
                    </div>

                    <ArrowUpRight className="size-5 text-muted-foreground" />
                  </div>

                  <Calendar />
                </div>

                {/* =================================================
                    RIGHT — TIME SLOTS
                ================================================= */}
                <div className="min-w-0 p-5 sm:p-7 lg:p-8">
                  <div className="mb-7">
                    <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-secondary">
                      Step 02
                    </p>

                    <h3 className="mt-2 text-xl font-bold tracking-[-0.03em] text-foreground sm:text-2xl">
                      Choose a time
                    </h3>

                    <p className="mt-2 text-sm text-muted-foreground">
                      Select an available time that works for you.
                    </p>
                  </div>

                  <div className="custom-scrollbar h-[420px] overflow-y-auto pr-2 sm:h-[480px] lg:h-[500px]">
                    <TimeSlots />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* =====================================================
              BOTTOM NOTE
          ===================================================== */}
          <div className="mt-8 flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs leading-5 text-muted-foreground">
              Your information is used only to prepare for our conversation.
            </p>

            <div className="flex items-center gap-2 text-xs font-medium text-foreground">
              <span className="size-1.5 rounded-full bg-secondary" />
              Secure scheduling
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

/* =============================================================
   BOOKING INFO
============================================================= */

function BookingInfo({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-4 border-b border-border p-5 last:border-b-0 sm:border-b-0 sm:border-r sm:p-6 sm:last:border-r-0">
      <div className="flex size-9 shrink-0 items-center justify-center rounded-full border border-border bg-background text-secondary">
        {icon}
      </div>

      <div>
        <p className="text-[9px] font-bold uppercase tracking-[0.22em] text-muted-foreground">
          {label}
        </p>

        <p className="mt-1 text-sm font-semibold text-foreground">
          {value}
        </p>
      </div>
    </div>
  );
}

/* =============================================================
   BOOKING CHECK
============================================================= */

function BookingCheck({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-3">
      <div className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-secondary/10 text-secondary">
        <Check className="size-2.5" />
      </div>

      <span className="text-xs leading-5 text-muted-foreground">
        {children}
      </span>
    </div>
  );
}