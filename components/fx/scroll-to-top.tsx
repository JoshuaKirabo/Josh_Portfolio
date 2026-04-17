"use client";

import { useEffect, useState } from "react";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/cn";

export function ScrollToTop({ threshold = 300 }: { threshold?: number }) {
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const scrolled = window.scrollY;
      const total =
        document.documentElement.scrollHeight - window.innerHeight;
      setVisible(scrolled > threshold);
      setProgress(total > 0 ? Math.min(1, scrolled / total) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [threshold]);

  const circumference = 2 * Math.PI * 18;
  const dashOffset = circumference * (1 - progress);

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Scroll to top"
      className={cn(
        "fixed bottom-5 right-5 z-[60] inline-flex h-[50px] w-[50px] items-center justify-center rounded-full border border-[var(--jkd-border)] bg-[var(--jkd-bg-secondary)] text-[var(--jkd-heading)] transition-all duration-jkd ease-jkd hover:border-[var(--jkd-border-active)]",
        visible
          ? "opacity-100 translate-y-0 pointer-events-auto"
          : "opacity-0 translate-y-3 pointer-events-none"
      )}
    >
      <svg
        viewBox="0 0 40 40"
        className="absolute inset-0 h-full w-full -rotate-90"
        aria-hidden
      >
        <circle
          cx="20"
          cy="20"
          r="18"
          fill="none"
          stroke="var(--jkd-border)"
          strokeWidth="1.5"
        />
        <circle
          cx="20"
          cy="20"
          r="18"
          fill="none"
          stroke="var(--jkd-accent)"
          strokeWidth="1.5"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          strokeLinecap="round"
          style={{ transition: "stroke-dashoffset 120ms linear" }}
        />
      </svg>
      <Icon name="arrow-up" size="sm" />
    </button>
  );
}
