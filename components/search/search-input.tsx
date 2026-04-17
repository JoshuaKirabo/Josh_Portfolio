"use client";

import { forwardRef, type ChangeEvent, type KeyboardEvent } from "react";
import { cn } from "@/lib/cn";

export type SearchInputProps = {
  value: string;
  onValueChange: (v: string) => void;
  placeholder?: string;
  size?: "md" | "lg";
  autoFocus?: boolean;
  onKeyDown?: (e: KeyboardEvent<HTMLInputElement>) => void;
  className?: string;
  ariaLabel?: string;
  showShortcut?: boolean;
};

export const SearchInput = forwardRef<HTMLInputElement, SearchInputProps>(
  function SearchInput(
    {
      value,
      onValueChange,
      placeholder = "Search…",
      size = "md",
      autoFocus,
      onKeyDown,
      className,
      ariaLabel = "Search",
      showShortcut,
    },
    ref
  ) {
    const handleChange = (e: ChangeEvent<HTMLInputElement>) =>
      onValueChange(e.target.value);

    const heights = {
      md: "h-12",
      lg: "h-14",
    } as const;

    return (
      <div
        className={cn(
          "group relative flex w-full items-center rounded-full border border-[var(--jkd-border)] bg-[var(--jkd-bg-secondary)] transition-colors duration-jkd ease-jkd focus-within:border-[var(--jkd-accent)]",
          heights[size],
          className
        )}
      >
        <span
          aria-hidden
          className="iconoir iconoir-search pointer-events-none absolute left-5 text-[var(--jkd-text)]"
        />
        <input
          ref={ref}
          type="search"
          value={value}
          onChange={handleChange}
          onKeyDown={onKeyDown}
          placeholder={placeholder}
          aria-label={ariaLabel}
          autoFocus={autoFocus}
          autoComplete="off"
          spellCheck={false}
          className="h-full w-full rounded-full bg-transparent pl-12 pr-16 text-base text-[var(--jkd-heading)] outline-none placeholder:text-[var(--jkd-text)]"
        />
        {value ? (
          <button
            type="button"
            aria-label="Clear"
            onClick={() => onValueChange("")}
            className="absolute right-3 inline-flex h-8 w-8 items-center justify-center rounded-full text-[var(--jkd-text)] transition-colors hover:text-[var(--jkd-heading)]"
          >
            <span aria-hidden className="iconoir iconoir-xmark" />
          </button>
        ) : (
          showShortcut && (
            <kbd className="absolute right-4 hidden select-none rounded-sm border border-[var(--jkd-border)] bg-[var(--jkd-bg)] px-1.5 py-0.5 text-[10px] font-medium text-[var(--jkd-text)] md:inline-block">
              ⌘K
            </kbd>
          )
        )}
      </div>
    );
  }
);
