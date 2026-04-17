import { forwardRef, type SelectHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

const base =
  "h-11 w-full appearance-none rounded-md border border-[var(--jkd-border)] bg-[var(--jkd-bg-secondary)] pl-4 pr-10 text-[var(--jkd-heading)] transition-colors duration-jkd ease-jkd " +
  "focus:outline-none focus:border-[var(--jkd-accent)] focus:ring-2 focus:ring-[var(--jkd-accent)]/20 " +
  "disabled:opacity-50 disabled:cursor-not-allowed";

export type SelectProps = SelectHTMLAttributes<HTMLSelectElement> & {
  invalid?: boolean;
};

export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(
  { className, invalid, children, ...props },
  ref
) {
  return (
    <div className="relative">
      <select
        ref={ref}
        className={cn(
          base,
          invalid && "border-[#ff6b6b] focus:border-[#ff6b6b] focus:ring-[#ff6b6b]/20",
          className
        )}
        {...props}
      >
        {children}
      </select>
      <span
        aria-hidden
        className="iconoir iconoir-nav-arrow-down pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[var(--jkd-text)]"
      />
    </div>
  );
});
