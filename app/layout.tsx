import type { Metadata, Viewport } from "next";
import "./globals.css";

import { ThemeProvider } from "@/components/providers/theme-provider";
import { SoundProvider } from "@/components/providers/sound-provider";
import { Nav } from "@/components/layout/nav";
import { Footer } from "@/components/layout/footer";
import { Grain } from "@/components/fx/grain";
import { ScrollToTop } from "@/components/fx/scroll-to-top";
import { Preloader } from "@/components/fx/preloader";
import { Cursor } from "@/components/fx/cursor";
import { PageTransition } from "@/components/fx/page-transition";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: `%s · ${siteConfig.name}`,
  },
  description: siteConfig.description,
  openGraph: {
    title: siteConfig.title,
    description: siteConfig.description,
    siteName: siteConfig.name,
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#121212" },
    { media: "(prefers-color-scheme: light)", color: "#f5f5f7" },
  ],
};

// Tiny inline script to set the scheme before first paint — avoids the flash.
const schemeBootScript = `
(function() {
  try {
    var saved = document.cookie.match(/jkd_color_scheme=(dark|light)/);
    var scheme = saved ? saved[1] : '${siteConfig.features.schemeDefault}';
    document.documentElement.setAttribute('data-color-scheme', scheme);
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang={siteConfig.locale}
      data-color-scheme={siteConfig.features.schemeDefault}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: schemeBootScript }} />
      </head>
      <body>
        <ThemeProvider defaultTheme={siteConfig.features.schemeDefault}>
          <SoundProvider>
            {siteConfig.features.preloader && <Preloader />}
            {siteConfig.features.grain && <Grain />}
            {siteConfig.features.cursor && <Cursor />}

            <Nav />

            <main id="content" className="min-h-screen">
              <PageTransition>{children}</PageTransition>
            </main>

            <Footer />

            {siteConfig.features.scrollToTop && <ScrollToTop />}
          </SoundProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
