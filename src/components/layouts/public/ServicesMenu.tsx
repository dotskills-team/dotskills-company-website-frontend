"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";

import { Container } from "@/components/shared/container";
import { SERVICES_MENU } from "@/config/navigation";
import { cn } from "@/lib/utils";

interface ServicesMenuProps {
  label: string;
  href: string;
  onNavigate?: () => void;
}

const CLOSE_DELAY_MS = 150;

export default function ServicesMenu({
  label,
  href,
  onNavigate,
}: ServicesMenuProps) {
  const pathname = usePathname();
  const sectionActive = pathname.startsWith(href);

  const [open, setOpen] = useState(false); // desktop mega menu
  const [mobileOpen, setMobileOpen] = useState(false); // mobile accordion

  const wrapperRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearCloseTimer = useCallback(() => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  }, []);

  const openMenu = useCallback(() => {
    clearCloseTimer();
    setOpen(true);
  }, [clearCloseTimer]);

  const scheduleClose = useCallback(() => {
    clearCloseTimer();
    closeTimer.current = setTimeout(() => setOpen(false), CLOSE_DELAY_MS);
  }, [clearCloseTimer]);

  const handleNavigate = useCallback(() => {
    clearCloseTimer();
    setOpen(false);
    setMobileOpen(false);
    onNavigate?.();
  }, [clearCloseTimer, onNavigate]);

  // Timer cleanup
  useEffect(() => clearCloseTimer, [clearCloseTimer]);

  // Escape + outside click (touch devices) close the desktop menu
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!wrapperRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  return (
    <>
      {/* ------------------------------ Desktop ------------------------------ */}
      <div
        ref={wrapperRef}
        className="hidden lg:block"
        onPointerEnter={(event) => {
          if (event.pointerType === "mouse") openMenu();
        }}
        onPointerLeave={(event) => {
          if (event.pointerType === "mouse") scheduleClose();
        }}
        onBlur={(event) => {
          if (!wrapperRef.current?.contains(event.relatedTarget as Node | null)) {
            setOpen(false);
          }
        }}
      >
        <div className="flex items-center">
          <Link
            href={href}
            onClick={handleNavigate}
            {...(sectionActive ? { "aria-current": "page" as const } : {})}
            className={cn(
              "group relative inline-flex h-11 items-center justify-center",
              "rounded-xl pl-4.5 pr-1",
              "whitespace-nowrap",
              "text-[15px] lg:text-[16px]",
              "font-semibold tracking-[-0.01em]",
              sectionActive || open
                ? "text-secondary"
                : "text-foreground/75 hover:text-secondary",
              "transition-colors duration-300",
              "focus-visible:outline-none",
              "focus-visible:ring-2",
              "focus-visible:ring-secondary/25",
            )}
          >
            {label}

            <span
              aria-hidden="true"
              className={cn(
                "absolute bottom-1.5 left-1/2",
                "h-[2px] -translate-x-1/2",
                "rounded-full bg-secondary",
                "transition-all duration-300",
                sectionActive || open
                  ? "w-7 opacity-100"
                  : "w-0 opacity-0 group-hover:w-5 group-hover:opacity-100",
              )}
            />
          </Link>

          <button
            type="button"
            aria-label={open ? "Close services menu" : "Open services menu"}
            aria-expanded={open}
            aria-controls="services-mega-menu"
            onClick={() => setOpen((value) => !value)}
            className={cn(
              "inline-flex size-8 items-center justify-center rounded-lg",
              "transition-colors duration-300",
              open
                ? "text-secondary"
                : "text-foreground/60 hover:text-secondary",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary/25",
            )}
          >
            <ChevronDown
              aria-hidden="true"
              className={cn(
                "size-4 transition-transform duration-300",
                open && "rotate-180",
              )}
            />
          </button>
        </div>

        {/* Mega menu panel — header-এর নিচে full width */}
        <div
          id="services-mega-menu"
          className={cn(
            "absolute inset-x-0 top-full",
            "border-b border-border bg-background",
            "shadow-xl shadow-black/5",
            "transition-all duration-200 ease-out",
            open
              ? "visible translate-y-0 opacity-100"
              : "pointer-events-none invisible -translate-y-2 opacity-0",
          )}
        >
          <Container className="grid gap-6 py-8 lg:grid-cols-[19rem_1fr] lg:gap-10">
            {/* Intro */}
            <div className="flex flex-col justify-between rounded-2xl border border-border/70 bg-secondary/5 p-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-secondary">
                  What we do
                </p>
                <h3 className="mt-3 text-xl font-bold leading-snug tracking-tight text-foreground">
                  Build, launch and scale with one team
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  From the first idea to a production-ready product, we cover
                  design, development and long-term support.
                </p>
              </div>

              <Link
                href={href}
                onClick={handleNavigate}
                className="group/all mt-6 inline-flex items-center gap-2 text-sm font-semibold text-secondary transition-all duration-300 hover:gap-3"
              >
                View all services
                <ArrowRight
                  aria-hidden="true"
                  className="size-4 transition-transform duration-300 group-hover/all:translate-x-0.5"
                />
              </Link>
            </div>

            {/* Services grid */}
            <ul className="grid grid-cols-2 gap-1">
              {SERVICES_MENU.map(({ label: title, href: serviceHref, description, icon: Icon }) => {
                const itemActive = pathname === serviceHref;

                return (
                  <li key={serviceHref}>
                    <Link
                      href={serviceHref}
                      onClick={handleNavigate}
                      {...(itemActive ? { "aria-current": "page" as const } : {})}
                      className={cn(
                        "group/item flex items-start gap-3 rounded-xl p-3",
                        "transition-colors duration-200",
                        itemActive ? "bg-secondary/10" : "hover:bg-secondary/5",
                        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary/25",
                      )}
                    >
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-secondary/20 bg-secondary/10 text-secondary transition-transform duration-300 group-hover/item:scale-105">
                        <Icon className="size-5" aria-hidden="true" />
                      </span>

                      <span className="min-w-0">
                        <span
                          className={cn(
                            "block text-sm font-semibold transition-colors duration-200",
                            itemActive
                              ? "text-secondary"
                              : "text-foreground group-hover/item:text-secondary",
                          )}
                        >
                          {title}
                        </span>
                        <span className="mt-0.5 block text-xs leading-5 text-muted-foreground">
                          {description}
                        </span>
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </Container>
        </div>
      </div>

      {/* ------------------------- Mobile / Tablet --------------------------- */}
      <div className="lg:hidden">
        <button
          type="button"
          aria-expanded={mobileOpen}
          aria-controls="services-mobile-menu"
          onClick={() => setMobileOpen((value) => !value)}
          className={cn(
            "flex h-11 w-full items-center justify-between rounded-xl px-4.5",
            "text-[15px] font-semibold tracking-[-0.01em]",
            sectionActive || mobileOpen
              ? "text-secondary"
              : "text-foreground/75",
            "transition-colors duration-300",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary/25",
          )}
        >
          {label}
          <ChevronDown
            aria-hidden="true"
            className={cn(
              "size-4 transition-transform duration-300",
              mobileOpen && "rotate-180",
            )}
          />
        </button>

        <div
          id="services-mobile-menu"
          inert={!mobileOpen}
          className={cn(
            "grid transition-[grid-template-rows] duration-300 ease-out",
            mobileOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
          )}
        >
          <ul className="min-h-0 overflow-hidden">
            {SERVICES_MENU.map(({ label: title, href: serviceHref, icon: Icon }) => {
              const itemActive = pathname === serviceHref;

              return (
                <li key={serviceHref}>
                  <Link
                    href={serviceHref}
                    onClick={handleNavigate}
                    {...(itemActive ? { "aria-current": "page" as const } : {})}
                    className={cn(
                      "flex h-11 items-center gap-3 rounded-xl px-4.5 text-sm font-medium",
                      "transition-colors duration-200",
                      itemActive
                        ? "bg-secondary/10 text-secondary"
                        : "text-foreground/75 hover:bg-secondary/5 hover:text-secondary",
                    )}
                  >
                    <Icon className="size-4 shrink-0 text-secondary" aria-hidden="true" />
                    {title}
                  </Link>
                </li>
              );
            })}

            <li>
              <Link
                href={href}
                onClick={handleNavigate}
                className="flex h-11 items-center gap-2 rounded-xl px-4.5 text-sm font-semibold text-secondary"
              >
                View all services
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </>
  );
}
