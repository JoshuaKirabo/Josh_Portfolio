import type { FieldsetHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

export function Fieldset({
  legend,
  children,
  className,
  ...props
}: FieldsetHTMLAttributes<HTMLFieldSetElement> & { legend?: ReactNode }) {
  return (
    <fieldset
      className={cn(
        "rounded-md border border-[var(--jkd-border)] bg-[var(--jkd-bg-secondary)] p-5",
        className
      )}
      {...props}
    >
      {legend && (
        <legend className="txt-up px-2 text-[var(--jkd-heading)]">{legend}</legend>
      )}
      <div className="flex flex-col gap-3">{children}</div>
    </fieldset>
  );
}
