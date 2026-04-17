import type { Metadata } from "next";
import type { ReactNode } from "react";
import { PageHeader } from "@/components/layout/page-header";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Icon } from "@/components/ui/icon";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Pagination } from "@/components/ui/pagination";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Radio } from "@/components/ui/radio";
import { Field } from "@/components/ui/field";
import { Fieldset } from "@/components/ui/fieldset";
import { Card } from "@/components/ui/card";
import { ServiceCard } from "@/components/ui/service-card";
import { LikeButton } from "@/components/ui/like-button";
import { Views } from "@/components/ui/views";
import { FilterPillGroup } from "@/components/ui/filter-pill";
import { TableOfContents } from "@/components/uikit/toc";
import { AnimCard } from "@/components/uikit/anim-card";
import { TransitionDemo } from "@/components/uikit/transition-demo";
import { ScrollbarDemo } from "@/components/uikit/scrollbar-demo";

export const metadata: Metadata = {
  title: "UI Kit",
  description:
    "Design tokens, typography, buttons, badges, forms, icons, animations, and component patterns.",
};

const sections = [
  { id: "colors", label: "Colors" },
  { id: "typography", label: "Typography" },
  { id: "radius", label: "Radius" },
  { id: "buttons", label: "Buttons" },
  { id: "badges", label: "Badges" },
  { id: "forms", label: "Forms" },
  { id: "icons", label: "Icons" },
  { id: "animations", label: "Animations" },
  { id: "pagination", label: "Pagination" },
  { id: "breadcrumbs", label: "Breadcrumbs" },
  { id: "layout", label: "Layout" },
  { id: "transitions", label: "Motion" },
  { id: "components", label: "Components" },
  { id: "misc", label: "Misc" },
];

const coreColors = [
  ["Accent", "--jkd-accent"],
  ["Background", "--jkd-bg"],
  ["Background Secondary", "--jkd-bg-secondary"],
  ["Dark", "--jkd-dark"],
  ["Heading", "--jkd-heading"],
  ["Text", "--jkd-text"],
] as const;

const surfaceColors = [
  ["Border", "--jkd-border"],
  ["Border Active", "--jkd-border-active"],
  ["Outline BG", "--jkd-outline-bg"],
  ["Inverted", "--jkd-inverted"],
  ["On Accent", "--jkd-on-accent"],
] as const;

const iconCatalogue = [
  "arrow-right",
  "arrow-left",
  "arrow-up",
  "arrow-down",
  "plus",
  "minus",
  "check",
  "xmark",
  "search",
  "settings",
  "heart",
  "star",
  "bookmark",
  "share-android",
  "link",
  "copy",
  "edit-pencil",
  "trash",
  "eye",
  "eye-closed",
  "lock",
  "lock-slash",
  "mail",
  "phone",
  "chat-bubble",
  "send",
  "calendar",
  "clock",
  "map-pin",
  "globe",
  "home",
  "user",
  "group",
  "folder",
  "page",
  "code",
  "terminal",
  "database",
  "cloud-upload",
  "download",
  "refresh",
  "warning-triangle",
  "info-circle",
  "help-circle",
  "sparks",
  "flash",
  "badge-check",
  "trophy",
  "music-double-note",
  "camera",
  "video-camera",
  "media-image",
  "color-filter",
  "palette",
  "sun-light",
  "moon-sat",
  "github",
  "twitter",
  "dribbble",
  "linkedin",
  "instagram",
];

function Section({
  id,
  badgeIcon,
  badgeLabel,
  title,
  subtitle,
  children,
}: {
  id: string;
  badgeIcon: string;
  badgeLabel: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-32 space-y-8">
      <header className="space-y-4">
        <Badge icon={<Icon name={badgeIcon} size="xs" />}>{badgeLabel}</Badge>
        <h2 className="text-display-3 text-[var(--jkd-heading)]">{title}</h2>
        {subtitle && <p className="muted max-w-2xl">{subtitle}</p>}
      </header>
      {children}
    </section>
  );
}

function Subhead({ children }: { children: ReactNode }) {
  return (
    <h3 className="text-xl font-medium text-[var(--jkd-heading)]">{children}</h3>
  );
}

function ColorCard({ name, token }: { name: string; token: string }) {
  return (
    <div className="rounded-md border border-[var(--jkd-border)] bg-[var(--jkd-bg-secondary)] p-4">
      <div
        className="mb-3 h-16 w-full rounded-sm border border-[var(--jkd-border)]"
        style={{ backgroundColor: `var(${token})` }}
      />
      <div className="flex flex-col">
        <span className="h-col fw-medium text-sm">{name}</span>
        <code className="text-xs text-[var(--jkd-text)]">{token}</code>
      </div>
    </div>
  );
}

function TypeRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-3 border-b border-[var(--jkd-border)] pb-6 md:flex-row md:items-end md:gap-8">
      <code className="xs muted w-48 shrink-0 pb-1">{label}</code>
      <div className="flex-1">{children}</div>
    </div>
  );
}

export default function UiKitPage() {
  return (
    <>
      <PageHeader
        title="UI Kit"
        subtitle="Design tokens, typography, and component primitives — ported from Monogram."
        crumbs={[
          { label: "Home", href: "/" },
          { label: "UI Kit" },
        ]}
      />

      <Container className="py-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[180px_minmax(0,1fr)] lg:gap-16">
          <TableOfContents sections={sections} />

          <div className="space-y-24">
            {/* ── Colors ───────────────────────────────────────────── */}
            <Section
              id="colors"
              badgeIcon="color-filter"
              badgeLabel="Colors"
              title="Color Palette"
              subtitle="Theme color tokens — CSS custom properties that adapt to dark/light schemes."
            >
              <div className="space-y-5">
                <Subhead>Core Colors</Subhead>
                <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
                  {coreColors.map(([name, token]) => (
                    <ColorCard key={token} name={name} token={token} />
                  ))}
                </div>
              </div>

              <div className="space-y-5">
                <Subhead>Borders &amp; Surfaces</Subhead>
                <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
                  {surfaceColors.map(([name, token]) => (
                    <ColorCard key={token} name={name} token={token} />
                  ))}
                </div>
              </div>

              <div className="space-y-5">
                <Subhead>Opacity Scale</Subhead>
                <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                  {[
                    ["--jkd-op-xl", 0.15],
                    ["--jkd-op-lg", 0.42],
                    ["--jkd-op-md", 0.62],
                    ["--jkd-op-sm", 0.82],
                  ].map(([token, value]) => (
                    <div
                      key={token as string}
                      className="rounded-md border border-[var(--jkd-border)] bg-[var(--jkd-bg-secondary)] p-4"
                    >
                      <div
                        className="mb-3 h-16 w-full rounded-sm bg-[var(--jkd-heading)]"
                        style={{ opacity: value as number }}
                      />
                      <code className="text-xs text-[var(--jkd-text)]">
                        {token} ({value})
                      </code>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-5">
                <Subhead>Scheme Comparison</Subhead>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div
                    data-color-scheme="dark"
                    className="space-y-3 rounded-md border border-[var(--jkd-border)] bg-[var(--jkd-bg)] p-6 text-[var(--jkd-text)]"
                  >
                    <span className="txt-up text-[var(--jkd-text)] opacity-60">
                      Dark Scheme
                    </span>
                    <p className="h-col fw-medium">Heading text on dark</p>
                    <p className="small muted">
                      Body text on dark background with standard opacity.
                    </p>
                    <Badge icon={<Icon name="moon-sat" size="xs" />}>
                      Dark Mode
                    </Badge>
                  </div>

                  <div
                    data-color-scheme="light"
                    className="space-y-3 rounded-md border border-[var(--jkd-border)] bg-[var(--jkd-bg)] p-6 text-[var(--jkd-text)]"
                  >
                    <span className="txt-up text-[var(--jkd-text)] opacity-60">
                      Light Scheme
                    </span>
                    <p className="h-col fw-medium">Heading text on light</p>
                    <p className="small muted">
                      Body text on light background with standard opacity.
                    </p>
                    <Badge icon={<Icon name="sun-light" size="xs" />}>
                      Light Mode
                    </Badge>
                  </div>
                </div>
              </div>
            </Section>

            {/* ── Typography ───────────────────────────────────────── */}
            <Section
              id="typography"
              badgeIcon="text"
              badgeLabel="Typography"
              title="Type Scale"
              subtitle="GeneralSans font family with fluid responsive sizing via clamp()."
            >
              <div className="space-y-6">
                <Subhead>Headings</Subhead>
                <TypeRow label="H1 — 72px / 40px">
                  <h1>The quick brown fox</h1>
                </TypeRow>
                <TypeRow label="H2 — 60px / 32px">
                  <h2>The quick brown fox</h2>
                </TypeRow>
                <TypeRow label="H3 — 48px / 28px">
                  <h3>The quick brown fox</h3>
                </TypeRow>
                <TypeRow label="H4 — 36px / 26px">
                  <h4>The quick brown fox</h4>
                </TypeRow>
                <TypeRow label="H5 — 28px / 21px">
                  <h5>The quick brown fox</h5>
                </TypeRow>
                <TypeRow label="H6 — 22px / 19px">
                  <h6>The quick brown fox</h6>
                </TypeRow>
              </div>

              <div className="space-y-6">
                <Subhead>Body Text</Subhead>
                <TypeRow label="Body — 18px / 16px">
                  <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed
                    do eiusmod tempor incididunt ut labore et dolore magna
                    aliqua. Ut enim ad minim veniam, quis nostrud exercitation.
                  </p>
                </TypeRow>
                <TypeRow label=".small — 16px">
                  <p className="small">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed
                    do eiusmod tempor incididunt ut labore et dolore magna
                    aliqua.
                  </p>
                </TypeRow>
                <TypeRow label=".xs — 14px">
                  <p className="xs">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed
                    do eiusmod tempor incididunt ut labore et dolore magna
                    aliqua.
                  </p>
                </TypeRow>
                <TypeRow label=".txt-up — uppercase label">
                  <span className="txt-up">Uppercase label text</span>
                </TypeRow>
              </div>

              <div className="space-y-5">
                <Subhead>Font Weights</Subhead>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                  {[
                    ["Regular (400)", "fw-regular"],
                    ["Medium (500)", "fw-medium"],
                    ["Semi-Bold (600)", "fw-bold"],
                  ].map(([label, cls]) => (
                    <div
                      key={cls}
                      className="rounded-md border border-[var(--jkd-border)] bg-[var(--jkd-bg-secondary)] p-5"
                    >
                      <span className={`h-col ${cls} block text-lg`}>
                        {label}
                      </span>
                      <code className="xs muted">.{cls}</code>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <Subhead>Links &amp; Hover Effects</Subhead>
                <p>
                  Standard{" "}
                  <a href="#colors" className="hover-link">
                    hover link with animated underline
                  </a>{" "}
                  using the accent gradient.
                </p>
                <a
                  href="#colors"
                  className="group inline-flex items-center gap-2 text-[var(--jkd-heading)]"
                >
                  <span className="text-2xl transition-colors duration-jkd ease-jkd group-hover:text-[var(--jkd-accent)]">
                    Hover Link Wrapper
                  </span>
                  <Icon
                    name="arrow-up-right"
                    size="sm"
                    className="transition-transform duration-jkd ease-jkd group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
              </div>
            </Section>

            {/* ── Radius ───────────────────────────────────────────── */}
            <Section
              id="radius"
              badgeIcon="round-flask"
              badgeLabel="Radius"
              title="Border Radius"
              subtitle="Radius tokens applied to cards, inputs, buttons, and media."
            >
              <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                {[
                  ["--jkd-br-sm", "5px"],
                  ["--jkd-br-md", "8px"],
                  ["--jkd-br-lg", "15px"],
                  ["--jkd-br-xl", "50px"],
                ].map(([token, label]) => (
                  <div
                    key={token}
                    className="flex flex-col items-center gap-3 rounded-md border border-[var(--jkd-border)] bg-[var(--jkd-bg-secondary)] p-5"
                  >
                    <div
                      className="h-20 w-full border border-[var(--jkd-border-active)] bg-[var(--jkd-accent)]/20"
                      style={{ borderRadius: `var(${token})` }}
                    />
                    <code className="xs muted">
                      {token} ({label})
                    </code>
                  </div>
                ))}
              </div>
            </Section>

            {/* ── Buttons ──────────────────────────────────────────── */}
            <Section
              id="buttons"
              badgeIcon="cursor-pointer"
              badgeLabel="Buttons"
              title="Button System"
              subtitle="Four style variants across three sizes, with optional left/right icons."
            >
              <div className="space-y-4">
                <Subhead>Accent (Primary CTA)</Subhead>
                <div className="flex flex-wrap items-center gap-3">
                  <Button variant="accent" size="sm">
                    Small
                  </Button>
                  <Button variant="accent" size="md">
                    Medium
                  </Button>
                  <Button variant="accent" size="lg">
                    Large
                  </Button>
                  <Button
                    variant="accent"
                    iconRight={<Icon name="arrow-right" size="sm" />}
                  >
                    With Icon
                  </Button>
                  <Button
                    variant="accent"
                    iconLeft={<Icon name="sparks" size="sm" />}
                  >
                    Left Icon
                  </Button>
                </div>
              </div>

              <div className="space-y-4">
                <Subhead>Dark</Subhead>
                <div className="flex flex-wrap items-center gap-3">
                  <Button variant="dark" size="sm">
                    Small
                  </Button>
                  <Button variant="dark" size="md">
                    Medium
                  </Button>
                  <Button variant="dark" size="lg">
                    Large
                  </Button>
                  <Button
                    variant="dark"
                    iconRight={<Icon name="arrow-right" size="sm" />}
                  >
                    With Icon
                  </Button>
                </div>
              </div>

              <div className="space-y-4">
                <Subhead>Outline</Subhead>
                <div className="flex flex-wrap items-center gap-3">
                  <Button variant="outline" size="sm">
                    Small
                  </Button>
                  <Button variant="outline" size="md">
                    Medium
                  </Button>
                  <Button variant="outline" size="lg">
                    Large
                  </Button>
                  <Button
                    variant="outline"
                    iconRight={<Icon name="arrow-right" size="sm" />}
                  >
                    With Icon
                  </Button>
                </div>
              </div>

              <div className="space-y-4">
                <Subhead>Simple</Subhead>
                <div className="flex flex-wrap items-center gap-6">
                  <Button
                    variant="simple"
                    iconRight={<Icon name="arrow-right" size="sm" />}
                  >
                    Simple Link
                  </Button>
                  <Button
                    variant="simple"
                    iconLeft={<Icon name="plus" size="sm" />}
                  >
                    Add Item
                  </Button>
                </div>
              </div>

              <div className="space-y-4">
                <Subhead>Button States</Subhead>
                <div className="flex flex-wrap items-center gap-3">
                  <Button loading>Loading</Button>
                  <Button disabled>Disabled</Button>
                </div>
              </div>
            </Section>

            {/* ── Badges ───────────────────────────────────────────── */}
            <Section
              id="badges"
              badgeIcon="bookmark"
              badgeLabel="Badges"
              title="Badges & Labels"
            >
              <div className="space-y-4">
                <Subhead>Default Style</Subhead>
                <div className="flex flex-wrap gap-3">
                  <Badge>Default Badge</Badge>
                  <Badge icon={<Icon name="star" size="xs" />}>With Icon</Badge>
                  <Badge icon={<Icon name="flash" size="xs" />}>Featured</Badge>
                </div>
              </div>

              <div className="space-y-4">
                <Subhead>Outline Style</Subhead>
                <div className="flex flex-wrap gap-3">
                  <Badge variant="outline">Outline Badge</Badge>
                  <Badge
                    variant="outline"
                    icon={<Icon name="code" size="xs" />}
                  >
                    Developer
                  </Badge>
                  <Badge
                    variant="outline"
                    icon={<Icon name="badge-check" size="xs" />}
                  >
                    Verified
                  </Badge>
                </div>
              </div>

              <div className="space-y-4">
                <Subhead>Filter Buttons</Subhead>
                <FilterPillGroup
                  items={[
                    { id: "all", label: "All", count: 24 },
                    { id: "web", label: "Web Design", count: 8 },
                    { id: "brand", label: "Branding", count: 6 },
                    { id: "mobile", label: "Mobile App", count: 5 },
                    { id: "uiux", label: "UI/UX", count: 5 },
                  ]}
                />
              </div>
            </Section>

            {/* ── Forms ────────────────────────────────────────────── */}
            <Section
              id="forms"
              badgeIcon="input-field"
              badgeLabel="Forms"
              title="Form Elements"
              subtitle="Native form controls styled with the theme's design tokens."
            >
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <Field label="Text Input" htmlFor="uikit-text">
                  <Input id="uikit-text" placeholder="Enter your name" />
                </Field>
                <Field label="Email Input" htmlFor="uikit-email">
                  <Input
                    id="uikit-email"
                    type="email"
                    placeholder="email@example.com"
                  />
                </Field>
                <Field label="Password Input" htmlFor="uikit-password">
                  <Input
                    id="uikit-password"
                    type="password"
                    defaultValue="secretpassword"
                  />
                </Field>
                <Field label="Search Input" htmlFor="uikit-search">
                  <Input id="uikit-search" type="search" placeholder="Search…" />
                </Field>
                <Field label="Number Input" htmlFor="uikit-number">
                  <Input
                    id="uikit-number"
                    type="number"
                    min={0}
                    max={100}
                    placeholder="0"
                  />
                </Field>
                <Field label="Phone Input" htmlFor="uikit-tel">
                  <Input
                    id="uikit-tel"
                    type="tel"
                    placeholder="+1 (555) 000-0000"
                  />
                </Field>

                <Field
                  className="md:col-span-2"
                  label="Select Dropdown"
                  htmlFor="uikit-select"
                >
                  <Select id="uikit-select" defaultValue="">
                    <option value="" disabled>
                      Choose an option
                    </option>
                    <option value="1">Web Design</option>
                    <option value="2">Branding</option>
                    <option value="3">Mobile App</option>
                    <option value="4">UI/UX Design</option>
                  </Select>
                </Field>

                <Field
                  className="md:col-span-2"
                  label="Textarea"
                  htmlFor="uikit-textarea"
                  hint="Up to 500 characters."
                >
                  <Textarea
                    id="uikit-textarea"
                    rows={4}
                    placeholder="Tell us about your project…"
                  />
                </Field>

                <Field label="Checkboxes">
                  <div className="flex flex-col gap-2">
                    <Checkbox id="cb1" defaultChecked label="Web Design" />
                    <Checkbox id="cb2" label="Mobile Development" />
                    <Checkbox id="cb3" label="Branding" />
                  </div>
                </Field>

                <Field label="Radio Buttons">
                  <div className="flex flex-col gap-2">
                    <Radio
                      id="rb1"
                      name="uikit-radio"
                      defaultChecked
                      label="Budget: $5k – $10k"
                    />
                    <Radio id="rb2" name="uikit-radio" label="Budget: $10k – $25k" />
                    <Radio id="rb3" name="uikit-radio" label="Budget: $25k+" />
                  </div>
                </Field>

                <Field
                  className="md:col-span-2"
                  label="File Input"
                  htmlFor="uikit-file"
                >
                  <Input id="uikit-file" type="file" />
                </Field>

                <div className="md:col-span-2">
                  <Fieldset legend="Fieldset & Legend">
                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                      <Field label="First Name" htmlFor="uikit-fn">
                        <Input id="uikit-fn" placeholder="John" />
                      </Field>
                      <Field label="Last Name" htmlFor="uikit-ln">
                        <Input id="uikit-ln" placeholder="Doe" />
                      </Field>
                    </div>
                  </Fieldset>
                </div>

                <div>
                  <Button
                    type="submit"
                    iconRight={<Icon name="send" size="sm" />}
                  >
                    Submit Button
                  </Button>
                </div>

                <div className="flex items-end">
                  <Field label="Invalid state">
                    <Input invalid placeholder="Invalid input" />
                  </Field>
                </div>
              </div>
            </Section>

            {/* ── Icons ────────────────────────────────────────────── */}
            <Section
              id="icons"
              badgeIcon="grid-plus"
              badgeLabel="Icons"
              title="Icon System"
              subtitle={`Iconoir v7.11 — rendered as <Icon name="arrow-right" />`}
            >
              <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6">
                {iconCatalogue.map((name) => (
                  <div
                    key={name}
                    title={name}
                    className="flex flex-col items-center justify-center gap-2 rounded-md border border-[var(--jkd-border)] bg-[var(--jkd-bg-secondary)] p-4 text-center transition-colors duration-jkd ease-jkd hover:border-[var(--jkd-border-active)] hover:text-[var(--jkd-accent)]"
                  >
                    <Icon name={name} size="lg" className="text-[var(--jkd-heading)] transition-colors duration-jkd ease-jkd group-hover:text-[var(--jkd-accent)]" />
                    <span className="xs muted truncate text-[10px]">
                      {name}
                    </span>
                  </div>
                ))}
              </div>
            </Section>

            {/* ── Animations ───────────────────────────────────────── */}
            <Section
              id="animations"
              badgeIcon="sparks"
              badgeLabel="Animations"
              title="Animation Presets"
              subtitle="Framer Motion variants used for entrance animations. Click a card to replay."
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <AnimCard name="fade-up" label=".fade-up" />
                <AnimCard name="roll-up" label=".roll-up" />
                <AnimCard name="fade-in" label=".fade-in" />
                <AnimCard name="zoom-in" label=".zoom-in" />
                <AnimCard name="fade-in-left" label=".fade-in-left" />
                <AnimCard name="fade-in-right" label=".fade-in-right" />
              </div>
            </Section>

            {/* ── Pagination ───────────────────────────────────────── */}
            <Section
              id="pagination"
              badgeIcon="numbered-list-right"
              badgeLabel="Pagination"
              title="Pagination"
            >
              <Pagination
                currentPage={1}
                totalPages={12}
                hrefFor={() => "#pagination"}
              />
              <div>
                <Button iconRight={<Icon name="refresh" size="sm" />}>
                  Load More
                </Button>
              </div>
            </Section>

            {/* ── Breadcrumbs ──────────────────────────────────────── */}
            <Section
              id="breadcrumbs"
              badgeIcon="nav-arrow-right"
              badgeLabel="Breadcrumbs"
              title="Breadcrumbs"
            >
              <Breadcrumbs
                items={[
                  { label: "Home", href: "/" },
                  { label: "Portfolio", href: "/portfolio" },
                  { label: "Current Page" },
                ]}
              />
            </Section>

            {/* ── Layout ───────────────────────────────────────────── */}
            <Section
              id="layout"
              badgeIcon="view-columns-3"
              badgeLabel="Layout"
              title="Container Sizes"
              subtitle="Max-width breakpoints used for page layout."
            >
              <div className="space-y-3">
                {[
                  ["container (1200px)", 1200],
                  ["container-xl (1100px)", 1100],
                  ["container-lg (960px)", 960],
                  ["container-md (760px)", 760],
                  ["container-sm (540px)", 540],
                ].map(([label, maxWidth]) => (
                  <div
                    key={label as string}
                    className="flex h-10 items-center rounded-sm border border-[var(--jkd-border)] bg-[var(--jkd-bg-secondary)] px-4 text-xs text-[var(--jkd-heading)]"
                    style={{ maxWidth: `${maxWidth}px` }}
                  >
                    {label}
                  </div>
                ))}
              </div>
            </Section>

            {/* ── Transitions ──────────────────────────────────────── */}
            <Section
              id="transitions"
              badgeIcon="timer"
              badgeLabel="Motion"
              title="Transitions & Easing"
              subtitle="Click each track to preview the easing curve."
            >
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                <TransitionDemo
                  ease={[0.4, 0, 0.2, 1]}
                  label="Default · 0.255s · cubic-bezier(0.4, 0, 0.2, 1)"
                />
                <TransitionDemo
                  ease={[0.3, 0.7, 0.4, 1]}
                  label="Enter · 0.45s · cubic-bezier(0.3, 0.7, 0.4, 1)"
                />
                <TransitionDemo
                  ease={[0.22, 0.61, 0.36, 1]}
                  label="Slide · 0.35s · cubic-bezier(0.22, 0.61, 0.36, 1)"
                />
              </div>
            </Section>

            {/* ── Components ───────────────────────────────────────── */}
            <Section
              id="components"
              badgeIcon="app-window"
              badgeLabel="Components"
              title="UI Components"
              subtitle="Common widget patterns and card layouts used throughout the theme."
            >
              <div className="space-y-5">
                <Subhead>Service Grid</Subhead>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {[
                    ["design-pencil", "Web Design", "Research, wireframes, and high-fidelity design systems."],
                    ["code", "Development", "Production-grade builds with React, Next.js, and TypeScript."],
                    ["smartphone-device", "Mobile App", "Native-feeling experiences with motion and offline support."],
                    ["color-filter", "Branding", "Identity, visual language, and design tokens."],
                    ["sparks", "AI / ML", "LLM features, evals, and intelligent UX."],
                    ["settings", "DevOps", "CI/CD, observability, and platform reliability."],
                  ].map(([icon, title, desc]) => (
                    <ServiceCard
                      key={title}
                      icon={icon}
                      title={title}
                      description={desc}
                    />
                  ))}
                </div>
              </div>

              <div className="space-y-5">
                <Subhead>Generic Cards</Subhead>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                  {[
                    ["code", "Clean Code", "Well-structured, maintainable code following modern standards and best practices."],
                    ["design-pencil", "Pixel Perfect", "Every element crafted with precision, from spacing to typography to color."],
                    ["flash", "Performance", "Optimized loading, lazy assets, and efficient rendering for a blazing-fast experience."],
                  ].map(([icon, title, desc]) => (
                    <Card key={title} className="flex flex-col gap-4">
                      <Icon
                        name={icon}
                        size="xl"
                        className="text-[var(--jkd-accent)]"
                      />
                      <h5 className="text-2xl text-[var(--jkd-heading)]">{title}</h5>
                      <p className="small muted flex-1">{desc}</p>
                      <div>
                        <Button
                          variant="outline"
                          size="sm"
                          href="#components"
                          iconRight={<Icon name="arrow-right" size="sm" />}
                        >
                          Learn More
                        </Button>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>

              <div className="space-y-5">
                <Subhead>Interactive Elements</Subhead>
                <div className="flex flex-wrap items-center gap-3">
                  <LikeButton initialCount={42} />
                  <LikeButton initialCount={43} />
                  <Views count={1234} />
                </div>
              </div>
            </Section>

            {/* ── Misc ─────────────────────────────────────────────── */}
            <Section
              id="misc"
              badgeIcon="more-horiz"
              badgeLabel="Misc"
              title="Miscellaneous"
              subtitle="Small touches that tie the system together."
            >
              <div className="space-y-4">
                <Subhead>Text Selection</Subhead>
                <p>
                  Select this text to see the custom{" "}
                  <strong className="h-col">accent-colored selection</strong>{" "}
                  styling applied via <code className="xs">::selection</code>.
                </p>
              </div>

              <div className="space-y-4">
                <Subhead>Custom Scrollbar</Subhead>
                <ScrollbarDemo />
              </div>

              <div className="space-y-4">
                <Subhead>Plus Icon Divider</Subhead>
                <div className="flex items-center justify-center rounded-md border border-[var(--jkd-border)] bg-[var(--jkd-bg-secondary)] py-10">
                  <span className="plus-icon" />
                </div>
              </div>

              <div className="space-y-4">
                <Subhead>Code Block</Subhead>
                <pre className="overflow-x-auto rounded-md border border-[var(--jkd-border)] bg-[var(--jkd-bg-secondary)] p-5 text-sm text-[var(--jkd-heading)]">
                  <code>{`.jkd-btn-accent {
  background-color: var(--jkd-accent);
  border-color: var(--jkd-accent);
  color: var(--jkd-on-accent);
}`}</code>
                </pre>
              </div>
            </Section>
          </div>
        </div>
      </Container>
    </>
  );
}
