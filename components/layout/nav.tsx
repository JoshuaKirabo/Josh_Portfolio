"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/cn";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { SchemeToggle } from "@/components/ui/scheme-toggle";
import { SoundToggle } from "@/components/ui/sound-toggle";
import { CommandPalette } from "@/components/layout/command-palette";

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close overlay on route change
  useEffect(() => setOpen(false), [pathname]);

  // Lock body scroll when overlay open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <nav
        aria-label="Main Navigation"
        className={cn(
          "sticky top-0 z-50 w-full transition-[background-color,border-color,backdrop-filter] duration-jkd ease-jkd",
          scrolled
            ? "border-b border-[var(--jkd-border)] bg-[color-mix(in_srgb,var(--jkd-bg)_82%,transparent)] backdrop-blur-md"
            : "border-b border-transparent"
        )}
      >
        <div className="mx-auto flex h-[72px] max-w-[1200px] items-center justify-between gap-6 px-5 md:px-6 lg:px-8">
          {/* Left: logo + desktop links */}
          <div className="flex items-center gap-10">
            <Link
              href="/"
              className="flex items-center gap-2 text-[var(--jkd-heading)] font-semibold tracking-tight"
              aria-label="Homepage"
            >
              <span
                className="inline-block h-2.5 w-2.5 rounded-full bg-[var(--jkd-accent)]"
                aria-hidden
              />
              <span>{siteConfig.name}</span>
            </Link>

            <ul className="hidden md:flex items-center gap-7 text-sm">
              {siteConfig.nav.map((item) => {
                const active = isActive(pathname, item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={cn(
                        "relative transition-colors duration-jkd ease-jkd",
                        active
                          ? "text-[var(--jkd-heading)]"
                          : "text-[var(--jkd-text)] hover:text-[var(--jkd-heading)]"
                      )}
                    >
                      {item.label}
                      <span
                        className={cn(
                          "pointer-events-none absolute -bottom-1.5 left-0 right-0 h-[2px] origin-left scale-x-0 bg-[var(--jkd-accent)] transition-transform duration-jkd ease-jkd",
                          active && "scale-x-100"
                        )}
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Right: CTA + toggle + hamburger */}
          <div className="flex items-center gap-3">
            <CommandPalette />
            {siteConfig.features.soundToggle && (
              <SoundToggle className="hidden sm:inline-flex" />
            )}
            <SchemeToggle className="hidden sm:inline-flex" />

            <Button
              href={siteConfig.cta.href}
              variant="outline"
              size="sm"
              iconRight={<Icon name="arrow-up-right" size="xs" />}
              className="hidden md:inline-flex"
            >
              {siteConfig.cta.label}
            </Button>

            <button
              type="button"
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="mobile-nav"
              onClick={() => setOpen(true)}
              className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--jkd-border)] text-[var(--jkd-heading)] transition-colors hover:border-[var(--jkd-border-active)]"
            >
              <Icon name="menu" size="sm" />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav"
            role="dialog"
            aria-label="Mobile navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
            className="fixed inset-0 z-[55] bg-[var(--jkd-bg)]"
          >
            <div className="flex h-full flex-col">
              <div className="flex items-center justify-between border-b border-[var(--jkd-border)] px-5 py-4">
                <Link
                  href="/"
                  className="flex items-center gap-2 text-[var(--jkd-heading)] font-semibold"
                >
                  <span
                    className="inline-block h-2.5 w-2.5 rounded-full bg-[var(--jkd-accent)]"
                    aria-hidden
                  />
                  {siteConfig.name}
                </Link>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[var(--jkd-heading)]"
                >
                  Close
                  <Icon name="xmark" size="sm" />
                </button>
              </div>

              <motion.ul
                className="flex flex-1 flex-col gap-6 overflow-y-auto px-6 py-10"
                initial="hidden"
                animate="visible"
                variants={{
                  visible: { transition: { staggerChildren: 0.06, delayChildren: 0.05 } },
                }}
              >
                {siteConfig.nav.map((item) => (
                  <motion.li
                    key={item.href}
                    variants={{
                      hidden: { opacity: 0, y: 20 },
                      visible: {
                        opacity: 1,
                        y: 0,
                        transition: { duration: 0.45, ease: [0.3, 0.7, 0.4, 1] },
                      },
                    }}
                  >
                    <Link
                      href={item.href}
                      className="block text-4xl font-semibold text-[var(--jkd-heading)]"
                    >
                      {item.label}
                    </Link>
                  </motion.li>
                ))}
              </motion.ul>

              <div className="flex items-center justify-between border-t border-[var(--jkd-border)] px-5 py-4">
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
                <div className="flex items-center gap-2">
                  {siteConfig.features.soundToggle && <SoundToggle />}
                  <SchemeToggle />
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
