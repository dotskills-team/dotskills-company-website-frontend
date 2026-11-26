import Link from "next/link";
import { ArrowRight, CalendarDays } from "lucide-react";

import { CONSULT_HREF, QUOTE_HREF } from "./home.content";

const PRIMARY =
  "group inline-flex items-center gap-2.5 rounded-full bg-secondary px-6 py-3 text-sm font-semibold text-secondary-foreground transition-all duration-300 hover:-translate-y-0.5 hover:bg-secondary/90 hover:shadow-lg hover:shadow-secondary/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary sm:text-base";

const SECONDARY_LIGHT =
  "inline-flex items-center gap-2 rounded-full border border-border bg-background px-6 py-3 text-sm font-semibold text-foreground transition-colors duration-300 hover:border-secondary hover:text-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary sm:text-base";

const SECONDARY_DARK =
  "inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition-colors duration-300 hover:border-white/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:text-base";

export function QuoteButton({ label = "Get a Free Quote" }: { label?: string }) {
  return (
    <Link href={QUOTE_HREF} className={PRIMARY}>
      {label}
      <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
    </Link>
  );
}

export function ConsultButton({ dark = false, primary = false }: { dark?: boolean; primary?: boolean }) {
  return (
    <a href={CONSULT_HREF} className={primary ? PRIMARY : dark ? SECONDARY_DARK : SECONDARY_LIGHT}>
      <CalendarDays className="size-4" aria-hidden />
      Book a Free Consultation
    </a>
  );
}

/** Slim inline CTA strip used between home sections. */
export function CtaStrip({
  text,
  action,
}: {
  text: string;
  action: "quote" | "consult";
}) {
  return (
    <div className="mt-12 flex flex-col gap-5 rounded-3xl border border-secondary/20 bg-secondary/[0.05] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8 lg:mt-10 lap:mt-12 desk:mt-16">
      <p className="max-w-2xl text-base font-medium leading-7 text-foreground sm:text-lg">{text}</p>
      <div className="shrink-0">
        {action === "quote" ? <QuoteButton /> : <ConsultButton primary />}
      </div>
    </div>
  );
}
