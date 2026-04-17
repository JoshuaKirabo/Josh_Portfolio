import { forwardRef, type InputHTMLAttributes, type ReactNode } from "react";
import { cn } from "@/lib/cn";

export type RadioProps = Omit<InputHTMLAttributes<HTMLInputElement>, "type"> & {
  label?: ReactNode;
};

export const Radio = forwardRef<HTMLInputElement, RadioProps>(function Radio(
  { className, label, id, disabled, ...props },
  ref
) {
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
        type="radio"
        id={id}
        disabled={disabled}
        className="peer sr-only"
        {...props}
      />
      <span
        aria-hidden
        className="relative inline-flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full border border-[var(--jkd-border)] bg-[var(--jkd-bg-secondary)] transition-colors duration-jkd ease-jkd peer-checked:border-[var(--jkd-accent)] peer-focus-visible:ring-2 peer-focus-visible:ring-[var(--jkd-accent)]/30"
      >
        <span className="h-2 w-2 scale-0 rounded-full bg-[var(--jkd-accent)] transition-transform duration-jkd ease-jkd group-[:has(:checked)]:scale-100" />
      </span>
      {label && <span>{label}</span>}
    </label>
  );
});
