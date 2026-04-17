import Link from "next/link";
import { Icon } from "./icon";
import { cn } from "@/lib/cn";

export type Crumb = { label: string; href?: string };

export function Breadcrumbs({
  items,
  className,
}: {
  items: Crumb[];
  className?: string;
}) {
  return (
    <nav
      aria-label="Breadcrumbs"
      className={cn(
        "flex flex-wrap items-center gap-2 text-xs text-[var(--jkd-text)]",
        className
      )}
    >
      {items.map((item, i) => {
        const last = i === items.length - 1;
        return (
          <span key={`${item.label}-${i}`} className="inline-flex items-center gap-2">
            {item.href && !last ? (
              <Link
                href={item.href}
                className="hover:text-[var(--jkd-heading)] transition-colors"
              >
                {item.label}
              </Link>
            ) : (
              <span className={last ? "text-[var(--jkd-heading)]" : undefined}>
                {item.label}
              </span>
            )}
            {!last && (
              <Icon
                name="nav-arrow-right"
                size="xs"
                className="opacity-60"
              />
            )}
          </span>
        );
      })}
    </nav>
  );
}
