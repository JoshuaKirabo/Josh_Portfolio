"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/cn";

/**
 * Port of Monogram's `.jkd-scheme-toggle` — a sliding knob between moon & sun.
 */
export function SchemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const isLight = resolvedTheme === "light";

  return (
    <button
      type="button"
      onClick={() => setTheme(isLight ? "dark" : "light")}
      aria-pressed={isLight}
      aria-label="Toggle color scheme"
      suppressHydrationWarning
      className={cn(
        "relative inline-flex h-7 w-12 shrink-0 items-center rounded-full border border-[var(--jkd-border)] bg-[var(--jkd-bg-secondary)] p-0.5 transition-colors duration-jkd ease-jkd hover:border-[var(--jkd-border-active)]",
        className
      )}
    >
      <span
        className={cn(
          "inline-flex h-5 w-5 items-center justify-center rounded-full bg-[var(--jkd-heading)] text-[var(--jkd-bg)] transition-transform duration-jkd ease-jkd",
          mounted && isLight ? "translate-x-5" : "translate-x-0"
        )}
      >
        <span
          className={cn(
            "iconoir text-[12px]",
            mounted && isLight ? "iconoir-sun-light" : "iconoir-half-moon"
          )}
          aria-hidden
        />
      </span>
    </button>
  );
}
