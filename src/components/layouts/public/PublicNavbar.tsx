"use client";

import { useEffect, useState } from "react";

import MobileNavigation from "./MobileNavigation";
import NavbarBrand from "./NavbarBrand";
import NavbarNavigation from "./NavbarNavigation";

import { Container } from "@/components/shared/container";
import { cn } from "@/lib/utils";

export default function PublicNavbar() {
  // Slightly more solid + shadow once the page is scrolled
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-all duration-300",
        "border-b border-border/70 bg-background/90 backdrop-blur-xl",
        scrolled ? "shadow-[0_8px_30px_-20px] shadow-black/25" : "",
      )}
    >
      <Container className="grid h-16 grid-cols-[1fr_auto] items-center gap-4 lg:h-[4.25rem] lg:grid-cols-[1fr_auto_1fr] desk:h-18">
        {/* Brand (left) */}
        <div className="justify-self-start">
          <NavbarBrand />
        </div>

        {/* Menu (centre) */}
        <nav className="hidden lg:flex" aria-label="Primary Navigation">
          <NavbarNavigation part="links" />
        </nav>

        {/* Schedule a Call (right) */}
        <div className="hidden justify-self-end lg:block">
          <NavbarNavigation part="cta" />
        </div>

        {/* Mobile Navigation */}
        <div className="justify-self-end lg:hidden">
          <MobileNavigation />
        </div>
      </Container>

    </header>
  );
}
