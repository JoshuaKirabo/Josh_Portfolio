import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Icon } from "@/components/ui/icon";
import { PostCard } from "@/components/blog/post-card";
import { PortfolioCard } from "@/components/portfolio/portfolio-card";
import { siteConfig } from "@/lib/site";
import {
  getAllPosts,
  type BlogFrontmatter,
  type PortfolioFrontmatter,
} from "@/lib/mdx";

export default async function HomePage() {
  const [recentPosts, recentWork] = await Promise.all([
    getAllPosts<BlogFrontmatter>("blog"),
    getAllPosts<PortfolioFrontmatter>("portfolio"),
  ]);
  const topPosts = recentPosts.slice(0, 3);
  const topWork = recentWork.slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden pt-20 pb-24 md:pt-28 md:pb-36">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 [background-image:radial-gradient(circle_at_30%_20%,rgba(var(--jkd-accent-rgb),0.18),transparent_55%),radial-gradient(circle_at_80%_80%,rgba(var(--jkd-accent-rgb),0.12),transparent_50%)]"
        />
        <Container className="relative">
          <Badge
            icon={<Icon name="sparks" size="xs" />}
            className="animate-fade-in"
          >
            Available for work
          </Badge>

          <h1 className="mt-6 max-w-[16ch] text-display-1 text-[var(--jkd-heading)] animate-fade-up">
            Design & engineering,{" "}
            <span className="text-[var(--jkd-accent)]">in one hand</span>.
          </h1>

          <p
            className="mt-6 max-w-[60ch] text-[var(--jkd-text)] animate-fade-up"
            style={{ animationDelay: "80ms" }}
          >
            I&apos;m {siteConfig.author.name} — I build beautiful, fast, and
            thoughtful web experiences. Writing in one repo, shipping in the
            next.
          </p>

          <div
            className="mt-10 flex flex-wrap items-center gap-3 animate-fade-up"
            style={{ animationDelay: "160ms" }}
          >
            <Button
              href="/portfolio"
              variant="accent"
              size="lg"
              iconRight={<Icon name="arrow-right" size="sm" />}
            >
              See my work
            </Button>
            <Button
              href="/blog"
              variant="outline"
              size="lg"
              iconRight={<Icon name="arrow-up-right" size="sm" />}
            >
              Read the blog
            </Button>
          </div>
        </Container>
      </section>

      {/* Services grid */}
      <section className="border-t border-[var(--jkd-border)] py-20">
        <Container>
          <div className="mb-10 flex flex-col gap-3">
            <Badge icon={<Icon name="grid-plus" size="xs" />}>Services</Badge>
            <h2 className="max-w-[20ch] text-display-3 text-[var(--jkd-heading)]">
              What I do, end-to-end.
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: "design-pencil", title: "Product Design" },
              { icon: "code", title: "Full-stack Development" },
              { icon: "smartphone-device", title: "Mobile Apps" },
              { icon: "color-filter", title: "Branding" },
              { icon: "sparks", title: "AI / ML Features" },
              { icon: "settings", title: "DevOps & Infra" },
            ].map((svc) => (
              <div
                key={svc.title}
                className="group flex flex-col gap-3 rounded-lg border border-[var(--jkd-border)] bg-[var(--jkd-bg-secondary)] p-6 transition-all duration-jkd ease-jkd hover:-translate-y-1 hover:border-[var(--jkd-border-active)]"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--jkd-border)] text-[var(--jkd-heading)] transition-colors group-hover:bg-[var(--jkd-accent)] group-hover:text-[var(--jkd-on-accent)] group-hover:border-[var(--jkd-accent)]">
                  <Icon name={svc.icon} size="sm" />
                </span>
                <h3 className="text-display-6 text-[var(--jkd-heading)]">
                  {svc.title}
                </h3>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Recent work */}
      {topWork.length > 0 && (
        <section className="border-t border-[var(--jkd-border)] py-20">
          <Container>
            <div className="mb-10 flex items-end justify-between gap-4">
              <div>
                <Badge icon={<Icon name="folder" size="xs" />}>Selected work</Badge>
                <h2 className="mt-4 max-w-[20ch] text-display-3 text-[var(--jkd-heading)]">
                  Recent projects
                </h2>
              </div>
              <Button
                href="/portfolio"
                variant="simple"
                iconRight={<Icon name="arrow-right" size="sm" />}
              >
                All work
              </Button>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {topWork.map((post) => (
                <PortfolioCard key={post.slug} post={post} />
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* Recent writing */}
      {topPosts.length > 0 && (
        <section className="border-t border-[var(--jkd-border)] py-20">
          <Container>
            <div className="mb-10 flex items-end justify-between gap-4">
              <div>
                <Badge icon={<Icon name="page" size="xs" />}>Writing</Badge>
                <h2 className="mt-4 max-w-[20ch] text-display-3 text-[var(--jkd-heading)]">
                  Recent notes
                </h2>
              </div>
              <Button
                href="/blog"
                variant="simple"
                iconRight={<Icon name="arrow-right" size="sm" />}
              >
                All posts
              </Button>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {topPosts.map((post) => (
                <PostCard key={post.slug} post={post} />
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* Quick links */}
      <section className="border-t border-[var(--jkd-border)] py-20">
        <Container>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                href: "/portfolio",
                label: "Portfolio",
                desc: "Selected client & personal work.",
              },
              {
                href: "/blog",
                label: "Writing",
                desc: "Notes on design, code, and craft.",
              },
              {
                href: "/faq",
                label: "FAQ",
                desc: "How I work, in short.",
              },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group flex items-center justify-between gap-4 rounded-lg border border-[var(--jkd-border)] p-6 transition-colors hover:border-[var(--jkd-border-active)]"
              >
                <div>
                  <h3 className="text-display-5 text-[var(--jkd-heading)]">
                    {item.label}
                  </h3>
                  <p className="mt-1 text-sm text-[var(--jkd-text)]">
                    {item.desc}
                  </p>
                </div>
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--jkd-border)] transition-transform duration-jkd ease-jkd group-hover:translate-x-1 group-hover:translate-y-[-4px]">
                  <Icon name="arrow-up-right" size="sm" />
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
