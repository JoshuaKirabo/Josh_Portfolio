/**
 * Site-wide configuration.
 * Replaces Monogram's WordPress Customizer settings (`JKDTheme::getSetting()`).
 */

export type NavItem = {
  label: string;
  href: string;
  children?: NavItem[];
};

export type SocialItem = {
  label: string;
  url: string;
  icon: string; // iconoir class name (e.g. "github", "linkedin")
};

export const siteConfig = {
  name: "Josh",
  title: "Josh — Portfolio",
  description: "Work, writing, and notes by Josh.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  locale: "en",

  author: {
    name: "Josh",
    email: "hello@example.com",
    location: "Remote",
  },

  nav: [
    { label: "Home", href: "/" },
    { label: "Work", href: "/portfolio" },
    { label: "Writing", href: "/blog" },
    { label: "FAQ", href: "/faq" },
    { label: "UI Kit", href: "/uikit" },
  ] satisfies NavItem[],

  cta: {
    label: "Contact Me",
    href: "/#contact",
  },

  social: [
    { label: "GitHub", url: "https://github.com", icon: "github" },
    { label: "LinkedIn", url: "https://linkedin.com", icon: "linkedin" },
    { label: "X", url: "https://x.com", icon: "twitter" },
    { label: "Dribbble", url: "https://dribbble.com", icon: "dribbble" },
  ] satisfies SocialItem[],

  footer: {
    tagline: "Built with intention.",
    copyright: "© {year} Josh. All rights reserved.",
    availability: "Available for work",
  },

  features: {
    preloader: true,
    grain: true,
    scrollToTop: true,
    cursor: true,
    soundToggle: false,
    schemeToggle: true,
    schemeDefault: "dark" as "dark" | "light",
  },
} as const;

export type SiteConfig = typeof siteConfig;
