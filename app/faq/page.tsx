import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { Container } from "@/components/ui/container";
import { FaqAccordion, type FaqItem } from "@/components/faq/faq-accordion";
import { getAllPosts, type FaqFrontmatter } from "@/lib/mdx";

export const metadata: Metadata = {
  title: "FAQ",
  description: "How I work, in short.",
};

export default async function FaqIndex() {
  const posts = await getAllPosts<FaqFrontmatter>("faq");

  const items: FaqItem[] = posts.map((p) => ({
    slug: p.slug,
    question: p.frontmatter.title,
    answer: p.content.trim(),
    category: p.frontmatter.category,
  }));

  // Group by category
  const groups = new Map<string, FaqItem[]>();
  for (const item of items) {
    const key = item.category ?? "General";
    const list = groups.get(key) ?? [];
    list.push(item);
    groups.set(key, list);
  }

  return (
    <>
      <PageHeader
        title="FAQ"
        subtitle="Common questions about how I work, priced, and ship."
        crumbs={[
          { label: "Home", href: "/" },
          { label: "FAQ" },
        ]}
      />

      <Container size="md" className="space-y-14 py-16">
        {items.length === 0 ? (
          <p className="text-[var(--jkd-text)]">No FAQs yet. Check back soon.</p>
        ) : groups.size > 1 ? (
          [...groups.entries()].map(([cat, list]) => (
            <section key={cat}>
              <h2 className="mb-5 text-display-5 text-[var(--jkd-heading)]">{cat}</h2>
              <FaqAccordion items={list} />
            </section>
          ))
        ) : (
          <FaqAccordion items={items} />
        )}
      </Container>
    </>
  );
}
