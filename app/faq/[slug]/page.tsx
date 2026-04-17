import { notFound } from "next/navigation";
import { PageHeader } from "@/components/layout/page-header";
import { Container } from "@/components/ui/container";

export default async function FaqSingle({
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
          { label: "FAQ", href: "/faq" },
          { label: slug },
        ]}
      />
      <Container className="py-16">
        <p className="text-[var(--jkd-text)]">
          FAQ answer will render here once MDX content is loaded.
        </p>
      </Container>
    </>
  );
}
