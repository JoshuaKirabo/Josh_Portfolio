"use client";

import { useState } from "react";
import { motion, type Variants } from "framer-motion";
import { cn } from "@/lib/cn";

const variantsByName: Record<string, Variants> = {
  "fade-up": {
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
  },
  "fade-in": {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
  },
  "roll-up": {
    initial: { opacity: 0, y: 40, rotate: 3 },
    animate: { opacity: 1, y: 0, rotate: 0 },
  },
  "zoom-in": {
    initial: { opacity: 0, scale: 0.85 },
    animate: { opacity: 1, scale: 1 },
  },
  "fade-in-left": {
    initial: { opacity: 0, x: -32 },
    animate: { opacity: 1, x: 0 },
  },
  "fade-in-right": {
    initial: { opacity: 0, x: 32 },
    animate: { opacity: 1, x: 0 },
  },
};

export function AnimCard({
  name,
  label,
  duration = 0.6,
  className,
}: {
  name: keyof typeof variantsByName;
  label?: string;
  duration?: number;
  className?: string;
}) {
  const [tick, setTick] = useState(0);
  const variants = variantsByName[name];

  return (
    <button
      type="button"
      onClick={() => setTick((t) => t + 1)}
      className={cn(
        "group relative flex h-36 items-center justify-center overflow-hidden rounded-md border border-[var(--jkd-border)] bg-[var(--jkd-bg-secondary)] p-5 text-left transition-colors duration-jkd ease-jkd hover:border-[var(--jkd-border-active)]",
        className
      )}
    >
      <motion.span
        key={tick}
        variants={variants}
        initial="initial"
        animate="animate"
        transition={{ duration, ease: [0.4, 0, 0.2, 1] }}
        className="inline-flex h-14 w-14 items-center justify-center rounded-md bg-[var(--jkd-accent)] text-[var(--jkd-on-accent)]"
      >
        <span aria-hidden className="iconoir iconoir-sparks text-2xl" />
      </motion.span>
      <span className="absolute bottom-3 left-4 text-xs text-[var(--jkd-text)]">
        {label ?? name}
      </span>
      <span className="absolute bottom-3 right-4 text-xs text-[var(--jkd-text)] opacity-0 transition-opacity duration-jkd ease-jkd group-hover:opacity-100">
        click to replay
      </span>
    </button>
  );
}
