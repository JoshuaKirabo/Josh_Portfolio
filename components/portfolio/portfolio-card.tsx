import Link from "next/link";
import Image from "next/image";
import { Icon } from "@/components/ui/icon";
import type { PortfolioFrontmatter, Post } from "@/lib/mdx";

export function PortfolioCard({ post }: { post: Post<PortfolioFrontmatter> }) {
  const { slug, frontmatter } = post;
  const href = `/portfolio/${slug}`;

  return (
    <Link
      href={href}
      className="group relative flex flex-col overflow-hidden rounded-lg border border-[var(--jkd-border)] bg-[var(--jkd-bg-secondary)] transition-colors duration-jkd ease-jkd hover:border-[var(--jkd-border-active)]"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--jkd-dark)]">
        {frontmatter.cover ? (
          <Image
            src={frontmatter.cover}
            alt={frontmatter.title}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-[600ms] ease-jkd group-hover:scale-[1.04]"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-[var(--jkd-text)]">
            <Icon name="media-image" size="xl" />
          </div>
        )}

        <span className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--jkd-border)] bg-[var(--jkd-bg-secondary)]/80 text-[var(--jkd-heading)] backdrop-blur transition-all duration-jkd ease-jkd group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:border-[var(--jkd-accent)] group-hover:text-[var(--jkd-accent)]">
          <Icon name="arrow-up-right" size="xs" />
        </span>
      </div>

      <div className="flex flex-col gap-2 p-5">
        <div className="flex items-center gap-2 text-xs text-[var(--jkd-text)]">
          {frontmatter.category && <span>{frontmatter.category}</span>}
          {frontmatter.category && frontmatter.year && (
            <span className="inline-block h-1 w-1 rounded-full bg-[var(--jkd-border-active)]" />
          )}
          {frontmatter.year && <span>{frontmatter.year}</span>}
        </div>
        <h3 className="text-display-5 text-[var(--jkd-heading)] group-hover:text-[var(--jkd-accent)] transition-colors duration-jkd ease-jkd">
          {frontmatter.title}
        </h3>
        {frontmatter.description && (
          <p className="line-clamp-2 text-sm text-[var(--jkd-text)]">
            {frontmatter.description}
          </p>
        )}
      </div>
    </Link>
  );
}
