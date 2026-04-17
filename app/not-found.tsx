import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center">
      <Container className="text-center">
        <p className="txt-up muted">Error 404</p>
        <h1 className="mt-4 text-display-1 text-[var(--jkd-heading)]">
          Page not found.
        </h1>
        <p className="mx-auto mt-4 max-w-[50ch] text-[var(--jkd-text)]">
          The page you&apos;re looking for has moved or never existed.
        </p>
        <div className="mt-8 flex items-center justify-center gap-3">
          <Button
            href="/"
            variant="accent"
            iconRight={<Icon name="arrow-right" size="sm" />}
          >
            Back home
          </Button>
          <Button href="/blog" variant="outline">
            Read the blog
          </Button>
        </div>
      </Container>
    </section>
  );
}
