import type { Locale } from "./i18n";

export interface FocusArea {
  id: string;
  title: Record<Locale, string>;
  description: Record<Locale, string>;
  tools: string[];
}

export interface BackgroundEntry {
  id: string;
  period: string;
  role: Record<Locale, string>;
  organization: string;
  detail: Record<Locale, string>;
}

export const profile = {
  name: "Naufal Abrar Afifi",
  handle: "nauraafii",
  githubUrl: "https://github.com/nauraafii",
  portfolioRepoUrl: "https://github.com/nauraafii/nauraafii.github.io",
  // Set a public email address here to enable the one-click copy button in ContactSection.
  email: null as string | null,
};

export const focusAreas: FocusArea[] = [
  {
    id: "frontend",
    title: {
      id: "Arsitektur frontend",
      en: "Frontend architecture",
    },
    description: {
      id: "Membangun antarmuka berbasis komponen dengan Next.js App Router, React 19, TypeScript, Tailwind CSS v4, dan primitif aksesibel dari Base UI.",
      en: "Building component-driven interfaces with Next.js App Router, React 19, TypeScript, Tailwind CSS v4, and accessible Base UI primitives.",
    },
    tools: ["Next.js 16", "React 19", "TypeScript", "Base UI", "Tailwind v4"],
  },
  {
    id: "automation",
    title: {
      id: "Automasi build & rilis",
      en: "Build & release automation",
    },
    description: {
      id: "Menjaga rilis tetap dapat diulang melalui pinning versi, GitHub Actions dengan commit SHA, skrip validasi Python, dan penanganan kegagalan yang jelas.",
      en: "Keeping releases repeatable with version pinning, SHA-pinned GitHub Actions, Python validation scripts, and strict failure handling.",
    },
    tools: ["GitHub Actions", "Bash", "Python", "TOML", "Static export"],
  },
  {
    id: "quality",
    title: {
      id: "Pengujian & aksesibilitas",
      en: "Testing & accessibility",
    },
    description: {
      id: "Menguji alur responsif, kontras warna, navigasi keyboard, dan state hidrasi menggunakan Playwright serta audit axe-core sebelum perubahan digabung.",
      en: "Checking responsive layouts, color contrast, keyboard navigation, and hydration state with Playwright and axe-core audits before merging.",
    },
    tools: ["Playwright", "axe-core", "ESLint", "Typecheck", "WCAG AA"],
  },
];

export const backgroundEntries: BackgroundEntry[] = [
  {
    id: "pens",
    period: "2024 — Now",
    role: {
      id: "Mahasiswa Teknik Komputer",
      en: "Computer Engineering Student",
    },
    organization: "Politeknik Elektronika Negeri Surabaya (PENS)",
    detail: {
      id: "Mempelajari dasar sistem komputer, perangkat lunak, dan pengembangan web terstruktur.",
      en: "Studying computer systems, software engineering fundamentals, and structured web development.",
    },
  },
  {
    id: "softdev",
    period: "UKM",
    role: {
      id: "Pengembangan Web Frontend",
      en: "Frontend Web Development",
    },
    organization: "UKM Softdev PENS",
    detail: {
      id: "Menerapkan pola komponen modern React 19, Next.js, Tailwind CSS v4, dan Base UI dalam proyek kolaboratif maupun latihan terarah.",
      en: "Applying modern React 19, Next.js, Tailwind CSS v4, and Base UI component patterns across collaborative and guided projects.",
    },
  },
];
