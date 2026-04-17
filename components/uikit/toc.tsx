"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";

type Section = { id: string; label: string };

export function TableOfContents({ sections }: { sections: Section[] }) {
  const [active, setActive] = useState<string>(sections[0]?.id ?? "");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
    );

    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [sections]);

  return (
    <nav
      aria-label="UI Kit sections"
      className="sticky top-28 hidden self-start lg:block"
    >
      <p className="txt-up mb-3 text-[var(--jkd-text)]">On this page</p>
      <ul className="flex flex-col gap-1 border-l border-[var(--jkd-border)] pl-4 text-sm">
        {sections.map(({ id, label }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              className={cn(
                "block py-1 transition-colors duration-jkd ease-jkd",
                active === id
                  ? "text-[var(--jkd-heading)]"
                  : "text-[var(--jkd-text)] hover:text-[var(--jkd-heading)]"
              )}
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
