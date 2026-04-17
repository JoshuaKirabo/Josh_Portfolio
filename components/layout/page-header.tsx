import type { ReactNode } from "react";
import { Container } from "@/components/ui/container";
import { Breadcrumbs, type Crumb } from "@/components/ui/breadcrumbs";
import { cn } from "@/lib/cn";

/**
 * Page header — ports `template-parts/layout/header.php`.
 * Shows title, optional subtitle, and breadcrumbs.
 */
export function PageHeader({
  title,
  subtitle,
  crumbs,
  children,
  className,
}: {
  title: string;
  subtitle?: ReactNode;
  crumbs?: Crumb[];
  children?: ReactNode;
  className?: string;
}) {
  return (
    <section
      className={cn(
        "relative border-b border-[var(--jkd-border)] py-16 md:py-24",
        className
      )}
    >
      <Container>
        <div className="overflow-hd">
          <h1 className="text-display-1 text-[var(--jkd-heading)]">{title}</h1>
        </div>
        {subtitle && (
          <div className="overflow-hd mt-4 max-w-[65ch]">
            <p className="text-[var(--jkd-text)]">{subtitle}</p>
          </div>
        )}
        {crumbs && crumbs.length > 0 && (
          <div className="mt-8">
            <Breadcrumbs items={crumbs} />
          </div>
        )}
        {children && <div className="mt-8">{children}</div>}
      </Container>

      <span
        className="plus-icon absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2"
        aria-hidden
      />
    </section>
  );
}
