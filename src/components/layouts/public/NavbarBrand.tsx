import Link from "next/link";
import { Braces, Code2 } from "lucide-react";

import { cn } from "@/lib/utils";

interface NavbarBrandProps {
  name?: string;
  href?: string;
  showTagline?: boolean;
  className?: string;
}

export default function NavbarBrand({
  name = "dotSkills",
  href = "/",
  showTagline = true,
  className,
}: NavbarBrandProps) {
  return (
    <Link
      href={href}
      aria-label={`${name} Home`}
      className={cn(
        "flex items-center gap-3 transition-all duration-200 hover:opacity-90",
        className
      )}
    >
      {/* Logo */}
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-700 text-white shadow-md">
  <Braces className="size-5" />
</div>

<div className="hidden sm:block">
  <h1 className="text-xl font-bold tracking-tight">
    dotSkills
  </h1>

  <p className="text-xs text-muted-foreground">
    Software Development Company
  </p>
</div>
    </Link>
  );
}