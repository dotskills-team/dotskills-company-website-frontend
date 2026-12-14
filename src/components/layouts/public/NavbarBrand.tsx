import Link from "next/link";
import Image from "next/image";

import { cn } from "@/lib/utils";

interface NavbarBrandProps {
  name?: string;
  href?: string;
  showTagline?: boolean;
  /** Smaller logo and name below lg (mobile top bar) */
  compact?: boolean;
  className?: string;
}

export default function NavbarBrand({
  name = "dotSkills",
  href = "/",
  showTagline = true,
  compact = false,
  className,
}: NavbarBrandProps) {
  return (
    <Link
      href={href}
      aria-label={`${name} Home`}
      className={cn(
        "group flex items-center gap-0 transition-all duration-300",
        className
      )}
    >
      {/* Logo */}
      <div
        className={cn(
          "relative h-15 w-15 shrink-0 overflow-hidden transition-transform duration-300 group-hover:-translate-y-0.5",
          compact && "max-lg:mr-2 max-lg:h-9 max-lg:w-6.5",
        )}
      >
        <Image
          src="/logo.png"
          alt="dotSkills Logo"
          fill
          priority
          sizes="60px"
          className="object-contain"
        />
      </div>

      <div className="flex flex-col justify-center leading-none">
        <span
          className={cn(
            "text-[25px] font-bold tracking-[-0.04em] text-foreground transition-colors duration-300",
            compact && "max-lg:text-[21px]",
          )}
        >
          DotSkills
        </span>
      </div>
    </Link>
  );
}