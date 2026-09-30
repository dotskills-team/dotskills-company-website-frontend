import Link from "next/link";
import Image from "next/image";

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
        "group flex items-center gap-0 transition-all duration-300",
        className
      )}
    >
      {/* Logo */}
      <div
        className="
          relative
          h-15
          w-15
          shrink-0
          overflow-hidden
          transition-transform
          duration-300
          group-hover:-translate-y-0.5
        "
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

      {/* Brand Text */}
      <div className="flex flex-col justify-center leading-none">
        <span
          className="
            text-[25px]
            font-bold
            tracking-[-0.04em]
            text-[oklch(48.8%_0.243_264.376)]
            transition-colors
            duration-300
            group-hover:text-[oklch(48.8%_0.243_264.376)]
          "
        >
          DotSkills
        </span>

       
      </div>
    </Link>
  );
}