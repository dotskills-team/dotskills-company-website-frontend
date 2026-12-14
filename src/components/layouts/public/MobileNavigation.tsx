
"use client";

import { useState, type ReactNode } from "react";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

import NavbarNavigation from "./NavbarNavigation";
import NavbarBrand from "./NavbarBrand";

interface MobileNavigationProps {
  /** Content of the button that opens the drawer */
  trigger: ReactNode;
  triggerClassName?: string;
}

export default function MobileNavigation({
  trigger,
  triggerClassName,
}: MobileNavigationProps) {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      {/* Trigger */}
      <SheetTrigger
        aria-label="More, open navigation menu"
        className={triggerClassName}
      >
        {trigger}
      </SheetTrigger>

      {/* Drawer */}
      <SheetContent
        side="left"
        keepMounted
        className="
          grow-from-dot
          menu-from-dot
          w-[min(320px,85vw)]
          p-0
          [&>button]:right-4
          [&>button]:top-4
          [&>button]:size-9
          [&>button]:rounded-lg
          [&>button]:border-0
          [&>button]:bg-transparent
          [&>button]:opacity-100
          [&>button]:transition-colors
          [&>button]:hover:bg-muted
        "
      >
        {/* Header */}
        <SheetHeader className="border-b px-5 py-4">
          <div className="pr-10">
            <NavbarBrand />
          </div>

          <SheetTitle className="sr-only">
            Mobile Navigation
          </SheetTitle>
        </SheetHeader>

        {/* Navigation */}
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-6">
          <NavbarNavigation
            className="block"
            onNavigate={() => setOpen(false)}
          />
        </div>
      </SheetContent>
    </Sheet>
  );
}

