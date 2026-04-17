import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHeader } from "@/components/layout/page-header";
import { Container } from "@/components/ui/container";
import { SearchClient } from "@/components/search/search-client";

export const metadata: Metadata = {
  title: "Search",
  description: "Search writing, work, and FAQ across the site.",
};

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
        subtitle="Fuzzy search across every post, case study, and FAQ."
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Search" },
        ]}
      />
      <Container className="max-w-3xl py-12">
        <Suspense fallback={null}>
          <SearchClient initialQuery={q} />
        </Suspense>
      </Container>
    </>
  );
}
