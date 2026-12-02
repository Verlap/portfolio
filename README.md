# Maria Camila Mesa Rojas: Portfolio

Single-page portfolio in English (`/en`) and Spanish (`/es`), built with Next.js (App Router), TypeScript and Tailwind CSS. Dependencies are managed with [Bun](https://bun.sh).

## Commands

```bash
bun install      # install dependencies
bun dev          # dev server at http://localhost:3000
bun run build    # production build (both languages are prerendered)
bun run start    # serve the production build
bun run lint     # ESLint
```

Visiting `/` redirects to `/en` or `/es`, depending on the browser's language.

## Editing content

All text lives in `content/`. You don't need to touch the components to change the copy.

| File | What it holds |
| --- | --- |
| `content/shared.ts` | Name, email, LinkedIn, GitHub and the CV file path (the same in both languages) |
| `content/en.ts` | All English text: hero, about, experience, skills, projects, contact and UI labels |
| `content/es.ts` | The same keys, in Spanish |
| `content/types.ts` | The shape both language files must follow |

- **Experience dates** use the `YYYY-MM` format (for example `"2025-08"`). The page shows them as "Aug 2025" in English and "ago 2025" in Spanish.
- **Language files** are type-checked against `PortfolioContent`. If you add a key to one language and forget the other, the build fails.
- **CV:** a single English PDF at `public/cv/CV_Maria_Mesa_Rojas.pdf`, used by both languages. Change the path in `content/shared.ts`.

- **Projects** live under `projects.items` in both language files. Each one has a title, a description, its technologies and optional `repo` / `demo` links.
- **Hero photo:** `public/images/maria-camila.png`, a cut-out PNG with a transparent background.

## Design

Colors, fonts and reusable patterns (`btn-primary`, `card`, `tag`, `neon`, `reveal`…) are documented in [`theme-guideline.md`](theme-guideline.md) and defined in `app/globals.css`. Use the token classes (`bg-surface-raised`, `text-ink-soft`, `border-line-strong`…) instead of raw colors, so both themes keep working.

## Deployment (Vercel)

The site is deployed on [Vercel](https://vercel.com), which detects Next.js and Bun (`bun.lock`) on its own: no `vercel.json` is needed.

1. In Vercel, **Add New → Project** and import `Verlap/portfolio` from GitHub.
2. Keep the defaults (framework preset Next.js, root directory `./`) and deploy.
3. From then on every push to `main` deploys to production, and every pull request gets its own preview URL.

The language redirect in `proxy.ts` and image optimization need a server, so the site can't be hosted on GitHub Pages.

## Accessibility

- Semantic landmarks, a "Skip to content" link, and one `<h1>` followed by `<h2>`/`<h3>` headings in order.
- Everything works with the keyboard. Focus rings are visible, and the mobile menu closes with Escape and returns focus to its button.
- Light and dark themes meet WCAG AA contrast. The theme follows the system setting until the visitor picks one, and the choice is saved.
- `prefers-reduced-motion` turns off smooth scrolling, transitions and the scroll-reveal animation. Without JavaScript all content stays visible.
