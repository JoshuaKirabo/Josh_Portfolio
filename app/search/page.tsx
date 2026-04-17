import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { Container } from "@/components/ui/container";

export const metadata: Metadata = { title: "Search" };

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = "" } = await searchParams;

  return (
    <>
      <PageHeader
        title={q ? `Results for “${q}”` : "Search"}
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Search" },
        ]}
      />
      <Container className="py-16">
        <p className="text-[var(--jkd-text)]">
          Search results will render here once Algolia is wired up (or the
          local fallback filter, if env vars are unset).
        </p>
      </Container>
    </>
  );
}
