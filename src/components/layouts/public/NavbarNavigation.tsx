"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { usePathname } from "next/navigation";
import type { MouseEventHandler } from "react";

import { PUBLIC_NAVIGATION } from "@/config/navigation";
import { cn } from "@/lib/utils";

import ServicesMenu from "./ServicesMenu";

interface NavbarNavigationProps {
  className?: string;
  onNavigate?: () => void;
  /** "all" (mobile drawer), "links" (desktop centre), "cta" (desktop right) */
  part?: "all" | "links" | "cta";
}

export default function NavbarNavigation({
  className,
  onNavigate,
  part = "all",
}: NavbarNavigationProps) {
  const pathname = usePathname();

  const isActive = (href: string): boolean => {
    if (href === "/") {
      return pathname === "/";
    }

    return pathname.startsWith(href);
  };

  const handleScheduleClick: MouseEventHandler<HTMLAnchorElement> = (
    event,
  ) => {
    // Homepage হলে page navigation বন্ধ করে
    // সরাসরি CTA section-এ smooth scroll করবে
    if (pathname === "/") {
      event.preventDefault();

      const section = document.getElementById("contact");

      if (section) {
        section.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }

      onNavigate?.();
    }
  };

  const cta = (
    <Link
      href="/#contact"
      onClick={handleScheduleClick}
      className="group inline-flex h-11 items-center justify-center gap-2 rounded-full bg-secondary px-5.5 text-sm font-semibold text-secondary-foreground shadow-[0_8px_24px_-8px] shadow-secondary/45 transition-all duration-300 hover:-translate-y-0.5 hover:bg-secondary/90 hover:shadow-[0_12px_28px_-8px] hover:shadow-secondary/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary/30 focus-visible:ring-offset-2 lg:h-10 lg:px-5 desk:h-11 desk:px-6"
    >
      <span className="text-[15px] lg:text-sm desk:text-[15px]">Schedule a Call</span>
      <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden />
    </Link>
  );

  if (part === "cta") return cta;

  return (
    <nav
      aria-label="Primary Navigation"
      className={cn("w-full", className)}
    >
      <ul className="flex flex-col gap-1 lg:flex-row lg:items-center lg:gap-1 xl:gap-2">
        {PUBLIC_NAVIGATION.map((item) => {
          // Services → mega menu (desktop) / accordion (mobile)
          if (item.megaMenu) {
            return (
              <li
                key={item.href}
                className="w-full lg:w-auto"
              >
                <ServicesMenu
                  label={item.label}
                  href={item.href}
                  {...(onNavigate ? { onNavigate } : {})}
                />
              </li>
            );
          }

          const active = isActive(item.href);

          return (
            <li
              key={item.href}
              className="w-full lg:w-auto"
            >
              <Link
                href={item.href}
                {...(onNavigate ? { onClick: onNavigate } : {})}
                {...(active
                  ? { "aria-current": "page" as const }
                  : {})}
                className={cn(
                  "group relative inline-flex h-11 items-center justify-center",
                  "rounded-xl px-4.5",
                  "whitespace-nowrap",
                  "text-[15px] lg:text-[16px]",
                  "font-semibold tracking-[-0.01em]",
                  active
                    ? "text-secondary"
                    : "text-foreground/75 hover:text-secondary",
                  "transition-colors duration-300",
                  "focus-visible:outline-none",
                  "focus-visible:ring-2",
                  "focus-visible:ring-secondary/25",
                  // Drawer: full-width rows, the current page gets a soft fill
                  part === "all" && "flex justify-start",
                  part === "all" && active && "bg-secondary/10",
                )}
              >
                {item.label}

                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute bottom-1.5 left-1/2",
                    "h-[2px] -translate-x-1/2",
                    "rounded-full bg-secondary",
                    "transition-all duration-300",
                    part === "all" && "hidden",
                    active
                      ? "w-7 opacity-100"
                      : "w-0 opacity-0 group-hover:w-5 group-hover:opacity-100",
                  )}
                />
              </Link>
            </li>
          );
        })}

        {/* Schedule a Call — only in the mobile drawer; desktop shows it on the right */}
        {part === "all" && <li className="mt-4 *:w-full">{cta}</li>}
      </ul>
    </nav>
  );
}
