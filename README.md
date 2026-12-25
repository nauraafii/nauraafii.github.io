# nauraafii.github.io

Bilingual Computer Engineering portfolio and scalable project archive for Naufal Abrar Afifi (PENS, class of 2025).

## Local development

```bash
npm install
npm run dev
```

## Verification and static build

```bash
npm run typecheck
npm run lint
npm run build
```

The static bundle exports into `out/` (including static case-study routes at `out/projects/<slug>/index.html` and `public/.nojekyll` so GitHub Pages serves `_next/` assets).

## Adding a new project

Append one object to `projects` in `src/data/projects.ts` (and optionally place an optimized WebP image in `public/images/projects/`). No component edits are required — domain filters, archive rows, hover previews, quick-inspect modals, and static `/projects/[slug]/` routes update automatically.

Supported `Project` fields:
- `category`: `"web"` | `"systems"` | `"embedded"` | `"other"`
- `context`: `"coursework"` | `"ukm"` | `"personal"`
- `semester` (optional): `1`–`8`, rendered with the origin label
- `course` (optional): localized course title for PENS classes
- `featured` (optional): promotes the entry into the Selected Work showcase
- `liveUrl` / `releaseUrl` (optional): direct deployment or release links
- `media`:
  - `type: "themed-image"` (paired `dark` + `light` assets with explicit `width`/`height`)
  - `type: "image"` (single image, photo, or schematic with explicit `width`/`height`)
  - `type: "spec"` (`kind: "pipeline" | "architecture" | "metrics"` with `rows`)

## Content files

- `src/data/projects.ts`: Project catalog, media specs, and bilingual case-study copy.
- `src/data/profile.ts`: Profile metadata, technical focus areas, timeline (`2025 — Present` CE PENS, `2026` UKM Softdev), and optional `email` / `socials`.
- `src/data/i18n.ts`: Shared Indonesian (`id`) and English (`en`) UI copy.

## Deployment

Pushing to `main` triggers `.github/workflows/deploy.yml`, which runs `typecheck`, `lint`, and `build` before publishing `out/` to GitHub Pages.
