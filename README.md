# nauraafii.github.io

Personal portfolio and Computer Engineering project archive for Naufal Abrar Afifi (PENS, class of 2025).

Live: https://nauraafii.github.io

## Stack

Next.js 16 (static export), React 19, TypeScript, Tailwind CSS v4, Base UI, Framer Motion.

## Commands

```bash
npm install
npm run dev      # local development server
npm run check    # typecheck, lint, and static build -> out/
```

## Structure

- `src/data/projects.ts` — project catalog, media specs, and static `/projects/[slug]/` entries
- `src/data/profile.ts` — profile info, focus areas, timeline, and optional contact links
- `src/data/i18n.ts` — Indonesian (`id`) and English (`en`) UI copy
- `public/images/projects/` — WebP project previews

## Deployment

Pushes to `main` run `.github/workflows/deploy.yml` (`typecheck`, `lint`, `build`) and publish `out/` to GitHub Pages.
