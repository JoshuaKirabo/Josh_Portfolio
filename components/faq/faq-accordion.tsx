"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/cn";

export type FaqItem = {
  slug: string;
  question: string;
  answer: string; // plain text / simple markdown paragraphs
  category?: string;
};

export function FaqAccordion({
  items,
  allowMultiple = false,
}: {
  items: FaqItem[];
  allowMultiple?: boolean;
}) {
  const [open, setOpen] = useState<Set<string>>(() => new Set());

  function toggle(slug: string) {
    setOpen((prev) => {
      const next = new Set(allowMultiple ? prev : []);
      if (prev.has(slug)) {
        next.delete(slug);
      } else {
        next.add(slug);
      }
      return next;
    });
  }

  return (
    <ul className="divide-y divide-[var(--jkd-border)] rounded-lg border border-[var(--jkd-border)] bg-[var(--jkd-bg-secondary)]">
      {items.map((item) => {
        const isOpen = open.has(item.slug);
        return (
          <li key={item.slug}>
            <button
              type="button"
              onClick={() => toggle(item.slug)}
              aria-expanded={isOpen}
              aria-controls={`faq-${item.slug}`}
              className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:text-[var(--jkd-heading)]"
            >
              <span className="flex items-center gap-3">
                {item.category && (
                  <span className="hidden rounded-full border border-[var(--jkd-border)] px-2 py-0.5 text-[10px] uppercase tracking-wider text-[var(--jkd-text)] md:inline">
                    {item.category}
                  </span>
                )}
                <span className="text-display-6 text-[var(--jkd-heading)]">
                  {item.question}
                </span>
              </span>
              <span
                className={cn(
                  "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--jkd-border)] transition-[transform,background-color,color] duration-jkd ease-jkd",
                  isOpen &&
                    "rotate-45 border-[var(--jkd-accent)] bg-[var(--jkd-accent)] text-[var(--jkd-on-accent)]"
                )}
                aria-hidden
              >
                <Icon name="plus" size="sm" />
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  key="content"
                  id={`faq-${item.slug}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{
                    height: "auto",
                    opacity: 1,
                    transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] },
                  }}
                  exit={{
                    height: 0,
                    opacity: 0,
                    transition: { duration: 0.2, ease: [0.4, 0, 0.2, 1] },
                  }}
                  className="overflow-hidden"
                >
                  <div className="px-6 pb-6 pt-0 text-[var(--jkd-text)]">
                    {item.answer.split(/\n\n+/).map((para, i) => (
                      <p key={i} className={cn(i > 0 && "mt-4")}>
                        {para}
                      </p>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
  );
}
