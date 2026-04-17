import Link from "next/link";
import { Icon } from "./icon";
import { cn } from "@/lib/cn";

export function Pagination({
  currentPage,
  totalPages,
  hrefFor,
  className,
}: {
  currentPage: number;
  totalPages: number;
  hrefFor: (page: number) => string;
  className?: string;
}) {
  if (totalPages <= 1) return null;

  const pages: (number | "dots")[] = [];
  const range = (a: number, b: number) =>
    Array.from({ length: b - a + 1 }, (_, i) => a + i);

  if (totalPages <= 7) {
    pages.push(...range(1, totalPages));
  } else {
    pages.push(1);
    if (currentPage > 3) pages.push("dots");
    for (
      let p = Math.max(2, currentPage - 1);
      p <= Math.min(totalPages - 1, currentPage + 1);
      p++
    ) {
      pages.push(p);
    }
    if (currentPage < totalPages - 2) pages.push("dots");
    pages.push(totalPages);
  }

  const base =
    "inline-flex h-10 min-w-10 items-center justify-center rounded-full border border-[var(--jkd-border)] px-3 text-sm transition-colors hover:border-[var(--jkd-border-active)] hover:text-[var(--jkd-heading)]";
  const active =
    "bg-[var(--jkd-accent)] text-[var(--jkd-on-accent)] border-[var(--jkd-accent)] hover:bg-[var(--jkd-accent)]";

  return (
    <nav
      aria-label="Pagination"
      className={cn("flex items-center justify-center gap-2", className)}
    >
      {currentPage > 1 && (
        <Link href={hrefFor(currentPage - 1)} className={base} aria-label="Previous page">
          <Icon name="nav-arrow-left" size="sm" />
        </Link>
      )}

      {pages.map((p, i) =>
        p === "dots" ? (
          <span key={`dots-${i}`} className="px-2 text-[var(--jkd-text)]">
            …
          </span>
        ) : (
          <Link
            key={p}
            href={hrefFor(p)}
            className={cn(base, p === currentPage && active)}
            aria-current={p === currentPage ? "page" : undefined}
          >
            {p}
          </Link>
        )
      )}

      {currentPage < totalPages && (
        <Link href={hrefFor(currentPage + 1)} className={base} aria-label="Next page">
          <Icon name="nav-arrow-right" size="sm" />
        </Link>
      )}
    </nav>
  );
}
