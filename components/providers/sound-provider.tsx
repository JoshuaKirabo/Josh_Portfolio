"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { playClick, resumeAudio } from "@/lib/sound";

type SoundContextValue = {
  enabled: boolean;
  toggle: () => void;
  setEnabled: (v: boolean) => void;
  play: (kind?: "click" | "hover") => void;
};

const STORAGE_KEY = "jkd_sound_enabled";

const SoundContext = createContext<SoundContextValue | null>(null);

export function SoundProvider({ children }: { children: ReactNode }) {
  const [enabled, setEnabledState] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "1") setEnabledState(true);
    } catch {
      // ignore
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, enabled ? "1" : "0");
    } catch {
      // ignore
    }
  }, [enabled, hydrated]);

  // Unlock the AudioContext on first interaction.
  useEffect(() => {
    if (!enabled) return;
    const unlock = () => resumeAudio();
    window.addEventListener("pointerdown", unlock, { once: true });
    window.addEventListener("keydown", unlock, { once: true });
    return () => {
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
    };
  }, [enabled]);

  // Global click sound on nav interactions: links & buttons.
  useEffect(() => {
    if (!enabled) return;
    const onClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      if (!target) return;
      const interactive = target.closest<HTMLElement>(
        'a[href], button, [role="button"], [data-sound]'
      );
      if (!interactive) return;
      if (interactive.getAttribute("data-sound") === "off") return;
      playClick();
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [enabled]);

  const toggle = useCallback(() => setEnabledState((v) => !v), []);
  const setEnabled = useCallback((v: boolean) => setEnabledState(v), []);
  const play = useCallback(
    (kind: "click" | "hover" = "click") => {
      if (!enabled) return;
      if (kind === "click") playClick();
      else playClick({ gain: 0.05, frequency: 1200, duration: 0.04 });
    },
    [enabled]
  );

  return (
    <SoundContext.Provider value={{ enabled, toggle, setEnabled, play }}>
      {children}
    </SoundContext.Provider>
  );
}

export function useSound() {
  const ctx = useContext(SoundContext);
  if (!ctx) {
    return {
      enabled: false,
      toggle: () => {},
      setEnabled: () => {},
      play: () => {},
    } satisfies SoundContextValue;
  }
  return ctx;
}
