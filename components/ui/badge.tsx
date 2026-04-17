import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export function Badge({
  children,
  variant = "default",
  icon,
  className,
}: {
  children: ReactNode;
  variant?: "default" | "outline";
  icon?: ReactNode;
  className?: string;
}) {
  const base =
    "inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium leading-none";
  const variants = {
    default:
      "bg-[var(--jkd-bg-secondary)] text-[var(--jkd-heading)] border border-[var(--jkd-border)]",
    outline:
      "bg-transparent text-[var(--jkd-heading)] border border-[var(--jkd-border-active)]",
  } as const;

  return (
    <span className={cn(base, variants[variant], className)}>
      {icon && <span className="shrink-0 text-[14px]">{icon}</span>}
      {children}
    </span>
  );
}
