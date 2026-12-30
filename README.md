# Maria Camila Mesa Rojas: Portfolio

Single-page portfolio in English (`/en`) and Spanish (`/es`), built with Next.js 16 (App Router), React 19, TypeScript and Tailwind CSS v4. Dependencies are managed with [Bun](https://bun.sh).

**Live site: [mmesa.vercel.app](https://mmesa.vercel.app/en)** ([English](https://mmesa.vercel.app/en) · [Español](https://mmesa.vercel.app/es))

| Light | Dark | Mobile |
| --- | --- | --- |
| <img src="docs/screenshots/light.png" alt="Home page in the light theme, in English" width="380"> | <img src="docs/screenshots/dark.png" alt="Home page in the dark theme, in English" width="380"> | <img src="docs/screenshots/mobile.png" alt="Home page on a phone, in Spanish" width="150"> |

## Commands

Requires Node.js 20.9 or later (Next.js 16) and Bun.

```bash
bun install      # install dependencies
bun dev          # dev server at http://localhost:3000
bun run build    # production build (both languages are prerendered)
bun run start    # serve the production build
bun run lint     # ESLint
bun run typecheck # generate the route types and run tsc
```

CI (`.github/workflows/ci.yml`) runs lint, the type check and the build on every pull request and on pushes to `main`.

Visiting `/` redirects to `/en` or `/es`, depending on the browser's language (`proxy.ts`).

## What's on the page

| Section | Anchor | Component |
| --- | --- | --- |
| Hero: name, title, value proposition, photo and the actions (view experience, contact, download CV) | `#top` | `components/hero.tsx` |
| About | `#about` | `components/about.tsx` |
| Experience timeline, revealed in order as it scrolls into view (once) | `#experience` | `components/experience.tsx` |
| Skills, as cards with a neon border: the main ones as filled chips, the secondary ones as smaller outlined chips | `#skills` | `components/skills.tsx` |
| Projects and the technologies behind them | `#projects` | `components/projects.tsx` |
| Contact: email, LinkedIn and GitHub | `#contact` | `components/contact.tsx` |

The header is sticky and never hides on scroll. It links to every section and underlines the one in view. It also holds the language switch and the light/dark theme toggle. The hero is exactly one screen tall, so one or two scroll steps move past it.

## Project structure

```text
app/
  [lang]/layout.tsx   # <html>, fonts (Poppins, Anton), metadata, theme script
  [lang]/page.tsx     # the single page: header, sections, footer
  globals.css         # design tokens, Tailwind theme and patterns
components/           # one file per section, plus header, nav and client helpers
  active-section.ts   # scroll-spy shared by the desktop and mobile nav
  reveal-list.tsx     # scroll reveal for the experience timeline
content/              # all copy, in both languages (see below)
public/
  cv/                 # the downloadable CV, one PDF per language
  images/             # the hero photo
proxy.ts              # redirects / to the visitor's language
theme-guideline.md    # colors, type, patterns and usage rules
```

Only the header nav, mobile menu, theme toggle and scroll reveal run on the client. Everything else is a server component.

## Editing content

All text lives in `content/`. You don't need to touch the components to change the copy.

| File | What it holds |
| --- | --- |
| `content/shared.ts` | Name, email, LinkedIn and GitHub (the same in both languages) |
| `content/en.ts` | All English text: hero, about, experience, skills, projects, contact and UI labels |
| `content/es.ts` | The same keys, in Spanish |
| `content/types.ts` | The shape both language files must follow |

- **Language files** are type-checked against `PortfolioContent`. If you add a key to one language and forget the other, the build fails.
- **Experience** entries have a company, a location (for example `"Houston, TX (Remote)"`), a role, start and end dates and highlights. Dates use the `YYYY-MM` format (for example `"2025-08"`), and the page shows them as "Aug 2025" in English and "ago 2025" in Spanish.
- **About** paragraphs are plain text, or a list that mixes text and `{ text, href }` links.
- **Skills** live under `skills.groups`. Each card has a title, its main skills (`items`) and optional secondary ones (`also`), shown smaller at the bottom. Each card gets its own color (`--skill-1` to `--skill-7` in `app/globals.css`), in order.
- **Projects** live under `projects.items`. Each one has a title, an optional `inProgress` flag that shows a tag, its story (`problem`, `decision`, `result`), its technologies, optional `repo` / `demo` links and an optional screenshot (`image`, stored in `public/images/projects/`) that links to the demo. Cards show it cropped to 16:10 from the top, so keep the important part centered and near the top.
- **CV:** one PDF per language in `public/cv/` (`CV_Maria_Mesa_Rojas_EN.pdf` and `CV_Maria_Mesa_Rojas_ES.pdf`). Each language file points to its own in `hero.cv`. The old single-CV path, `/cv/CV_Maria_Mesa_Rojas.pdf`, redirects to the English one (see `next.config.ts`).
- **Hero photo:** `public/images/maria-camila.png`, a cut-out PNG with a transparent background. Its alt text is `hero.photoAlt` in each language file.

## Design

Colors, fonts and reusable patterns (`btn-primary`, `card`, `tag`, `neon`, `reveal`…) are documented in [`theme-guideline.md`](theme-guideline.md) and defined in `app/globals.css`. Use the token classes (`bg-surface-raised`, `text-ink-soft`, `border-line-strong`…) instead of raw colors, so both themes keep working.

- **Light theme:** earth tones. **Dark theme:** greens. The theme follows the system setting until the visitor picks one, and the choice is saved.
- **Fonts:** Poppins for all text, Anton only for the hero headline and section titles. Both are loaded with `next/font/google`.
- **Tailwind** runs through the `@tailwindcss/turbopack` loader configured in `next.config.ts`. There is no `postcss.config` or `tailwind.config`.

## Deployment (Vercel)

The site is deployed on [Vercel](https://vercel.com). `vercel.json` pins the build settings, so they don't depend on the project's dashboard settings: framework Next.js, install with `bun install --frozen-lockfile`, build with `bun run build`, output in `.next`. Values in `vercel.json` override the dashboard ones. Without it, a project imported while the repo was still the old Vite template keeps the Vite preset and fails looking for a `dist` folder (`STATIC_BUILD_NO_OUT_DIR`).

1. In Vercel, **Add New → Project** and import `Verlap/portfolio` from GitHub. Root directory `./`.
2. Every push to `main` deploys to production, and every pull request gets its own preview URL.

The language redirect in `proxy.ts` and image optimization need a server, so the site can't be hosted on GitHub Pages.

## Accessibility

- Semantic landmarks, a "Skip to content" link, and one `<h1>` followed by `<h2>`/`<h3>` headings in order.
- Everything works with the keyboard. Focus rings are visible, and the mobile menu closes with Escape and returns focus to its button.
- The always-visible header marks the section in view with `aria-current`. Its blurred background stays readable over the hero, with a near-opaque fallback where `backdrop-filter` isn't supported.
- The hero photo has descriptive alt text in both languages, and text never sits on top of it.
- Light and dark themes meet WCAG AA contrast.
- `prefers-reduced-motion` turns off smooth scrolling, transitions and the scroll-reveal animation. Without JavaScript all content stays visible.

## Notes

`AGENTS.md` is generated by `next dev`. It reminds coding agents that this Next.js version has breaking changes and to read the docs in `node_modules/next/dist/docs/`. Keep it committed: removing it only makes `next dev` recreate it.
