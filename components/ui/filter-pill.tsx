"use client";

import { useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";

type Pill = { id: string; label: string; count?: number };

export function FilterPillGroup({
  items,
  defaultActive,
  className,
  onChange,
}: {
  items: Pill[];
  defaultActive?: string;
  className?: string;
  onChange?: (id: string) => void;
}) {
  const [active, setActive] = useState<string>(
    defaultActive ?? items[0]?.id ?? ""
  );

  return (
    <div
      className={cn(
        "flex flex-wrap items-center gap-2 border-b border-[var(--jkd-border)] pb-4",
        className
      )}
    >
      {items.map((item) => (
        <FilterPill
          key={item.id}
          active={active === item.id}
          onClick={() => {
            setActive(item.id);
            onChange?.(item.id);
          }}
        >
          {item.label}
          {typeof item.count === "number" && (
            <span className="ml-1.5 rounded-full bg-[var(--jkd-border)] px-1.5 text-[10px] tabular-nums">
              {item.count}
            </span>
          )}
        </FilterPill>
      ))}
    </div>
  );
}

export function FilterPill({
  active,
  onClick,
  children,
  className,
}: {
  active?: boolean;
  onClick?: () => void;
  children: ReactNode;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "inline-flex items-center rounded-full border px-3.5 py-1.5 text-xs transition-colors duration-jkd ease-jkd",
        active
          ? "border-[var(--jkd-accent)] bg-[var(--jkd-accent)] text-[var(--jkd-on-accent)]"
          : "border-[var(--jkd-border)] bg-[var(--jkd-bg-secondary)] text-[var(--jkd-heading)] hover:border-[var(--jkd-border-active)]",
        className
      )}
    >
      {children}
    </button>
  );
}
