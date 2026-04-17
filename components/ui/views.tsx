import { cn } from "@/lib/cn";

export function Views({
  count,
  className,
}: {
  count: number;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-[var(--jkd-border)] bg-[var(--jkd-bg-secondary)] px-3 py-1.5 text-xs text-[var(--jkd-text)]",
        className
      )}
    >
      <span aria-hidden className="iconoir iconoir-eye" />
      <span className="tabular-nums">{count.toLocaleString()}</span>
    </span>
  );
}
