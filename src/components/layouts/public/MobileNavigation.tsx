
"use client";

import { useState } from "react";
import { Menu } from "lucide-react";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

import NavbarNavigation from "./NavbarNavigation";
import NavbarBrand from "./NavbarBrand";

export default function MobileNavigation() {
  const [open, setOpen] = useState(false);

  return (
    <div className="lg:hidden">
      <Sheet open={open} onOpenChange={setOpen}>
        {/* Trigger */}
        <SheetTrigger
          aria-label="Open navigation menu"
          className="
            inline-flex
            size-9
            items-center
            justify-center
            rounded-lg
            transition-colors
            hover:bg-muted
            focus-visible:outline-none
            focus-visible:ring-2
            focus-visible:ring-primary
          "
        >
          <Menu className="size-5" />
        </SheetTrigger>

        {/* Drawer */}
        <SheetContent
          side="left"
          className="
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
          <div className="px-4 py-6">
            <NavbarNavigation
              className="block"
              onNavigate={() => setOpen(false)}
            />
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}

