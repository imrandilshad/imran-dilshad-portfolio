# Architecture

## Overview

The portfolio is a multi-page, statically prerendered site plus generated metadata routes. Content, configuration, and UI are kept separate:

```mermaid
flowchart LR
  data["src/data/*<br/>content"] --> sections["components/sections/*<br/>Server Components"]
  config["src/config/site.ts<br/>URL, nav, socials"] --> sections
  config --> meta["layout metadata · createPageMetadata<br/>sitemap · robots · JSON-LD"]
  types["src/types/portfolio.ts"] -.-> data
  sections --> pages["app/**/page.tsx<br/>one route per nav item"]
  ui["components/ui/*<br/>primitives"] --> sections
  client["Navbar · ThemeToggle · ScrollProgress · MotionProvider<br/>(Client Components)"] --> layout["app/layout.tsx"]
  pages --> layout
```

## Routes

| Route              | Content                                                                                                |
| ------------------ | ------------------------------------------------------------------------------------------------------ |
| `/`                | Hero (only `h1`), then compact previews of About, Projects, Experience, Skills, Services, plus Contact |
| `/about`           | Full About (all paragraphs, strengths, philosophy) and Education                                       |
| `/experience`      | Full experience timeline                                                                               |
| `/projects`        | Case-study cards and "More engineering work"                                                           |
| `/projects/[slug]` | One case study per `featuredProjects` entry, prerendered with `generateStaticParams`                   |
| `/skills`          | Computed stats, technology marquee, all skill domains                                                  |
| `/services`        | Services and the `workProcess` delivery steps                                                          |
| `/contact`         | Contact channels                                                                                       |

Section components accept a `compact` prop: the home page renders the compact preview (with a "view all" link from `Section`'s `action`), and the dedicated route renders the full version. Inner pages start with `PageHeader` (breadcrumbs, `h1`, `BreadcrumbList` JSON-LD) and end with `CtaBanner`.

With Cache Components, `dynamicParams` is unavailable, so `/projects/[slug]` calls `notFound()` for unknown slugs.

## Folder responsibilities

| Path                        | Responsibility                                                                                                       |
| --------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| `src/app`                   | Root layout (fonts, metadata, theme script), one folder per route, `not-found`, `sitemap`, `robots`, OG image, icons |
| `src/components/sections`   | Page sections (with `compact` variants), plus parts such as `ProjectPreviewCard`, `ProjectCaseStudy`, `CtaBanner`    |
| `src/components/ui`         | Generic primitives reused across sections and pages (`Section`, `PageHeader`, `StatGrid`, …)                         |
| `src/components/navigation` | Header navigation and theme toggle (client)                                                                          |
| `src/components/layout`     | Footer and JSON-LD injection                                                                                         |
| `src/components/animations` | `MotionProvider`, `Reveal`, `CountUp` (client, built on `motion`)                                                    |
| `src/config`                | Site-wide configuration: URL resolution, SEO defaults, nav items, social links, resume path                          |
| `src/data`                  | All portfolio content, typed by `src/types/portfolio.ts`                                                             |
| `src/lib`                   | Pure helpers (`cn`, `cssVars`), `createPageMetadata`, and the JSON-LD builders                                       |

## Rendering model

- **Server Components by default.** Every section renders on the server; only small client "islands" ship JavaScript.
- **Client Components:**
  - `Navbar` handles the scroll state and mobile menu, and highlights the active route with `usePathname`; `ScrollProgress` draws the reading-progress bar.
  - `ThemeToggle` flips `data-theme` on `<html>` and saves the choice to `localStorage`.
  - `MotionProvider` (in the root layout) sets up `LazyMotion` with `domAnimation` and `MotionConfig reducedMotion="user"`.
  - `Reveal` wraps server-rendered markup in an `m.*` element that fades/slides in on scroll; `CountUp` animates stat numbers when they enter the viewport.
- **Skeleton loading:** `src/app/loading.tsx` renders a generic page-header and card-grid skeleton while a route streams (e.g. client navigation). The profile photo sits on a shimmer placeholder until it loads. Every route is prerendered, so first loads don't wait on data.
- **Cache Components** (`cacheComponents: true` in `next.config.ts`) is enabled. All routes are static. The footer's copyright year uses `"use cache"` with `cacheLife("max")`, which keeps pages static and revalidates them at most every 30 days.

## Theming

- Design tokens are CSS variables in `src/app/globals.css`, defined for `:root` (light) and `[data-theme="dark"]`, and exposed to Tailwind via `@theme inline` (`bg-bg`, `bg-surface`, `text-fg`, `text-muted`, `border-line`, `text-accent`, …).
- The `dark:` variant is bound to `[data-theme="dark"]`.
- An inline script in `<head>` runs before paint and applies the saved theme, falling back to the system preference.
- `ThemeToggle` picks its icon with CSS (`dark:block` / `dark:hidden`), so server and client markup always match.

## Motion

- JavaScript animations use [`motion`](https://motion.dev) (the maintained successor to Framer Motion). `react-reveal` was not used because it only supports React 15–16.
- `LazyMotion` + `m.*` keeps the motion bundle small; `MotionConfig reducedMotion="user"` disables transform animations for users who prefer reduced motion.
- CSS-only motion (hero fade-up, floating badges, blobs, marquee, skeleton shimmer) sits inside `@media (prefers-reduced-motion: no-preference)`.
- Stat counters render the final value for screen readers (`sr-only`) and animate a visual copy.
- Page titles type in with `Typewriter` (client). The visual copy is `aria-hidden` and the full text sits in an `sr-only` span, so screen readers and crawlers get the complete heading. Untyped characters stay in the layout (transparent), so there's no layout shift, and typing finishes in about 1.5s regardless of title length. Reduced-motion users see the full title immediately.
- The large home headline is never animated, which protects LCP on the landing page. Only the Hero's small name/role line types.

## Design direction

The site takes inspiration from a modern "systems engineer" aesthetic: a dark canvas, a subtle grid, cyan/violet accents, mono labels, and architecture-style diagrams. It is an original design built around this portfolio's own content.
