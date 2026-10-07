"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronDown, ListTree } from "lucide-react";

import type { TocItem } from "@/lib/utils/richText";

interface BlogTocProps {
  items: TocItem[];
}

const INDENT: Record<TocItem["level"], string> = {
  1: "pl-3",
  2: "pl-3",
  3: "pl-7",
};

/** A heading counts as "current" once it passes this distance from the top (px). */
const ACTIVE_OFFSET = 140;

/** Finds the heading element for a TOC item: by id first, then by its text. */
function findHeading(item: TocItem): HTMLElement | null {
  const byId = document.getElementById(item.id);
  if (byId) return byId;

  const candidates = document.querySelectorAll<HTMLElement>(
    ".rte-content h1, .rte-content h2, .rte-content h3",
  );

  const wanted = item.text.replace(/\s+/g, " ").trim();

  for (const el of candidates) {
    if ((el.textContent ?? "").replace(/\s+/g, " ").trim() === wanted) {
      if (!el.id) el.id = item.id;
      return el;
    }
  }

  return null;
}

export default function BlogToc({ items }: BlogTocProps) {
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? "");
  const [mobileOpen, setMobileOpen] = useState(false);

  /** After a click, ignore scroll updates briefly so the clicked item stays active. */
  const lockUntil = useRef(0);

  /* Work out which section is currently being read */
  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      if (Date.now() < lockUntil.current) return;

      let current = items[0]?.id ?? "";

      for (const item of items) {
        const el = findHeading(item);
        if (!el) continue;

        if (el.getBoundingClientRect().top <= ACTIVE_OFFSET) {
          current = item.id;
        } else {
          break;
        }
      }

      setActiveId(current);
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };

    update();

    // `true` = capture, so scrolling inside any container is detected too
    window.addEventListener("scroll", onScroll, { passive: true, capture: true });
    window.addEventListener("resize", onScroll);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll, true);
      window.removeEventListener("resize", onScroll);
    };
  }, [items]);

  const goTo = useCallback(
    (event: React.MouseEvent<HTMLAnchorElement>, item: TocItem) => {
      event.preventDefault();

      const target = findHeading(item);
      if (!target) return;

      lockUntil.current = Date.now() + 900;
      setActiveId(item.id);
      setMobileOpen(false);

      target.scrollIntoView({ behavior: "smooth", block: "start" });
      window.history.replaceState(null, "", `#${item.id}`);
    },
    [],
  );

  const list = (
    <ul className="space-y-0.5 border-l border-border">
      {items.map((item) => {
        const isActive = item.id === activeId;

        return (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              onClick={(event) => goTo(event, item)}
              aria-current={isActive ? "location" : undefined}
              className={[
                "-ml-px block border-l-2 py-1.5 pr-2 text-sm leading-snug transition-colors",
                INDENT[item.level],
                isActive
                  ? "border-secondary bg-secondary/5 font-semibold text-secondary"
                  : "border-transparent text-muted-foreground hover:border-secondary/40 hover:text-foreground",
              ].join(" ")}
            >
              {item.text}
            </a>
          </li>
        );
      })}
    </ul>
  );

  return (
    <>
      {/* Mobile / tablet: collapsible */}
      <div className="rounded-2xl border bg-card lg:hidden">
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          className="flex w-full items-center justify-between gap-3 px-4 py-3 text-sm font-semibold"
        >
          <span className="inline-flex items-center gap-2">
            <ListTree className="size-4 text-secondary" aria-hidden />
            On this page
          </span>
          <ChevronDown
            className={`size-4 transition-transform ${mobileOpen ? "rotate-180" : ""}`}
            aria-hidden
          />
        </button>

        {mobileOpen && <div className="border-t px-4 py-3">{list}</div>}
      </div>

      {/* Desktop: sticky is handled by the parent <aside> */}
      <nav
        aria-label="Table of contents"
        className="hidden max-h-[calc(100vh-8rem)] overflow-y-auto pr-2 lg:block"
      >
        <p className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          <ListTree className="size-4 text-secondary" aria-hidden />
          On this page
        </p>
        {list}
      </nav>
    </>
  );
}