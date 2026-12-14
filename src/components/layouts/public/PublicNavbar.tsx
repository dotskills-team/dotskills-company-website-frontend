"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import NavbarBrand from "./NavbarBrand";
import NavbarNavigation from "./NavbarNavigation";

import { Container } from "@/components/shared/container";
import { cn } from "@/lib/utils";

export default function PublicNavbar() {
  const pathname = usePathname();
  // Slightly more solid + shadow once the page is scrolled
  const [scrolled, setScrolled] = useState(false);
  // Below lg the bar slides away while reading down and returns on scroll up
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 8);
      if (y < 80) setHidden(false);
      else if (Math.abs(y - lastY) < 8) return; // ignore tiny movements
      else setHidden(y > lastY);
      lastY = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // On the contact page the quote form is already there, so offer a call
  const mobileCta =
    pathname === "/contact"
      ? { label: "Book a Call", href: "/#schedule" }
      : { label: "Free Quote", href: "/contact" };

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-all duration-300",
        "border-b border-border/70 bg-background lg:bg-background/90 lg:backdrop-blur-xl",
        scrolled ? "shadow-[0_8px_30px_-20px] shadow-black/25" : "",
        hidden && "max-lg:not-focus-within:-translate-y-full",
      )}
    >
      <Container className="grid h-14 grid-cols-[1fr_auto] items-center gap-4 lg:h-[4.25rem] lg:grid-cols-[1fr_auto_1fr] desk:h-18">
        {/* Brand (left) */}
        <div className="justify-self-start">
          <NavbarBrand compact />
        </div>

        {/* Menu (centre) */}
        <nav className="hidden lg:flex" aria-label="Primary Navigation">
          <NavbarNavigation part="links" />
        </nav>

        {/* Schedule a Call (right) */}
        <div className="hidden justify-self-end lg:block">
          <NavbarNavigation part="cta" />
        </div>

        {/* Main action on phones and tablets; the menu is in the bottom bar */}
        <Link
          href={mobileCta.href}
          className="group inline-flex h-9 items-center gap-1.5 justify-self-end rounded-full bg-secondary px-4 text-[13px] font-semibold text-secondary-foreground shadow-[0_8px_20px_-10px] shadow-secondary/60 transition-transform duration-200 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary lg:hidden"
        >
          {mobileCta.label}
          <ArrowRight className="size-3.5" aria-hidden="true" />
        </Link>
      </Container>

    </header>
  );
}
