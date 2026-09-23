
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

type ContainerSize =
  | "xs"
  | "sm"
  | "md"
  | "lg"
  | "xl"
  | "2xl"
  | "full";

interface ContainerProps {
  children: ReactNode;
  size?: ContainerSize;
  className?: string;
}

const sizes: Record<ContainerSize, string> = {
  xs: "max-w-4xl",
  sm: "max-w-5xl",
  md: "max-w-6xl",
  lg: "max-w-7xl",

  // Marketing website
  xl: "max-w-[1800px]",

  // Large Monitor (22-32 inch)
  "2xl": "max-w-[2000px]",

  // Full Width
  full: "max-w-none",
};

export function Container({
  children,
  size = "xl",
  className,
}: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-16",
        sizes[size],
        className
      )}
    >
      {children}
    </div>
  );
}

