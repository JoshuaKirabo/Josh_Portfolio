import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export function Card({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-md border border-[var(--jkd-border)] bg-[var(--jkd-bg-secondary)] p-5 transition-colors duration-jkd ease-jkd hover:border-[var(--jkd-border-active)]",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
