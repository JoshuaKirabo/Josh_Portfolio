import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export function Field({
  label,
  hint,
  error,
  required,
  htmlFor,
  children,
  className,
}: {
  label?: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
  required?: boolean;
  htmlFor?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      {label && (
        <label
          htmlFor={htmlFor}
          className="txt-up inline-flex items-center gap-1 text-[var(--jkd-heading)]"
        >
          {label}
          {required && <span className="text-[var(--jkd-accent)]">*</span>}
        </label>
      )}
      {children}
      {(hint || error) && (
        <span
          className={cn(
            "text-xs",
            error ? "text-[#ff6b6b]" : "text-[var(--jkd-text)]"
          )}
        >
          {error ?? hint}
        </span>
      )}
    </div>
  );
}
