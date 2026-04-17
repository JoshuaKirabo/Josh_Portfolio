import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/layout/page-header";
import { Container } from "@/components/ui/container";
import { MDXContent } from "@/components/mdx/mdx-content";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import {
  getAllSlugs,
  getPost,
  type FaqFrontmatter,
} from "@/lib/mdx";

export async function generateStaticParams() {
  const slugs = await getAllSlugs("faq");
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost<FaqFrontmatter>("faq", slug);
  if (!post) return {};
  return {
    title: post.frontmatter.title,
    description: post.frontmatter.description,
  };
}

export default async function FaqSingle({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPost<FaqFrontmatter>("faq", slug);
  if (!post) notFound();

  return (
    <>
      <PageHeader
        title={post.frontmatter.title}
        subtitle={post.frontmatter.description}
        crumbs={[
          { label: "Home", href: "/" },
          { label: "FAQ", href: "/faq" },
          { label: post.frontmatter.title },
        ]}
      />
      <Container size="md" className="py-16">
        <article className="mdx-body">
          <MDXContent source={post.content} />
        </article>

        <div className="mt-12 border-t border-[var(--jkd-border)] pt-8">
          <Button
            href="/faq"
            variant="simple"
            iconLeft={<Icon name="arrow-left" size="sm" />}
          >
            Back to all FAQs
          </Button>
        </div>
      </Container>
    </>
  );
}
