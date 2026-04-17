import Link from "next/link";
import Image from "next/image";
import { Icon } from "@/components/ui/icon";
import { formatDate, isoDate } from "@/lib/date";
import type { BlogFrontmatter, Post } from "@/lib/mdx";

export function PostCard({ post }: { post: Post<BlogFrontmatter> }) {
  const { slug, frontmatter, readingTime } = post;
  const href = `/blog/${slug}`;

  return (
    <article className="group flex flex-col overflow-hidden rounded-lg border border-[var(--jkd-border)] bg-[var(--jkd-bg-secondary)] transition-colors duration-jkd ease-jkd hover:border-[var(--jkd-border-active)]">
      <Link href={href} className="flex h-full flex-col">
        {frontmatter.cover && (
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--jkd-dark)]">
            <Image
              src={frontmatter.cover}
              alt={frontmatter.title}
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover transition-transform duration-[600ms] ease-jkd group-hover:scale-[1.03]"
            />
          </div>
        )}

        <div className="flex flex-1 flex-col gap-4 p-6">
          <div className="flex flex-wrap items-center gap-3 text-xs text-[var(--jkd-text)]">
            {frontmatter.date && (
              <time dateTime={isoDate(frontmatter.date)}>
                {formatDate(frontmatter.date)}
              </time>
            )}
            <span className="inline-block h-1 w-1 rounded-full bg-[var(--jkd-border-active)]" />
            <span>{readingTime}</span>
          </div>

          <h3 className="text-display-5 text-[var(--jkd-heading)] group-hover:text-[var(--jkd-accent)] transition-colors duration-jkd ease-jkd">
            {frontmatter.title}
          </h3>

          {frontmatter.description && (
            <p className="line-clamp-2 text-sm text-[var(--jkd-text)]">
              {frontmatter.description}
            </p>
          )}

          <div className="mt-auto flex items-center justify-between pt-2">
            <div className="flex flex-wrap gap-2">
              {(frontmatter.tags ?? []).slice(0, 3).map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-[var(--jkd-border)] px-2 py-0.5 text-[11px] text-[var(--jkd-text)]"
                >
                  {t}
                </span>
              ))}
            </div>
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--jkd-border)] transition-transform duration-jkd ease-jkd group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:border-[var(--jkd-accent)] group-hover:text-[var(--jkd-accent)]">
              <Icon name="arrow-up-right" size="xs" />
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}
