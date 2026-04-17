"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { SearchResult } from "@/lib/search";
import { highlight } from "@/lib/search";
import { cn } from "@/lib/cn";

const typeLabel: Record<SearchResult["type"], string> = {
  post: "Writing",
  project: "Work",
  faq: "FAQ",
};

const typeIcon: Record<SearchResult["type"], string> = {
  post: "edit-pencil",
  project: "app-window",
  faq: "help-circle",
};

export function SearchResults({
  results,
  query,
  onSelect,
  emptyLabel,
  compact,
}: {
  results: SearchResult[];
  query: string;
  onSelect?: () => void;
  emptyLabel?: string;
  compact?: boolean;
}) {
  if (results.length === 0) {
    return (
      <div className="rounded-md border border-dashed border-[var(--jkd-border)] bg-[var(--jkd-bg-secondary)] p-10 text-center text-sm text-[var(--jkd-text)]">
        {emptyLabel ?? "No results yet — try a different query."}
      </div>
    );
  }

  return (
    <ul className="flex flex-col">
      {results.map((r, i) => (
        <motion.li
          key={r.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.25,
            delay: Math.min(i * 0.02, 0.2),
            ease: [0.4, 0, 0.2, 1],
          }}
        >
          <Link
            href={r.url}
            onClick={onSelect}
            className={cn(
              "group flex items-start gap-4 rounded-md border border-transparent px-4 py-3 transition-colors duration-jkd ease-jkd hover:border-[var(--jkd-border)] hover:bg-[var(--jkd-bg-secondary)]",
              compact && "px-3 py-2"
            )}
          >
            <span
              aria-hidden
              className={`iconoir iconoir-${typeIcon[r.type]} mt-1 shrink-0 text-[var(--jkd-accent)]`}
            />
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2 text-xs">
                <span className="txt-up text-[var(--jkd-text)]">
                  {typeLabel[r.type]}
                </span>
                {r.category && (
                  <span className="text-[var(--jkd-text)]">· {r.category}</span>
                )}
              </div>
              <p
                className="mt-0.5 text-base font-medium text-[var(--jkd-heading)] [&_mark]:bg-[var(--jkd-accent)] [&_mark]:text-[var(--jkd-on-accent)] [&_mark]:px-0.5 [&_mark]:rounded-sm"
                dangerouslySetInnerHTML={{
                  __html: highlight(r.title, query),
                }}
              />
              {!compact && r.description && (
                <p
                  className="mt-1 line-clamp-2 text-sm text-[var(--jkd-text)] [&_mark]:bg-transparent [&_mark]:text-[var(--jkd-heading)] [&_mark]:font-medium"
                  dangerouslySetInnerHTML={{
                    __html: highlight(r.description, query),
                  }}
                />
              )}
            </div>
            <span
              aria-hidden
              className="iconoir iconoir-arrow-right mt-1 shrink-0 text-[var(--jkd-text)] transition-transform duration-jkd ease-jkd group-hover:translate-x-0.5 group-hover:text-[var(--jkd-heading)]"
            />
          </Link>
        </motion.li>
      ))}
    </ul>
  );
}
