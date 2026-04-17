import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Icon } from "@/components/ui/icon";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";

export const metadata: Metadata = { title: "UI Kit" };

export default function UiKitPage() {
  return (
    <>
      <PageHeader
        title="UI Kit"
        subtitle="Design tokens and component primitives."
        crumbs={[
          { label: "Home", href: "/" },
          { label: "UI Kit" },
        ]}
      />

      <Container className="space-y-20 py-16">
        {/* Colors */}
        <section className="space-y-6">
          <Badge icon={<Icon name="color-filter" size="xs" />}>Colors</Badge>
          <h2 className="text-display-3 text-[var(--jkd-heading)]">
            Color tokens
          </h2>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {[
              ["Accent", "--jkd-accent"],
              ["Background", "--jkd-bg"],
              ["Surface", "--jkd-bg-secondary"],
              ["Dark", "--jkd-dark"],
              ["Heading", "--jkd-heading"],
              ["Text", "--jkd-text"],
              ["Border", "--jkd-border"],
              ["Inverted", "--jkd-inverted"],
            ].map(([name, token]) => (
              <div
                key={token}
                className="rounded-lg border border-[var(--jkd-border)] bg-[var(--jkd-bg-secondary)] p-4"
              >
                <div
                  className="mb-3 h-16 w-full rounded-md border border-[var(--jkd-border)]"
                  style={{ backgroundColor: `var(${token})` }}
                />
                <p className="font-medium text-[var(--jkd-heading)]">{name}</p>
                <code className="text-xs text-[var(--jkd-text)]">{token}</code>
              </div>
            ))}
          </div>
        </section>

        {/* Typography */}
        <section className="space-y-6">
          <Badge icon={<Icon name="text" size="xs" />}>Typography</Badge>
          <h2 className="text-display-3 text-[var(--jkd-heading)]">
            Type scale
          </h2>
          <div className="space-y-4">
            {[
              ["H1", <h1 key="h1">The quick brown fox</h1>],
              ["H2", <h2 key="h2">The quick brown fox</h2>],
              ["H3", <h3 key="h3">The quick brown fox</h3>],
              ["H4", <h4 key="h4">The quick brown fox</h4>],
              ["H5", <h5 key="h5">The quick brown fox</h5>],
              ["H6", <h6 key="h6">The quick brown fox</h6>],
            ].map(([label, el]) => (
              <div
                key={label as string}
                className="flex flex-col gap-2 border-b border-[var(--jkd-border)] pb-4 md:flex-row md:items-end md:gap-8"
              >
                <code className="w-16 shrink-0 text-xs text-[var(--jkd-text)]">
                  {label as string}
                </code>
                {el as React.ReactNode}
              </div>
            ))}
          </div>
        </section>

        {/* Buttons */}
        <section className="space-y-6">
          <Badge icon={<Icon name="cursor-pointer" size="xs" />}>Buttons</Badge>
          <h2 className="text-display-3 text-[var(--jkd-heading)]">
            Button variants
          </h2>
          <div className="flex flex-wrap gap-3">
            <Button variant="accent">Accent</Button>
            <Button variant="dark">Dark</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="simple" iconRight={<Icon name="arrow-right" size="sm" />}>
              Simple link
            </Button>
            <Button
              variant="accent"
              iconRight={<Icon name="arrow-right" size="sm" />}
            >
              With icon
            </Button>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Button size="sm">Small</Button>
            <Button size="md">Medium</Button>
            <Button size="lg">Large</Button>
          </div>
        </section>

        {/* Badges */}
        <section className="space-y-6">
          <Badge icon={<Icon name="bookmark" size="xs" />}>Badges</Badge>
          <h2 className="text-display-3 text-[var(--jkd-heading)]">
            Badges
          </h2>
          <div className="flex flex-wrap gap-3">
            <Badge>Default</Badge>
            <Badge icon={<Icon name="star" size="xs" />}>With icon</Badge>
            <Badge variant="outline">Outline</Badge>
            <Badge variant="outline" icon={<Icon name="verified-badge" size="xs" />}>
              Verified
            </Badge>
          </div>
        </section>

        {/* Breadcrumbs */}
        <section className="space-y-6">
          <Badge icon={<Icon name="nav-arrow-right" size="xs" />}>
            Breadcrumbs
          </Badge>
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Section", href: "#" },
              { label: "Current page" },
            ]}
          />
        </section>
      </Container>
    </>
  );
}
