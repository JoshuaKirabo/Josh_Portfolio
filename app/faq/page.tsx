import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { Container } from "@/components/ui/container";

export const metadata: Metadata = { title: "FAQ" };

export default function FaqIndex() {
  return (
    <>
      <PageHeader
        title="FAQ"
        subtitle="How I work, in short."
        crumbs={[
          { label: "Home", href: "/" },
          { label: "FAQ" },
        ]}
      />
      <Container className="py-16">
        <p className="text-[var(--jkd-text)]">
          FAQ accordion coming in the next iteration.
        </p>
      </Container>
    </>
  );
}
