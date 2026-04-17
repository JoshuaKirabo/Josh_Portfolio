# Josh Portfolio

My work portfolio — a Next.js port of the **Monogram** WordPress theme.

Built with Next.js 15 (App Router), TypeScript, Tailwind CSS, Framer Motion,
MDX, and next-themes. Design tokens, type scale, and component ideas are
ported 1:1 from Monogram's CSS.

## Stack

| Concern         | Choice                                   |
| --------------- | ---------------------------------------- |
| Framework       | Next.js 15 (App Router) + React 18 + TS  |
| Styling         | Tailwind CSS + CSS vars (JKD tokens)     |
| Animation       | Framer Motion                            |
| Theme (dark/lt) | next-themes (via `data-color-scheme`)    |
| Content         | MDX (gray-matter + next-mdx-remote)      |
| Icons           | Iconoir (v7, self-hosted)                |
| Search          | Algolia (feature-gated by env vars)      |
| i18n            | next-intl (scaffolded)                   |

## Scripts

```bash
npm install     # install dependencies
npm run dev     # start dev server at http://localhost:3000
npm run build   # production build
npm start       # serve the production build
npm run lint
npm run typecheck
```

## Project layout

```
app/
  layout.tsx          # root layout: providers, nav, footer, FX
  page.tsx            # home
  blog/, portfolio/, faq/, uikit/, search/, not-found.tsx
  globals.css         # @tailwind + all JKD design tokens
  iconoir.css         # Iconoir icon font (data-URI based)
components/
  providers/          # ThemeProvider (next-themes)
  layout/             # Nav, Footer, PageHeader
  ui/                 # Button, Badge, Icon, Container, Breadcrumbs, Pagination, SchemeToggle
  fx/                 # Grain, Preloader, ScrollToTop, PageTransition
content/
  blog/*.mdx
  portfolio/*.mdx
  faq/*.mdx
lib/
  cn.ts               # clsx + tailwind-merge
  site.ts             # site config (nav, social, features)
  mdx.ts              # MDX loader (stub — filled in next pass)
  algolia.ts          # Algolia config (stub)
messages/
  en.json             # i18n messages
public/
  fonts/GeneralSans/  # self-hosted font
  images/             # logos, grain
```

## Roadmap

This port is being built incrementally. Completed milestones and what's next:

**Completed**
- [x] Design token system (dark + light) ported from Monogram
- [x] Tailwind config wired to CSS variables
- [x] Root layout: providers, nav (desktop + mobile overlay), footer
- [x] Core primitives: Button, Badge, Icon, Breadcrumbs, Pagination, SchemeToggle, Container
- [x] Runtime FX: Grain overlay, ScrollToTop, basic Preloader, PageTransition
- [x] Home page, 404, UI Kit page, route stubs for blog/portfolio/FAQ/search

**Next passes**
- [ ] MDX content pipeline: blog + portfolio + FAQ (archive + single)
- [ ] Full UI Kit page (all sections from `page-uikit.php`)
- [ ] Preloader with counter & scan lines, custom cursor, barba-like transitions
- [ ] Sound toggle
- [ ] Algolia search (with local fallback)
- [ ] i18n routing via next-intl
- [ ] SEO: sitemap, robots, OG images, RSS feed

## Design tokens

All JKD tokens live in `app/globals.css` under `:root` and
`[data-color-scheme="light"]`. They map 1:1 to the original theme:

- Colors: `--jkd-accent`, `--jkd-bg`, `--jkd-bg-secondary`, `--jkd-dark`,
  `--jkd-heading`, `--jkd-text`, `--jkd-border`, `--jkd-border-active`,
  `--jkd-inverted`, `--jkd-on-accent`
- Typography: per-heading `size / size-mobile / line / track` triples
- Radii: `--jkd-br-{sm,md,lg,xl}`
- Motion: `--jkd-tr-dr`, `--jkd-tr-tp`, `--jkd-scheme-transition`
- Opacity scale: `--jkd-op-{xl,lg,md,sm}`

Tailwind `tailwind.config.ts` exposes these as utilities (`text-accent`,
`bg-bg-secondary`, `rounded-lg`, `duration-jkd`, `ease-jkd`, etc).

## Credits

Design DNA and UX patterns adapted from the **Monogram** WordPress theme.
