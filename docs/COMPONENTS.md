# Components

## UI primitives (`src/components/ui`)

| Component     | Type   | Responsibility                                                                                                                                                                       |
| ------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `Section`     | Server | Section wrapper: `id`, `aria-labelledby`, container, eyebrow, `h2`, description, optional `action` ("view all" link)                                                                 |
| `PageHeader`  | Server | Inner-page header: breadcrumbs (+ `BreadcrumbList` JSON-LD), eyebrow, the page `h1` typed via `Typewriter` (`title` + optional gradient `highlight`), description, optional children |
| `StatGrid`    | Server | 2×2 / 1×4 grid of `Stat`s animated with `CountUp` (Hero, `/skills`)                                                                                                                  |
| `ButtonLink`  | Server | Button-styled link (`primary` / `secondary` / `ghost`); internal routes use `next/link`, files and `external` use `<a>`                                                              |
| `Tag`         | Server | Mono technology chip, optionally highlighted                                                                                                                                         |
| `SocialLinks` | Server | Icon links built from `socialLinks` config; exports `socialIcons`                                                                                                                    |
| `Logo`        | Server | "ID" monogram and name, linking to `/`                                                                                                                                               |
| `BrandIcons`  | Server | GitHub and LinkedIn SVG marks (lucide-react doesn't ship brand icons)                                                                                                                |
| `Skeleton`    | Server | Shimmer placeholder block; size and shape via `className`                                                                                                                            |

## Sections (`src/components/sections`)

Sections marked with `compact` render a shorter preview on the home page and link to their dedicated route.

| Component            | Data source                          | Notes                                                                       |
| -------------------- | ------------------------------------ | --------------------------------------------------------------------------- |
| `Hero`               | `profile`, `siteConfig`              | Home `h1`, CTAs, socials, `StatGrid`, `TechMarquee`                         |
| `TechMarquee`        | `marqueeTech`                        | Infinite scrolling technology strip (pauses on hover)                       |
| `HeroCodeWindow`     | Static tokens                        | Decorative (`aria-hidden`) code editor visual                               |
| `About`              | `profile`, `education`               | `compact`: intro + strengths. Full: all paragraphs and principles           |
| `Skills`             | `skillCategories`                    | `compact`: first 6 skills per domain + "+N more"; `core` skills highlighted |
| `Experience`         | `experiences`                        | `compact`: latest 2 roles, 3 highlights each                                |
| `Projects`           | `featuredProjects`, `additionalWork` | Grid of `ProjectPreviewCard`s; full version adds "More engineering work"    |
| `ProjectPreviewCard` | `Project`                            | Whole-card link (stretched link) to `/projects/[slug]`                      |
| `ProjectCaseStudy`   | `Project`                            | Challenge, contributions, features, sticky flow/tech aside, prev/next       |
| `ArchitectureFlow`   | `Project.flow`                       | Numbered high-level solution flow diagram                                   |
| `Services`           | `services`                           | `compact` adds a link to `/services`                                        |
| `WorkProcess`        | `workProcess`                        | "How I work" steps on `/services`                                           |
| `Education`          | `education`, `certifications`        | Degree is emphasised (on `/about`)                                          |
| `Contact`            | `profile`, `socialLinks`             | `mailto` CTA and contact channels (no form)                                 |
| `CtaBanner`          | `profile`, `siteConfig`              | Closing call-to-action at the end of inner pages                            |

## Client Components

| Component        | Why it's a client component                                                                                                                        |
| ---------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Navbar`         | Scroll state, mobile menu toggle, Escape handling, active route (`usePathname`)                                                                    |
| `ThemeToggle`    | Writes `data-theme` and `localStorage`                                                                                                             |
| `ScrollProgress` | Reading-progress bar driven by `useScroll`                                                                                                         |
| `MotionProvider` | `LazyMotion` + `MotionConfig` for the whole app                                                                                                    |
| `Reveal`         | Scroll-triggered fade/slide-in (`as`: div, li, header, aside, h3)                                                                                  |
| `CountUp`        | Animates a number such as `"15+"` when it enters the viewport                                                                                      |
| `Typewriter`     | Types `segments` (each with an optional `className`, e.g. `text-gradient`) with a blinking caret; `aria-hidden`, so pair it with an `sr-only` copy |

## Reuse guidelines

- New page: create `src/app/<route>/page.tsx` with `<main id="main">`, start with `PageHeader`, export `metadata = createPageMetadata({...})`, end with `CtaBanner`, and add the nav item in `src/config/site.ts` (the sitemap picks it up automatically).
- New home preview: give the section a `compact` prop and pass `action={{ label, href }}` to `Section`.
- New card list: follow the existing pattern (`ul` > `li` with `rounded-2xl border border-line bg-surface`) rather than creating a generic `Card`.
- Pull content from `src/data`. Never hard-code profile facts inside components.
- Wrap elements that should animate in with `<Reveal>`; stagger siblings with `delay={index * 0.08}`. Server Components can be passed as children.
