"use client";

/* Save as: components/shared/ai-ui.tsx */

import { useReducedMotion } from "framer-motion";

/** Scroll-in animation props; returns {} when the user prefers reduced motion. */
export function useRise() {
  const reduce = useReducedMotion();
  return (delay = 0, y = 26) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.15 },
          transition: { duration: 0.55, delay, ease: "easeOut" as const },
        };
}

/** Soft AI mesh + faded grid. Place inside a `relative isolate overflow-hidden` section. */
export function AiBackground({
  dark = false,
  grid = true,
}: {
  dark?: boolean;
  grid?: boolean;
}) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      <div
        className={`absolute inset-0 ${dark ? "ai-mesh-dark" : "ai-mesh-light"}`}
      />
      {grid && (
        <div
          className={`ai-grid absolute inset-0 ${
            dark
              ? "text-white opacity-[0.045]"
              : "text-[color:var(--ai-blue)] opacity-[0.07]"
          }`}
        />
      )}
    </div>
  );
}

/** Small pill label with a live dot. */
export function Eyebrow({
  children,
  dark = false,
}: {
  children: React.ReactNode;
  dark?: boolean;
}) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] ${
        dark
          ? "border-white/15 bg-white/[0.05] text-white/80"
          : "border-secondary/25 bg-secondary/[0.06] text-secondary"
      }`}
    >
      <span className="relative flex size-1.5">
        <span className="absolute inline-flex size-full animate-ping rounded-full bg-[color:var(--ai-blue)] opacity-60 motion-reduce:animate-none" />
        <span className="relative inline-flex size-1.5 rounded-full bg-[color:var(--ai-blue)]" />
      </span>
      {children}
    </span>
  );
}
