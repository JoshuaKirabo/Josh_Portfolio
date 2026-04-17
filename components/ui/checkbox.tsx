import { forwardRef, type InputHTMLAttributes, type ReactNode } from "react";
import { cn } from "@/lib/cn";

export type CheckboxProps = Omit<InputHTMLAttributes<HTMLInputElement>, "type"> & {
  label?: ReactNode;
};

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  function Checkbox({ className, label, id, disabled, ...props }, ref) {
    return (
      <label
        htmlFor={id}
        className={cn(
          "group inline-flex select-none items-center gap-2.5 text-[var(--jkd-heading)]",
          disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer",
          className
        )}
      >
        <input
          ref={ref}
          type="checkbox"
          id={id}
          disabled={disabled}
          className="peer sr-only"
          {...props}
        />
        <span
          aria-hidden
          className="relative inline-flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-sm border border-[var(--jkd-border)] bg-[var(--jkd-bg-secondary)] transition-colors duration-jkd ease-jkd peer-checked:border-[var(--jkd-accent)] peer-checked:bg-[var(--jkd-accent)] peer-focus-visible:ring-2 peer-focus-visible:ring-[var(--jkd-accent)]/30"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-3 w-3 scale-0 text-[var(--jkd-on-accent)] transition-transform duration-jkd ease-jkd peer-checked:group-[]:scale-100 group-[:has(:checked)]:scale-100"
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </span>
        {label && <span>{label}</span>}
      </label>
    );
  }
);
