import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { Container } from "@/components/ui/container";
import { PortfolioGrid } from "@/components/portfolio/category-filter";
import { getAllPosts, type PortfolioFrontmatter } from "@/lib/mdx";

export const metadata: Metadata = {
  title: "Portfolio",
  description: "A selection of recent work.",
};

export default async function PortfolioIndex() {
  const posts = await getAllPosts<PortfolioFrontmatter>("portfolio");

  return (
    <>
      <PageHeader
        title="Portfolio"
        subtitle="A selection of recent work — brands, products, and experiments."
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Portfolio" },
        ]}
      />
      <Container className="py-16">
        <PortfolioGrid posts={posts} />
      </Container>
    </>
  );
}
