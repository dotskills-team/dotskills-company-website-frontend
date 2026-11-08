"use client";

import MobileNavigation from "./MobileNavigation";
import NavbarBrand from "./NavbarBrand";
import NavbarNavigation from "./NavbarNavigation";

import { Container } from "@/components/shared/container";

export default function PublicNavbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-xl">
      <Container className="flex h-16 items-center justify-between lg:h-18">
        {/* Brand */}
        <NavbarBrand />

        {/* Desktop Navigation */}
        <nav
          className="hidden lg:flex"
          aria-label="Primary Navigation"
        >
          <NavbarNavigation />
        </nav>
        {/* <nav
          className="hidden lg:flex"
          aria-label="Primary Navigation"
        >
          <NavbarNavigation />
        </nav> */}

        {/* Mobile Navigation */}
        <MobileNavigation />
      </Container>
    </header>
  );
}