"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/cn";

export function TransitionDemo({
  ease,
  label,
  className,
}: {
  ease: [number, number, number, number];
  label: string;
  className?: string;
}) {
  const [tick, setTick] = useState(0);
  return (
    <button
      type="button"
      onClick={() => setTick((t) => t + 1)}
      className={cn(
        "group relative flex h-20 items-center overflow-hidden rounded-md border border-[var(--jkd-border)] bg-[var(--jkd-bg-secondary)] px-4 transition-colors duration-jkd ease-jkd hover:border-[var(--jkd-border-active)]",
        className
      )}
    >
      <motion.span
        key={tick}
        initial={{ x: 0 }}
        animate={{ x: "calc(100% - 3rem)" }}
        transition={{ duration: 0.9, ease }}
        className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-[var(--jkd-accent)] text-[var(--jkd-on-accent)]"
      >
        <span aria-hidden className="iconoir iconoir-arrow-right" />
      </motion.span>
      <span className="absolute bottom-1.5 left-4 text-[10px] text-[var(--jkd-text)]">
        {label}
      </span>
    </button>
  );
}
