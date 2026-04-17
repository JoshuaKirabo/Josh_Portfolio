"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PortfolioCard } from "./portfolio-card";
import type { PortfolioFrontmatter, Post } from "@/lib/mdx";
import { cn } from "@/lib/cn";

type Props = {
  posts: Post<PortfolioFrontmatter>[];
};

export function PortfolioGrid({ posts }: Props) {
  const categories = useMemo(() => {
    const map = new Map<string, number>();
    for (const p of posts) {
      const c = p.frontmatter.category?.trim();
      if (!c) continue;
      map.set(c, (map.get(c) ?? 0) + 1);
    }
    return [...map.entries()]
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [posts]);

  const [active, setActive] = useState<string>("All");

  const filtered = useMemo(
    () =>
      active === "All"
        ? posts
        : posts.filter((p) => p.frontmatter.category === active),
    [active, posts]
  );

  const tabs = [{ name: "All", count: posts.length }, ...categories];

  return (
    <div>
      {categories.length > 0 && (
        <nav
          aria-label="Filter by category"
          className="mb-10 flex flex-wrap items-center gap-2 border-b border-[var(--jkd-border)] pb-4"
        >
          {tabs.map((t) => {
            const isActive = t.name === active;
            return (
              <button
                key={t.name}
                type="button"
                onClick={() => setActive(t.name)}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs transition-colors duration-jkd ease-jkd",
                  isActive
                    ? "border-[var(--jkd-accent)] bg-[var(--jkd-accent)] text-[var(--jkd-on-accent)]"
                    : "border-[var(--jkd-border)] text-[var(--jkd-text)] hover:border-[var(--jkd-border-active)] hover:text-[var(--jkd-heading)]"
                )}
                aria-pressed={isActive}
              >
                {t.name}
                <span className="opacity-70">({t.count})</span>
              </button>
            );
          })}
        </nav>
      )}

      <motion.div
        layout
        className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((post) => (
            <motion.div
              key={post.slug}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
            >
              <PortfolioCard post={post} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {filtered.length === 0 && (
        <p className="mt-10 text-center text-[var(--jkd-text)]">
          No projects in this category yet.
        </p>
      )}
    </div>
  );
}
