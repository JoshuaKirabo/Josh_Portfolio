import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { Container } from "@/components/ui/container";

export const metadata: Metadata = { title: "Writing" };

export default function BlogIndex() {
  return (
    <>
      <PageHeader
        title="Writing"
        subtitle="Notes on design, engineering, and craft."
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Writing" },
        ]}
      />
      <Container className="py-16">
        <p className="text-[var(--jkd-text)]">
          Blog archive coming in the next iteration — MDX pipeline, tags,
          reading time, and pagination.
        </p>
      </Container>
    </>
  );
}
