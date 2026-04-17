"use client";

import { useEffect, useRef, useState } from "react";

const HOVER_SELECTOR =
  'a, button, [role="button"], input, textarea, select, summary, label, [data-cursor]';

/**
 * Custom cursor: a small dot plus a trailing ring.
 *
 * - Disabled on touch devices and when prefers-reduced-motion is set.
 * - Uses rAF + lerp on the ring for smooth trailing.
 * - Reads data-cursor="hide" | "grow" attributes on hover targets.
 */
export function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const target = useRef({ x: -100, y: -100 });
  const current = useRef({ x: -100, y: -100 });
  const state = useRef({ hover: false, pressed: false, hidden: true });
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const hoverable = window.matchMedia("(hover: hover)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (!hoverable || !fine || reducedMotion) return;
    setEnabled(true);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const html = document.documentElement;
    html.classList.add("jkd-has-cursor");

    let raf = 0;
    const LERP = 0.18;

    const render = () => {
      current.current.x += (target.current.x - current.current.x) * LERP;
      current.current.y += (target.current.y - current.current.y) * LERP;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${target.current.x}px, ${target.current.y}px, 0)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${current.current.x}px, ${current.current.y}px, 0)`;
      }
      raf = requestAnimationFrame(render);
    };
    raf = requestAnimationFrame(render);

    const onMove = (e: PointerEvent) => {
      target.current.x = e.clientX;
      target.current.y = e.clientY;
      if (state.current.hidden) {
        state.current.hidden = false;
        dotRef.current?.classList.add("is-visible");
        ringRef.current?.classList.add("is-visible");
      }
    };

    const onLeave = () => {
      state.current.hidden = true;
      dotRef.current?.classList.remove("is-visible");
      ringRef.current?.classList.remove("is-visible");
    };

    const applyHoverState = (el: HTMLElement | null) => {
      const kind = el?.getAttribute("data-cursor") ?? null;
      const dot = dotRef.current;
      const ring = ringRef.current;
      if (!dot || !ring) return;

      dot.classList.remove("is-hover", "is-hidden-by-target");
      ring.classList.remove("is-hover", "is-hidden-by-target");

      if (!el) {
        state.current.hover = false;
        return;
      }
      if (kind === "hide") {
        dot.classList.add("is-hidden-by-target");
        ring.classList.add("is-hidden-by-target");
        return;
      }
      state.current.hover = true;
      dot.classList.add("is-hover");
      ring.classList.add("is-hover");
    };

    let currentTarget: HTMLElement | null = null;
    const onOver = (e: PointerEvent) => {
      const target = (e.target as Element | null)?.closest(
        HOVER_SELECTOR
      ) as HTMLElement | null;
      if (target !== currentTarget) {
        currentTarget = target;
        applyHoverState(target);
      }
    };
    const onOut = (e: PointerEvent) => {
      const to = e.relatedTarget as Element | null;
      if (!to || !to.closest(HOVER_SELECTOR)) {
        currentTarget = null;
        applyHoverState(null);
      }
    };

    const onDown = () => {
      state.current.pressed = true;
      ringRef.current?.classList.add("is-pressed");
    };
    const onUp = () => {
      state.current.pressed = false;
      ringRef.current?.classList.remove("is-pressed");
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerleave", onLeave);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    document.addEventListener("pointerover", onOver);
    document.addEventListener("pointerout", onOut);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.removeEventListener("pointerover", onOver);
      document.removeEventListener("pointerout", onOut);
      html.classList.remove("jkd-has-cursor");
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden
        className="jkd-cursor-ring pointer-events-none fixed left-0 top-0 z-[10000] -translate-x-1/2 -translate-y-1/2 h-8 w-8 rounded-full border border-[var(--jkd-heading)] opacity-0 transition-[width,height,opacity,background-color] duration-[280ms] ease-[cubic-bezier(0.4,0,0.2,1)] will-change-transform"
      />
      <div
        ref={dotRef}
        aria-hidden
        className="jkd-cursor-dot pointer-events-none fixed left-0 top-0 z-[10001] -translate-x-1/2 -translate-y-1/2 h-1.5 w-1.5 rounded-full bg-[var(--jkd-heading)] opacity-0 transition-opacity duration-200 will-change-transform"
      />
    </>
  );
}
