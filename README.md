# nauraafii.github.io

Bilingual personal portfolio for Naufal Abrar Afifi (Computer Engineering, PENS), rebuilt with Next.js 16 static export and the UKM Softdev frontend stack.

## Stack

- **Framework:** Next.js 16 (`output: "export"`), React 19, TypeScript
- **Styling & primitives:** Tailwind CSS v4, Base UI (`@base-ui/react`), CVA, Lucide React
- **Motion:** Framer Motion v12 (`LazyMotion` + `MotionConfig reducedMotion="user"`)
- **Typography:** IBM Plex Sans + JetBrains Mono (`next/font/google`)
- **Deployment:** GitHub Actions → GitHub Pages (`./out`)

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

The static bundle is generated in `out/` with `public/.nojekyll` so GitHub Pages serves `_next/` assets directly.

## Managing content

- `src/data/profile.ts`: Profile details, engineering focus areas, background entries, and optional public email (`email: null` hides the copy-email button).
- `src/data/projects.ts`: Bilingual project entries, architecture notes, verification checklists, stack badges, and preview configuration.
- `src/data/i18n.ts`: Shared Indonesian (`id`) and English (`en`) UI copy.
- `public/images/projects/`: Real project screenshots used inside the preview frames.

## Deployment

Pushing to `main` triggers `.github/workflows/deploy.yml`, which runs `typecheck`, `lint`, and `build` before publishing `out/` to GitHub Pages.
