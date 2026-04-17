"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { SearchInput } from "@/components/search/search-input";
import { useSearch } from "@/lib/use-search";
import { highlight, type SearchResult } from "@/lib/search";
import { cn } from "@/lib/cn";

type QuickLink = {
  id: string;
  label: string;
  href: string;
  icon: string;
};

const QUICK_LINKS: QuickLink[] = [
  { id: "q-home", label: "Home", href: "/", icon: "home" },
  { id: "q-work", label: "Work", href: "/portfolio", icon: "app-window" },
  { id: "q-writing", label: "Writing", href: "/blog", icon: "edit-pencil" },
  { id: "q-faq", label: "FAQ", href: "/faq", icon: "help-circle" },
  { id: "q-uikit", label: "UI Kit", href: "/uikit", icon: "palette" },
];

const typeIcon: Record<SearchResult["type"], string> = {
  post: "edit-pencil",
  project: "app-window",
  faq: "help-circle",
};

export function CommandPalette() {
  const router = useRouter();
  const pathname = usePathname();

  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const { results } = useSearch(query, { limit: 8 });

  const showingQuick = !query.trim();
  const rows = useMemo<
    Array<{ kind: "quick"; link: QuickLink } | { kind: "result"; result: SearchResult }>
  >(
    () =>
      showingQuick
        ? QUICK_LINKS.map((l) => ({ kind: "quick" as const, link: l }))
        : results.map((r) => ({ kind: "result" as const, result: r })),
    [showingQuick, results]
  );

  const close = useCallback(() => {
    setOpen(false);
    setQuery("");
    setSelected(0);
  }, []);

  // Close on route change
  useEffect(() => {
    close();
  }, [pathname, close]);

  // Reset selection when rows change
  useEffect(() => {
    setSelected(0);
  }, [rows.length]);

  // Global keyboard: ⌘K / Ctrl+K opens, Escape closes.
  useEffect(() => {
    const onKey = (e: globalThis.KeyboardEvent) => {
      const mod = e.metaKey || e.ctrlKey;
      if (mod && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
        return;
      }
      if (e.key === "Escape") {
        setOpen(false);
        return;
      }
      if (e.key === "/" && !open) {
        const tag = (document.activeElement?.tagName ?? "").toLowerCase();
        if (tag === "input" || tag === "textarea") return;
        e.preventDefault();
        setOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // Lock body scroll when open.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  // Focus the input when opened.
  useEffect(() => {
    if (open) requestAnimationFrame(() => inputRef.current?.focus());
  }, [open]);

  const go = useCallback(
    (href: string) => {
      router.push(href);
      close();
    },
    [router, close]
  );

  const onInputKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelected((s) => Math.min(s + 1, Math.max(rows.length - 1, 0)));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelected((s) => Math.max(s - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      const row = rows[selected];
      if (!row) return;
      if (row.kind === "quick") go(row.link.href);
      else go(row.result.url);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open search (Cmd+K)"
        className="hidden md:inline-flex items-center gap-2 rounded-full border border-[var(--jkd-border)] bg-[var(--jkd-bg-secondary)] px-3 py-1.5 text-xs text-[var(--jkd-text)] transition-colors duration-jkd ease-jkd hover:border-[var(--jkd-border-active)] hover:text-[var(--jkd-heading)]"
      >
        <span aria-hidden className="iconoir iconoir-search" />
        <span>Search…</span>
        <kbd className="rounded-sm border border-[var(--jkd-border)] bg-[var(--jkd-bg)] px-1.5 py-0.5 font-medium text-[var(--jkd-text)]">
          ⌘K
        </kbd>
      </button>

      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open search"
        className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--jkd-border)] text-[var(--jkd-heading)] transition-colors hover:border-[var(--jkd-border-active)]"
      >
        <span aria-hidden className="iconoir iconoir-search" />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            key="backdrop"
            role="dialog"
            aria-modal="true"
            aria-label="Search"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[80] bg-black/50 p-4 backdrop-blur-sm md:p-10"
            onClick={close}
          >
            <motion.div
              key="panel"
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.4, 0, 0.2, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="mx-auto max-w-2xl overflow-hidden rounded-xl border border-[var(--jkd-border)] bg-[var(--jkd-bg)] shadow-2xl"
            >
              <div className="border-b border-[var(--jkd-border)] p-3">
                <SearchInput
                  ref={inputRef}
                  value={query}
                  onValueChange={setQuery}
                  onKeyDown={onInputKeyDown}
                  placeholder="Search anything, or press / anywhere…"
                  size="md"
                  autoFocus
                />
              </div>

              <div className="max-h-[60vh] overflow-y-auto p-2">
                {showingQuick && (
                  <p className="txt-up px-3 pb-2 pt-1 text-[var(--jkd-text)]">
                    Quick links
                  </p>
                )}
                {rows.length === 0 ? (
                  <div className="px-6 py-10 text-center text-sm text-[var(--jkd-text)]">
                    No matches for “{query}”.
                  </div>
                ) : (
                  <ul className="flex flex-col">
                    {rows.map((row, idx) => {
                      const active = idx === selected;
                      if (row.kind === "quick") {
                        const link = row.link;
                        return (
                          <li key={link.id}>
                            <Link
                              href={link.href}
                              onClick={close}
                              onMouseEnter={() => setSelected(idx)}
                              className={cn(
                                "flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors",
                                active
                                  ? "bg-[var(--jkd-bg-secondary)] text-[var(--jkd-heading)]"
                                  : "text-[var(--jkd-text)]"
                              )}
                            >
                              <span
                                aria-hidden
                                className={`iconoir iconoir-${link.icon} shrink-0 ${
                                  active
                                    ? "text-[var(--jkd-accent)]"
                                    : "text-[var(--jkd-text)]"
                                }`}
                              />
                              <span className="flex-1">{link.label}</span>
                              <span className="text-[10px] text-[var(--jkd-text)]">
                                Go
                              </span>
                            </Link>
                          </li>
                        );
                      }
                      const r = row.result;
                      return (
                        <li key={r.id}>
                          <Link
                            href={r.url}
                            onClick={close}
                            onMouseEnter={() => setSelected(idx)}
                            className={cn(
                              "flex items-start gap-3 rounded-md px-3 py-2 transition-colors",
                              active
                                ? "bg-[var(--jkd-bg-secondary)]"
                                : ""
                            )}
                          >
                            <span
                              aria-hidden
                              className={`iconoir iconoir-${typeIcon[r.type]} mt-1 shrink-0 ${
                                active
                                  ? "text-[var(--jkd-accent)]"
                                  : "text-[var(--jkd-text)]"
                              }`}
                            />
                            <div className="min-w-0 flex-1">
                              <p
                                className="truncate text-sm font-medium text-[var(--jkd-heading)] [&_mark]:bg-[var(--jkd-accent)] [&_mark]:text-[var(--jkd-on-accent)] [&_mark]:px-0.5 [&_mark]:rounded-sm"
                                dangerouslySetInnerHTML={{
                                  __html: highlight(r.title, query),
                                }}
                              />
                              {r.description && (
                                <p
                                  className="mt-0.5 line-clamp-1 text-xs text-[var(--jkd-text)]"
                                  dangerouslySetInnerHTML={{
                                    __html: highlight(r.description, query),
                                  }}
                                />
                              )}
                            </div>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>

              <div className="flex items-center justify-between border-t border-[var(--jkd-border)] px-4 py-2 text-[11px] text-[var(--jkd-text)]">
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1.5">
                    <kbd className="rounded-sm border border-[var(--jkd-border)] bg-[var(--jkd-bg-secondary)] px-1 py-0.5">
                      ↑↓
                    </kbd>
                    navigate
                  </span>
                  <span className="flex items-center gap-1.5">
                    <kbd className="rounded-sm border border-[var(--jkd-border)] bg-[var(--jkd-bg-secondary)] px-1 py-0.5">
                      ↵
                    </kbd>
                    open
                  </span>
                  <span className="flex items-center gap-1.5">
                    <kbd className="rounded-sm border border-[var(--jkd-border)] bg-[var(--jkd-bg-secondary)] px-1 py-0.5">
                      esc
                    </kbd>
                    close
                  </span>
                </div>
                <Link
                  href={`/search${query ? `?q=${encodeURIComponent(query)}` : ""}`}
                  onClick={close}
                  className="text-[var(--jkd-heading)] hover:text-[var(--jkd-accent)]"
                >
                  Open full search →
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
