import Link from "next/link";
import { Braces } from "lucide-react";

import { cn } from "@/lib/utils";
import Image from "next/image";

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
    relative
    h-15
    w-50
    transition-all
    duration-300
    group-hover:-translate-y-0.5
  "
>
  <Image
    src="/logo2.png"
    alt="dotSkills Logo"
    fill
    priority
    className="object-contain"
  />
</div>

    </Link>
  );
}