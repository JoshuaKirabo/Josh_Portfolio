import { forwardRef, type TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

const base =
  "min-h-[120px] w-full rounded-md border border-[var(--jkd-border)] bg-[var(--jkd-bg-secondary)] px-4 py-3 text-[var(--jkd-heading)] placeholder:text-[var(--jkd-text)] transition-colors duration-jkd ease-jkd " +
  "focus:outline-none focus:border-[var(--jkd-accent)] focus:ring-2 focus:ring-[var(--jkd-accent)]/20 " +
  "disabled:opacity-50 disabled:cursor-not-allowed resize-y";

export type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  invalid?: boolean;
};

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  function Textarea({ className, invalid, ...props }, ref) {
    return (
      <textarea
        ref={ref}
        className={cn(
          base,
          invalid &&
            "border-[#ff6b6b] focus:border-[#ff6b6b] focus:ring-[#ff6b6b]/20",
          className
        )}
        {...props}
      />
    );
  }
);
