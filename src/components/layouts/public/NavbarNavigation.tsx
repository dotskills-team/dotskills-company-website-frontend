
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { PUBLIC_NAVIGATION } from "@/config/navigation";
import { cn } from "@/lib/utils";

interface NavbarNavigationProps {
  className?: string;
  onNavigate?: () => void;
}

export default function NavbarNavigation({
  className,
  onNavigate,
}: NavbarNavigationProps) {
  const pathname = usePathname();

  const isActive = (href: string): boolean => {
    if (href === "/") {
      return pathname === "/";
    }

    return pathname.startsWith(href);
  };

  return (
    <nav
      aria-label="Primary Navigation"
      className={cn("w-full", className)}
    >
      <ul className="flex flex-col gap-1 lg:flex-row lg:items-center lg:gap-1 xl:gap-2">
        {PUBLIC_NAVIGATION.map((item) => {
          const active = isActive(item.href);

          return (
            <li
              key={item.href}
              className="w-full lg:w-auto"
            >
              <Link
                href={item.href}
                {...(onNavigate
                  ? { onClick: onNavigate }
                  : {})}
                {...(active
                  ? { "aria-current": "page" as const }
                  : {})}
                className={cn(
                  "group relative inline-flex h-12 items-center justify-center",
                  "rounded-xl px-5",
                  "whitespace-nowrap",
                  "text-base lg:text-[17px]",
                  "font-semibold tracking-tight",
                  "transition-all duration-300",
                  "focus-visible:outline-none",
                  "focus-visible:ring-2 focus-visible:ring-primary/30",
                  active
                    ? "text-secondary"
                    : "text-foreground hover:text-secondary",
                )}
              >
                {item.label}

                {/* Active Indicator */}
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute bottom-2 left-1/2 h-0.5 -translate-x-1/2 rounded-full bg-secondary transition-all duration-300",
                    active
                      ? "w-8 opacity-100"
                      : "w-0 opacity-0 group-hover:w-6 group-hover:opacity-100",
                  )}
                />
              </Link>
            </li>
          );
        })}

        <li className="mt-3 lg:mt-0 lg:ml-3">
          <Link
            href="/contact"
            className={cn(
              "inline-flex h-11 items-center justify-center",
              "rounded-xl",
              "bg-secondary",
              "px-6",
              "text-sm",
              "font-semibold",
              "text-secondary-foreground",
              "shadow-lg shadow-secondary/20",
              "transition-all duration-300",
              "hover:-translate-y-0.5",
              "hover:bg-secondary/90",
              "focus-visible:outline-none",
              "focus-visible:ring-2 focus-visible:ring-secondary/30",
            )}
          >
            Get Started
          </Link>
        </li>
      </ul>
    </nav>
  );
}

