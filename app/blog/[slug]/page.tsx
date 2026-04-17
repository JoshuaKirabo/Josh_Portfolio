import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/layout/page-header";
import { Container } from "@/components/ui/container";
import { MDXContent } from "@/components/mdx/mdx-content";
import { Icon } from "@/components/ui/icon";
import { Button } from "@/components/ui/button";
import {
  getAllPosts,
  getAllSlugs,
  getPost,
  type BlogFrontmatter,
} from "@/lib/mdx";
import { formatDate, isoDate } from "@/lib/date";

export async function generateStaticParams() {
  const slugs = await getAllSlugs("blog");
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost<BlogFrontmatter>("blog", slug);
  if (!post) return {};
  return {
    title: post.frontmatter.title,
    description: post.frontmatter.description,
    openGraph: {
      title: post.frontmatter.title,
      description: post.frontmatter.description,
      type: "article",
      publishedTime: isoDate(post.frontmatter.date),
      images: post.frontmatter.cover ? [{ url: post.frontmatter.cover }] : [],
    },
  };
}

export default async function BlogPost({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPost<BlogFrontmatter>("blog", slug);
  if (!post) notFound();

  // Related: same tag, exclude current, max 3
  const all = await getAllPosts<BlogFrontmatter>("blog");
  const currentTags = new Set(post.frontmatter.tags ?? []);
  const related = all
    .filter(
      (p) =>
        p.slug !== post.slug &&
        (p.frontmatter.tags ?? []).some((t) => currentTags.has(t))
    )
    .slice(0, 3);

  const siblings = all.findIndex((p) => p.slug === post.slug);
  const prev = siblings >= 0 ? all[siblings + 1] : undefined;
  const next = siblings > 0 ? all[siblings - 1] : undefined;

  return (
    <>
      <PageHeader
        title={post.frontmatter.title}
        subtitle={post.frontmatter.description}
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Writing", href: "/blog" },
          { label: post.frontmatter.title },
        ]}
      >
        <div className="flex flex-wrap items-center gap-3 text-xs text-[var(--jkd-text)]">
          {post.frontmatter.date && (
            <time dateTime={isoDate(post.frontmatter.date)}>
              {formatDate(post.frontmatter.date)}
            </time>
          )}
          <span className="inline-block h-1 w-1 rounded-full bg-[var(--jkd-border-active)]" />
          <span>{post.readingTime}</span>
          {post.frontmatter.author && (
            <>
              <span className="inline-block h-1 w-1 rounded-full bg-[var(--jkd-border-active)]" />
              <span>by {post.frontmatter.author}</span>
            </>
          )}
        </div>
      </PageHeader>

      {post.frontmatter.cover && (
        <Container className="pt-10">
          <div className="relative aspect-[21/9] w-full overflow-hidden rounded-lg border border-[var(--jkd-border)]">
            <Image
              src={post.frontmatter.cover}
              alt={post.frontmatter.title}
              fill
              sizes="(min-width: 1200px) 1100px, 100vw"
              className="object-cover"
              priority
            />
          </div>
        </Container>
      )}

      <Container size="md" className="py-16">
        <article className="mdx-body">
          <MDXContent source={post.content} />
        </article>

        {(post.frontmatter.tags ?? []).length > 0 && (
          <div className="mt-12 flex flex-wrap items-center gap-2 border-t border-[var(--jkd-border)] pt-8">
            <span className="txt-up muted">Tags</span>
            {(post.frontmatter.tags ?? []).map((t) => (
              <Link
                key={t}
                href={`/blog?tag=${encodeURIComponent(t)}`}
                className="rounded-full border border-[var(--jkd-border)] px-2.5 py-1 text-xs text-[var(--jkd-text)] transition-colors hover:border-[var(--jkd-border-active)] hover:text-[var(--jkd-heading)]"
              >
                {t}
              </Link>
            ))}
          </div>
        )}

        {(prev || next) && (
          <nav className="mt-10 grid gap-4 border-t border-[var(--jkd-border)] pt-8 md:grid-cols-2">
            {prev ? (
              <Link
                href={`/blog/${prev.slug}`}
                className="group flex flex-col gap-2 rounded-lg border border-[var(--jkd-border)] p-5 transition-colors hover:border-[var(--jkd-border-active)]"
              >
                <span className="txt-up muted inline-flex items-center gap-1">
                  <Icon name="arrow-left" size="xs" />
                  Previous
                </span>
                <span className="text-[var(--jkd-heading)] group-hover:text-[var(--jkd-accent)]">
                  {prev.frontmatter.title}
                </span>
              </Link>
            ) : (
              <span />
            )}
            {next ? (
              <Link
                href={`/blog/${next.slug}`}
                className="group flex flex-col gap-2 rounded-lg border border-[var(--jkd-border)] p-5 text-right transition-colors hover:border-[var(--jkd-border-active)]"
              >
                <span className="txt-up muted inline-flex items-center justify-end gap-1">
                  Next
                  <Icon name="arrow-right" size="xs" />
                </span>
                <span className="text-[var(--jkd-heading)] group-hover:text-[var(--jkd-accent)]">
                  {next.frontmatter.title}
                </span>
              </Link>
            ) : (
              <span />
            )}
          </nav>
        )}
      </Container>

      {related.length > 0 && (
        <section className="border-t border-[var(--jkd-border)] py-16">
          <Container>
            <div className="mb-8 flex items-center justify-between">
              <h2 className="text-display-4 text-[var(--jkd-heading)]">
                Related posts
              </h2>
              <Button
                href="/blog"
                variant="simple"
                iconRight={<Icon name="arrow-right" size="sm" />}
              >
                All posts
              </Button>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={`/blog/${r.slug}`}
                  className="group flex flex-col gap-2 rounded-lg border border-[var(--jkd-border)] p-5 transition-colors hover:border-[var(--jkd-border-active)]"
                >
                  <span className="txt-up muted">
                    {formatDate(r.frontmatter.date)}
                  </span>
                  <h3 className="text-display-6 text-[var(--jkd-heading)] group-hover:text-[var(--jkd-accent)]">
                    {r.frontmatter.title}
                  </h3>
                </Link>
              ))}
            </div>
          </Container>
        </section>
      )}
    </>
  );
}
