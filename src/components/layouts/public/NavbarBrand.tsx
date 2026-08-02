import Link from "next/link";
import { Braces } from "lucide-react";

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
        "group flex items-center gap-3 transition-all duration-300",
        className
      )}
    >
      {/* Logo */}
      <div
        className="
          flex h-11 w-11 items-center justify-center
          rounded-xl
          bg-gradient-to-br
          from-primary
          via-primary
          to-secondary
          text-primary-foreground
          shadow-lg
          shadow-primary/20
          transition-all
          duration-300
          group-hover:-translate-y-0.5
          group-hover:shadow-xl
          group-hover:shadow-primary/30
        "
      >
        <Braces className="size-5" />
      </div>

      <div className="hidden sm:block">
        <h1 className="text-xl font-black tracking-tight text-foreground">
          dot<span className="text-secondary">Skills</span>
        </h1>

        {showTagline && (
          <p className="text-xs font-medium text-muted-foreground">
            Software Development Company
          </p>
        )}
      </div>
    </Link>
  );
}