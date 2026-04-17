"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";
import type { ReactNode } from "react";

/**
 * Port of Monogram's dark/light scheme system.
 * Uses the `data-color-scheme` attribute on <html> (matches the theme's CSS).
 */
export function ThemeProvider({
  children,
  defaultTheme = "dark",
}: {
  children: ReactNode;
  defaultTheme?: "dark" | "light";
}) {
  return (
    <NextThemesProvider
      attribute="data-color-scheme"
      defaultTheme={defaultTheme}
      enableSystem={false}
      disableTransitionOnChange={false}
      themes={["dark", "light"]}
    >
      {children}
    </NextThemesProvider>
  );
}
