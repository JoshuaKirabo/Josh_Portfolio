"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { siteConfig } from "@/lib/site";

const SESSION_KEY = "jkd_preloaded";
const MIN_DURATION = 1100;
const EXIT_DURATION = 650;

export function Preloader() {
  const [mounted, setMounted] = useState(false);
  const [shown, setShown] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    setMounted(true);
    if (typeof window === "undefined") return;
    if (sessionStorage.getItem(SESSION_KEY) === "1") {
      setShown(false);
      return;
    }

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) {
      sessionStorage.setItem(SESSION_KEY, "1");
      return;
    }

    setShown(true);
    document.documentElement.classList.add("jkd-loading");

    const started = performance.now();
    let raf = 0;

    const loaded = new Promise<void>((resolve) => {
      if (document.readyState === "complete") {
        resolve();
      } else {
        window.addEventListener("load", () => resolve(), { once: true });
      }
    });

    const tick = () => {
      const elapsed = performance.now() - started;
      const ratio = Math.min(elapsed / MIN_DURATION, 0.98);
      setProgress(Math.floor(ratio * 100));
      if (ratio < 0.98) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    Promise.all([
      loaded,
      new Promise((r) => setTimeout(r, MIN_DURATION)),
    ]).then(() => {
      cancelAnimationFrame(raf);
      setProgress(100);
      setTimeout(() => {
        setShown(false);
        sessionStorage.setItem(SESSION_KEY, "1");
        document.documentElement.classList.remove("jkd-loading");
      }, 220);
    });

    return () => {
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove("jkd-loading");
    };
  }, []);

  if (!mounted) return null;

  return (
    <AnimatePresence>
      {shown && (
        <motion.div
          key="preloader"
          initial={{ clipPath: "inset(0 0 0 0)" }}
          exit={{
            clipPath: "inset(100% 0 0 0)",
            transition: {
              duration: EXIT_DURATION / 1000,
              ease: [0.83, 0, 0.17, 1],
            },
          }}
          className="fixed inset-0 z-[9998] flex flex-col bg-[var(--jkd-bg)] text-[var(--jkd-heading)]"
          aria-hidden
        >
          {/* top row: label */}
          <div className="flex items-start justify-between px-6 py-6 md:px-10">
            <motion.span
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.05 }}
              className="txt-up text-[var(--jkd-text)]"
            >
              [ loading ]
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="txt-up text-[var(--jkd-text)]"
            >
              v1.0
            </motion.span>
          </div>

          {/* centre: brand mark */}
          <div className="flex flex-1 items-center justify-center">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
              className="flex items-center gap-5"
            >
              <motion.span
                initial={{ scale: 0.3, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{
                  duration: 0.7,
                  ease: [0.16, 1, 0.3, 1],
                  delay: 0.05,
                }}
                className="inline-block h-4 w-4 rounded-full bg-[var(--jkd-accent)]"
              />
              <span className="overflow-hidden">
                <motion.span
                  initial={{ y: "100%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  className="block text-[clamp(40px,8vw,88px)] font-semibold leading-none tracking-tight"
                >
                  {siteConfig.name}
                </motion.span>
              </span>
            </motion.div>
          </div>

          {/* progress row */}
          <div className="flex flex-col gap-3 px-6 pb-8 md:px-10">
            <div className="relative h-[2px] w-full overflow-hidden bg-[var(--jkd-border)]">
              <motion.div
                className="absolute inset-y-0 left-0 bg-[var(--jkd-accent)]"
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
              />
            </div>
            <div className="flex items-center justify-between">
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.15, duration: 0.3 }}
                className="txt-up text-[var(--jkd-text)]"
              >
                initializing
              </motion.span>
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.15, duration: 0.3 }}
                className="txt-up tabular-nums text-[var(--jkd-heading)]"
              >
                {String(progress).padStart(3, "0")}%
              </motion.span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
