import { notFound } from "next/navigation";
import { PageHeader } from "@/components/layout/page-header";
import { Container } from "@/components/ui/container";

export default async function BlogPost({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  // Placeholder — MDX loader lands in the next iteration.
  if (!slug) notFound();

  return (
    <>
      <PageHeader
        title={slug.replace(/-/g, " ")}
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Writing", href: "/blog" },
          { label: slug },
        ]}
      />
      <Container className="py-16">
        <p className="text-[var(--jkd-text)]">
          Post content will render here once the MDX pipeline is wired up.
        </p>
      </Container>
    </>
  );
}
