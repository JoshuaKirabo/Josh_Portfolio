"use client";

import { useEffect, useState } from "react";
import { siteConfig } from "@/lib/site";
import { Icon } from "@/components/ui/icon";
import { Container } from "@/components/ui/container";

function useLocalTime() {
  const [time, setTime] = useState("--:--");
  useEffect(() => {
    const tick = () => {
      const d = new Date();
      setTime(
        d.toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        })
      );
    };
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, []);
  return time;
}

/**
 * Port of Monogram footer (style-2 "creative minimal" variant).
 */
export function Footer() {
  const time = useLocalTime();
  const copyright = siteConfig.footer.copyright.replace(
    "{year}",
    String(new Date().getFullYear())
  );

  return (
    <footer className="mt-24 border-t border-[var(--jkd-border)] bg-[var(--jkd-bg)]">
      {/* Hero tagline */}
      <div className="relative overflow-hidden py-20 md:py-32">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 [background-image:radial-gradient(circle_at_50%_60%,rgba(var(--jkd-accent-rgb),0.22),transparent_60%)]"
        />
        <Container>
          <h2 className="relative z-10 text-display-1 font-semibold text-[var(--jkd-heading)]">
            {siteConfig.footer.tagline}
          </h2>
        </Container>
      </div>

      {/* Shimmer divider */}
      <div className="relative h-px w-full overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[var(--jkd-accent)] to-transparent opacity-40 animate-shimmer" />
      </div>

      <Container className="py-14">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-lg border border-[var(--jkd-border)] bg-[var(--jkd-bg-secondary)] p-5">
            <div className="flex items-center gap-2 text-[var(--jkd-heading)]">
              <Icon name="mail" size="sm" />
              <span className="txt-up">Email</span>
            </div>
            <a
              href={`mailto:${siteConfig.author.email}`}
              className="mt-2 block text-[var(--jkd-heading)] hover:text-[var(--jkd-accent)] transition-colors"
            >
              {siteConfig.author.email}
            </a>
          </div>

          <div className="rounded-lg border border-[var(--jkd-border)] bg-[var(--jkd-bg-secondary)] p-5">
            <div className="flex items-center gap-2 text-[var(--jkd-heading)]">
              <Icon name="map-pin" size="sm" />
              <span className="txt-up">Location</span>
            </div>
            <p className="mt-2 text-[var(--jkd-heading)]">{siteConfig.author.location}</p>
          </div>

          <div className="rounded-lg border border-[var(--jkd-border)] bg-[var(--jkd-bg-secondary)] p-5">
            <div className="flex items-center gap-2 text-[var(--jkd-heading)]">
              <span
                className="inline-block h-2 w-2 rounded-full bg-[var(--jkd-accent)] shadow-[0_0_8px_var(--jkd-accent)]"
                aria-hidden
              />
              <span className="txt-up">Status</span>
            </div>
            <p className="mt-2 text-[var(--jkd-heading)]">{siteConfig.footer.availability}</p>
          </div>

          <div className="rounded-lg border border-[var(--jkd-border)] bg-[var(--jkd-bg-secondary)] p-5">
            <div className="flex items-center gap-2 text-[var(--jkd-heading)]">
              <Icon name="clock" size="sm" />
              <span className="txt-up">Local time</span>
            </div>
            <p className="mt-2 font-mono text-[var(--jkd-heading)]">{time}</p>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-[var(--jkd-border)] pt-6 md:flex-row">
          <p className="text-xs text-[var(--jkd-text)]">{copyright}</p>
          <nav className="flex items-center gap-4">
            {siteConfig.social.map((s) => (
              <a
                key={s.label}
                href={s.url}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={s.label}
                className="text-[var(--jkd-text)] transition-colors hover:text-[var(--jkd-heading)]"
              >
                <Icon name={s.icon} size="sm" />
              </a>
            ))}
          </nav>
        </div>
      </Container>
    </footer>
  );
}
