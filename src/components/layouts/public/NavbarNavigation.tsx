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

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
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
            <li key={item.href} className="w-full lg:w-auto">
              <Link
                href={item.href}
                onClick={onNavigate}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "group relative inline-flex h-12 items-center justify-center",
                  "rounded-xl px-5",
                  "whitespace-nowrap",
                  "text-base lg:text-[17px]",
                  "font-semibold tracking-tight leading-6",
                  "transition-colors duration-200",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/30",
                  active
                    ? "text-emerald-600"
                    : "text-slate-700 hover:text-emerald-600"
                )}
              >
                {item.label}
              </Link>
              
            </li>
          );
        })}
        <li className="mt-3 lg:mt-0 lg:ml-3">
    <Link
      href="/contact"
      className="inline-flex h-11 items-center justify-center rounded-xl bg-emerald-600 px-6 text-sm font-semibold text-white transition-colors hover:bg-emerald-700"
    >
      Get Started
    </Link>
  </li>
      </ul>
    </nav>
  );
}