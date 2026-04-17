"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

/**
 * Simple essentials preloader.
 * We'll upgrade this in a later pass with the counter / scan lines from Monogram.
 */
export function Preloader() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (typeof document === "undefined") return;
    const finish = () => {
      // short delay to let first paint settle
      setTimeout(() => setDone(true), 350);
    };
    if (document.readyState === "complete") {
      finish();
    } else {
      window.addEventListener("load", finish, { once: true });
      return () => window.removeEventListener("load", finish);
    }
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.4, ease: [0.4, 0, 0.2, 1] } }}
          className="fixed inset-0 z-[9998] flex items-center justify-center bg-[var(--jkd-bg)] text-[var(--jkd-heading)]"
          aria-hidden
        >
          <div className="flex flex-col items-center gap-4">
            <span className="txt-up opacity-60">[ initializing ]</span>
            <span className="plus-icon" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
