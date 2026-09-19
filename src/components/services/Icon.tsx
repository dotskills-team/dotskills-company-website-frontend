import * as Icons from "lucide-react";
import type { IconName } from "@/data/types";

export function ServiceIcon({ name, className = "h-5 w-5" }: { name: IconName; className?: string }) {
  const Icon = Icons[name] as Icons.LucideIcon;
  return <Icon className={className} aria-hidden="true" />;
}
