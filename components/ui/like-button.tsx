"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/cn";

export function LikeButton({
  initialCount = 0,
  className,
}: {
  initialCount?: number;
  className?: string;
}) {
  const [liked, setLiked] = useState(false);
  const [count, setCount] = useState(initialCount);

  return (
    <button
      type="button"
      aria-pressed={liked}
      onClick={() => {
        setLiked((l) => !l);
        setCount((c) => (liked ? c - 1 : c + 1));
      }}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-[var(--jkd-border)] bg-[var(--jkd-bg-secondary)] px-3 py-1.5 text-xs text-[var(--jkd-heading)] transition-colors duration-jkd ease-jkd hover:border-[var(--jkd-border-active)]",
        liked && "border-[var(--jkd-accent)]",
        className
      )}
    >
      <motion.span
        aria-hidden
        animate={liked ? { scale: [1, 1.3, 1] } : { scale: 1 }}
        transition={{ duration: 0.35 }}
        className={cn(
          "iconoir iconoir-heart",
          liked && "text-[var(--jkd-accent)]"
        )}
      />
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={count}
          initial={{ y: -8, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 8, opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="tabular-nums"
        >
          {count}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
