"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
    Sheet,
    SheetClose,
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
                    className="inline-flex size-9 items-center justify-center rounded-lg hover:bg-muted"
                >
                    <Menu className="size-5" />
                </SheetTrigger>

                {/* Drawer */}
                <SheetContent side="left" className="w-[320px] p-0">
                    {/* Header */}
                    <SheetHeader className="border-b px-5 py-4">
                        <div className="flex items-center justify-between">
                            <NavbarBrand />

                            <SheetClose
                                aria-label="Close navigation menu"
                                className="inline-flex size-9 items-center justify-center rounded-lg hover:bg-muted"
                            >
                                <X className="size-5" />
                            </SheetClose>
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

                    {/* Bottom */}
               
                </SheetContent>
            </Sheet>
        </div>
    );
}