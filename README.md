# nauraafii.github.io

Bilingual personal portfolio and project archive for Naufal Abrar Afifi (Computer Engineering, PENS, class of 2025), covering software, systems, automation, and coursework projects from semester 1 through graduation.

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

The static export is generated in `out/` with `public/.nojekyll` so GitHub Pages serves `_next/` assets directly.

## Managing content

- `src/data/profile.ts`: Profile details, engineering scope areas, timeline entries (PENS 2025–Present, UKM Softdev 2026), and optional public email (`email: null` hides the copy-email button).
- `src/data/projects.ts`: Bilingual project entries. Each project defines:
  - `category`: `"web"` | `"systems"` | `"embedded"` | `"other"` (filter tabs update automatically from categories in use).
  - `context`: `"coursework"` | `"ukm"` | `"personal"`.
  - `semester` (optional): `1`..`8`, displayed alongside the context label when set.
- `src/data/i18n.ts`: Shared Indonesian (`id`) and English (`en`) UI copy.
- `public/images/projects/`: Real project screenshots used inside preview frames.

## Deployment

Pushing to `main` triggers `.github/workflows/deploy.yml`, which runs `typecheck`, `lint`, and `build` before publishing `out/` to GitHub Pages.
