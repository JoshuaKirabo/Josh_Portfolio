import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { Container } from "@/components/ui/container";

export const metadata: Metadata = { title: "Portfolio" };

export default function PortfolioIndex() {
  return (
    <>
      <PageHeader
        title="Portfolio"
        subtitle="A selection of recent work."
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Portfolio" },
        ]}
      />
      <Container className="py-16">
        <p className="text-[var(--jkd-text)]">
          Portfolio grid coming in the next iteration — filterable categories,
          cover images, and case studies.
        </p>
      </Container>
    </>
  );
}
