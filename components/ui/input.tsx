import { forwardRef, type InputHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

const base =
  "h-11 w-full rounded-md border border-[var(--jkd-border)] bg-[var(--jkd-bg-secondary)] px-4 text-[var(--jkd-heading)] placeholder:text-[var(--jkd-text)] transition-colors duration-jkd ease-jkd " +
  "focus:outline-none focus:border-[var(--jkd-accent)] focus:ring-2 focus:ring-[var(--jkd-accent)]/20 " +
  "disabled:opacity-50 disabled:cursor-not-allowed " +
  "file:mr-4 file:rounded-sm file:border-0 file:bg-[var(--jkd-accent)] file:px-3 file:py-1.5 file:text-xs file:font-medium file:text-[var(--jkd-on-accent)] file:cursor-pointer";

export type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  invalid?: boolean;
};

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { className, invalid, ...props },
  ref
) {
  return (
    <input
      ref={ref}
      className={cn(
        base,
        invalid && "border-[#ff6b6b] focus:border-[#ff6b6b] focus:ring-[#ff6b6b]/20",
        className
      )}
      {...props}
    />
  );
});
