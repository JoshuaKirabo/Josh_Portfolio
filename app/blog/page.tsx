import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/layout/page-header";
import { Container } from "@/components/ui/container";
import { PostCard } from "@/components/blog/post-card";
import { Pagination } from "@/components/ui/pagination";
import { getAllPosts, type BlogFrontmatter } from "@/lib/mdx";
import { Icon } from "@/components/ui/icon";

export const metadata: Metadata = {
  title: "Writing",
  description: "Notes on design, engineering, and craft.",
};

const POSTS_PER_PAGE = 9;

export default async function BlogIndex({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; tag?: string }>;
}) {
  const { page: pageStr, tag } = await searchParams;
  const page = Math.max(1, Number(pageStr) || 1);

  const all = await getAllPosts<BlogFrontmatter>("blog");
  const filtered = tag
    ? all.filter((p) => (p.frontmatter.tags ?? []).includes(tag))
    : all;

  const totalPages = Math.max(1, Math.ceil(filtered.length / POSTS_PER_PAGE));
  const slice = filtered.slice(
    (page - 1) * POSTS_PER_PAGE,
    page * POSTS_PER_PAGE
  );

  const allTags = [
    ...new Set(all.flatMap((p) => p.frontmatter.tags ?? [])),
  ].sort();

  return (
    <>
      <PageHeader
        title="Writing"
        subtitle="Notes on design, engineering, and craft."
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Writing" },
        ]}
      />

      <Container className="py-16">
        {allTags.length > 0 && (
          <nav
            aria-label="Filter by tag"
            className="mb-10 flex flex-wrap items-center gap-2"
          >
            <Link
              href="/blog"
              className={`rounded-full border px-3 py-1.5 text-xs transition-colors ${
                !tag
                  ? "border-[var(--jkd-accent)] bg-[var(--jkd-accent)] text-[var(--jkd-on-accent)]"
                  : "border-[var(--jkd-border)] text-[var(--jkd-text)] hover:border-[var(--jkd-border-active)] hover:text-[var(--jkd-heading)]"
              }`}
            >
              All ({all.length})
            </Link>
            {allTags.map((t) => {
              const count = all.filter((p) =>
                (p.frontmatter.tags ?? []).includes(t)
              ).length;
              const active = tag === t;
              return (
                <Link
                  key={t}
                  href={`/blog?tag=${encodeURIComponent(t)}`}
                  className={`rounded-full border px-3 py-1.5 text-xs transition-colors ${
                    active
                      ? "border-[var(--jkd-accent)] bg-[var(--jkd-accent)] text-[var(--jkd-on-accent)]"
                      : "border-[var(--jkd-border)] text-[var(--jkd-text)] hover:border-[var(--jkd-border-active)] hover:text-[var(--jkd-heading)]"
                  }`}
                >
                  {t} <span className="opacity-60">({count})</span>
                </Link>
              );
            })}
          </nav>
        )}

        {slice.length === 0 ? (
          <div className="flex flex-col items-center gap-4 rounded-lg border border-dashed border-[var(--jkd-border)] py-20 text-center">
            <Icon name="page" size="lg" />
            <p className="text-[var(--jkd-text)]">No posts yet. Check back soon.</p>
          </div>
        ) : (
          <>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {slice.map((post) => (
                <PostCard key={post.slug} post={post} />
              ))}
            </div>
            <div className="mt-12">
              <Pagination
                currentPage={page}
                totalPages={totalPages}
                hrefFor={(p) => {
                  const params = new URLSearchParams();
                  if (p > 1) params.set("page", String(p));
                  if (tag) params.set("tag", tag);
                  const qs = params.toString();
                  return qs ? `/blog?${qs}` : "/blog";
                }}
              />
            </div>
          </>
        )}
      </Container>
    </>
  );
}
