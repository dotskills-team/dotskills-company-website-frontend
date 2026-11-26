"use client";

import { CalendarDays, Clock3, ExternalLink, Video } from "lucide-react";
import { InlineWidget } from "react-calendly";

const CALENDLY_URL = "https://calendly.com/dotskills-official/30min";

/**
 * Calendly embed inside a framed card. A calendar skeleton sits behind the
 * iframe, so the area never looks empty while Calendly loads (or if it is
 * blocked), and a direct link is always available.
 */
export default function CalendlyBooking({ className = "mt-12 lg:mt-9 lap:mt-11 desk:mt-14" }: { className?: string }) {
  return (
    <div className={`relative ${className}`}>
      {/* soft glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-x-6 -inset-y-8 -z-10 rounded-[2.5rem] bg-gradient-to-br from-[color:var(--ai-blue)]/10 via-transparent to-[color:var(--ai-violet)]/10 blur-2xl"
      />

      <div className="overflow-hidden rounded-[1.75rem] border border-border bg-background shadow-[0_30px_80px_-40px] shadow-secondary/30">
        {/* Header */}
        <div className="flex flex-col gap-4 border-b border-border bg-muted/40 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-7">
          <div className="flex items-center gap-3">
            <span className="flex size-11 items-center justify-center rounded-xl border border-border bg-background text-secondary shadow-sm">
              <CalendarDays className="size-5" aria-hidden />
            </span>
            <div>
              <p className="text-sm font-semibold text-foreground">Discovery Call</p>
              <p className="text-xs text-muted-foreground">Free · No commitment</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-foreground">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-3 py-1.5">
              <Clock3 className="size-3.5 text-secondary" aria-hidden /> 30 minutes
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-3 py-1.5">
              <Video className="size-3.5 text-secondary" aria-hidden /> Video call
            </span>
            <a
              href={CALENDLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-secondary transition-colors hover:bg-secondary/10"
            >
              Open in new tab <ExternalLink className="size-3.5" aria-hidden />
            </a>
          </div>
        </div>

        {/* Calendar */}
        <div className="relative h-[1000px] w-full sm:h-[820px] lg:h-[600px] lap:h-[640px] desk:h-[700px]">
          <CalendarSkeleton />
          <div className="relative z-10 h-full">
            <InlineWidget
              url={CALENDLY_URL}
              styles={{ width: "100%", height: "100%", minWidth: "320px" }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

/* Shown behind the iframe until Calendly paints over it. */
function CalendarSkeleton() {
  return (
    <div aria-hidden className="absolute inset-0 grid place-items-center p-6">
      <div className="w-full max-w-md">
        <div className="mx-auto h-4 w-40 animate-pulse rounded-full bg-muted" />
        <div className="mt-8 grid grid-cols-7 gap-2.5">
          {Array.from({ length: 35 }).map((_, i) => (
            <div
              key={i}
              className={`aspect-square animate-pulse rounded-full ${
                [9, 10, 16, 17, 23, 24].includes(i) ? "bg-secondary/15" : "bg-muted"
              }`}
              style={{ animationDelay: `${(i % 7) * 80}ms` }}
            />
          ))}
        </div>
        <p className="mt-8 text-center text-xs text-muted-foreground">
          Loading available times…
        </p>
      </div>
    </div>
  );
}
