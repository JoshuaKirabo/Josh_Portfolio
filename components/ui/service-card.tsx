import Link from "next/link";
import { cn } from "@/lib/cn";

export function ServiceCard({
  icon,
  title,
  description,
  href,
  className,
}: {
  icon: string;
  title: string;
  description: string;
  href?: string;
  className?: string;
}) {
  const body = (
    <div
      className={cn(
        "group relative flex h-full flex-col justify-between gap-8 overflow-hidden rounded-md border border-[var(--jkd-border)] bg-[var(--jkd-bg-secondary)] p-6 transition-colors duration-jkd ease-jkd hover:border-[var(--jkd-border-active)]",
        className
      )}
    >
      <span
        aria-hidden
        className={`iconoir iconoir-${icon} text-4xl text-[var(--jkd-accent)] transition-transform duration-jkd ease-jkd group-hover:-translate-y-1`}
      />
      <div className="flex flex-col gap-2">
        <h3 className="text-xl font-medium text-[var(--jkd-heading)]">{title}</h3>
        <p className="text-sm text-[var(--jkd-text)]">{description}</p>
      </div>
      {href && (
        <span
          aria-hidden
          className="iconoir iconoir-arrow-up-right absolute right-5 top-5 text-[var(--jkd-heading)] opacity-0 transition-all duration-jkd ease-jkd group-hover:opacity-100 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      )}
    </div>
  );

  if (href) {
    return (
      <Link href={href} className="block h-full">
        {body}
      </Link>
    );
  }
  return body;
}
