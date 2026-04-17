import { notFound } from "next/navigation";
import { PageHeader } from "@/components/layout/page-header";
import { Container } from "@/components/ui/container";

export default async function PortfolioCase({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!slug) notFound();

  return (
    <>
      <PageHeader
        title={slug.replace(/-/g, " ")}
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Portfolio", href: "/portfolio" },
          { label: slug },
        ]}
      />
      <Container className="py-16">
        <p className="text-[var(--jkd-text)]">
          Case study content will render here once the MDX pipeline is wired up.
        </p>
      </Container>
    </>
  );
}
