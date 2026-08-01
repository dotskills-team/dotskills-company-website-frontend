"use client";

import Link from "next/link";

import MobileNavigation from "./MobileNavigation";
import NavbarBrand from "./NavbarBrand";
import NavbarNavigation from "./NavbarNavigation";

export default function PublicNavbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:h-18 lg:px-8 xl:px-10">
        {/* Brand */}
        <NavbarBrand />

        {/* Desktop Navigation */}
        <nav
          className="hidden lg:flex"
          aria-label="Primary Navigation"
        >
          <NavbarNavigation />
        </nav>

        

        {/* Mobile Navigation */}
        <MobileNavigation />
      </div>
    </header>
  );
}