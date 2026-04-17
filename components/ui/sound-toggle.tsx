"use client";

import { motion } from "framer-motion";
import { useSound } from "@/components/providers/sound-provider";
import { cn } from "@/lib/cn";

export function SoundToggle({ className }: { className?: string }) {
  const { enabled, toggle } = useSound();

  return (
    <button
      type="button"
      onClick={toggle}
      role="switch"
      aria-checked={enabled}
      aria-label={enabled ? "Turn sound off" : "Turn sound on"}
      data-sound="off"
      className={cn(
        "inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--jkd-border)] text-[var(--jkd-heading)] transition-colors duration-jkd ease-jkd hover:border-[var(--jkd-border-active)]",
        enabled && "border-[var(--jkd-accent)] text-[var(--jkd-accent)]",
        className
      )}
    >
      <span className="relative inline-flex h-4 w-4 items-end justify-between gap-[2px]">
        {[0.4, 0.75, 0.5, 0.9, 0.6].map((h, i) => (
          <motion.span
            key={i}
            className="w-[2px] rounded-full bg-current"
            animate={
              enabled
                ? {
                    scaleY: [h, 1, h * 0.6, h],
                    opacity: 1,
                  }
                : { scaleY: 0.25, opacity: 0.5 }
            }
            transition={
              enabled
                ? {
                    duration: 1.1,
                    repeat: Infinity,
                    delay: i * 0.12,
                    ease: "easeInOut",
                  }
                : { duration: 0.25 }
            }
            style={{ height: "100%", transformOrigin: "bottom" }}
          />
        ))}
      </span>
    </button>
  );
}
