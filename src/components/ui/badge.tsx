import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

interface BadgeProps {
  children: ReactNode;
  variant?: "default" | "success" | "live";
  className?: string;
}

export function Badge({
  children,
  variant = "default",
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold",
        variant === "default" && "bg-white/10 text-slate-300",
        variant === "success" && "bg-emerald-400/10 text-emerald-300",
        variant === "live" && "bg-red-400/10 text-red-300",
        className,
      )}
    >
      {children}
    </span>
  );
}
