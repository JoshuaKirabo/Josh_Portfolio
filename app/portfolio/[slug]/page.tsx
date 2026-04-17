import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/layout/page-header";
import { Container } from "@/components/ui/container";
import { MDXContent } from "@/components/mdx/mdx-content";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import {
  getAllPosts,
  getAllSlugs,
  getPost,
  type PortfolioFrontmatter,
} from "@/lib/mdx";

export async function generateStaticParams() {
  const slugs = await getAllSlugs("portfolio");
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost<PortfolioFrontmatter>("portfolio", slug);
  if (!post) return {};
  return {
    title: post.frontmatter.title,
    description: post.frontmatter.description,
    openGraph: {
      title: post.frontmatter.title,
      description: post.frontmatter.description,
      images: post.frontmatter.cover ? [{ url: post.frontmatter.cover }] : [],
    },
  };
}

export default async function PortfolioCase({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPost<PortfolioFrontmatter>("portfolio", slug);
  if (!post) notFound();

  const all = await getAllPosts<PortfolioFrontmatter>("portfolio");
  const idx = all.findIndex((p) => p.slug === post.slug);
  const next = idx >= 0 ? all[(idx + 1) % all.length] : undefined;

  const meta = [
    { label: "Client", value: post.frontmatter.client },
    { label: "Role", value: post.frontmatter.role },
    { label: "Year", value: post.frontmatter.year },
    { label: "Category", value: post.frontmatter.category },
  ].filter((m) => m.value);

  return (
    <>
      <PageHeader
        title={post.frontmatter.title}
        subtitle={post.frontmatter.description}
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Portfolio", href: "/portfolio" },
          { label: post.frontmatter.title },
        ]}
      >
        {post.frontmatter.url && (
          <Button
            href={post.frontmatter.url}
            variant="outline"
            size="sm"
            iconRight={<Icon name="arrow-up-right" size="xs" />}
          >
            Visit live
          </Button>
        )}
      </PageHeader>

      {post.frontmatter.cover && (
        <Container className="pt-10">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg border border-[var(--jkd-border)]">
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

      {meta.length > 0 && (
        <Container className="pt-10">
          <dl className="grid gap-4 rounded-lg border border-[var(--jkd-border)] bg-[var(--jkd-bg-secondary)] p-6 sm:grid-cols-2 md:grid-cols-4">
            {meta.map((m) => (
              <div key={m.label}>
                <dt className="txt-up muted">{m.label}</dt>
                <dd className="mt-1 text-[var(--jkd-heading)]">{m.value as string}</dd>
              </div>
            ))}
          </dl>

          {post.frontmatter.tech && post.frontmatter.tech.length > 0 && (
            <div className="mt-6 flex flex-wrap items-center gap-2">
              <span className="txt-up muted">Stack</span>
              {post.frontmatter.tech.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-[var(--jkd-border)] px-2.5 py-1 text-xs text-[var(--jkd-text)]"
                >
                  {t}
                </span>
              ))}
            </div>
          )}
        </Container>
      )}

      <Container size="md" className="py-16">
        <article className="mdx-body">
          <MDXContent source={post.content} />
        </article>
      </Container>

      {next && (
        <section className="border-t border-[var(--jkd-border)] py-16">
          <Container>
            <span className="txt-up muted">Next case study</span>
            <Link
              href={`/portfolio/${next.slug}`}
              className="group mt-3 flex items-center justify-between gap-6 rounded-lg border border-[var(--jkd-border)] p-6 transition-colors hover:border-[var(--jkd-border-active)]"
            >
              <div>
                <h3 className="text-display-3 text-[var(--jkd-heading)] group-hover:text-[var(--jkd-accent)]">
                  {next.frontmatter.title}
                </h3>
                {next.frontmatter.description && (
                  <p className="mt-2 max-w-[60ch] text-[var(--jkd-text)]">
                    {next.frontmatter.description}
                  </p>
                )}
              </div>
              <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-[var(--jkd-border)] transition-transform duration-jkd ease-jkd group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:border-[var(--jkd-accent)] group-hover:text-[var(--jkd-accent)]">
                <Icon name="arrow-up-right" size="md" />
              </span>
            </Link>
          </Container>
        </section>
      )}
    </>
  );
}
