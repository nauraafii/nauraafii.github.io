import type { Locale } from "./i18n";

export interface FocusArea {
  id: string;
  index: string;
  title: Record<Locale, string>;
  description: Record<Locale, string>;
  tools: string[];
}

export interface TimelineEntry {
  id: string;
  period: Record<Locale, string>;
  role: Record<Locale, string>;
  organization: string;
}

export interface SocialLink {
  label: string;
  href: string;
}

export const profile = {
  name: "Naufal Abrar Afifi",
  shortName: "Naufal Afifi",
  handle: "nauraafii",
  siteUrl: "https://nauraafii.github.io",
  githubUrl: "https://github.com/nauraafii",
  portfolioRepoUrl: "https://github.com/nauraafii/nauraafii.github.io",
  // Set a public email address here to enable the one-click copy button in ContactSection.
  email: null as string | null,
  // Optional extra profile links (e.g., LinkedIn, ORCID, etc.) rendered in ContactSection.
  socials: [] as SocialLink[],
};

export const focusAreas: FocusArea[] = [
  {
    id: "software-web",
    index: "01",
    title: {
      id: "Perangkat lunak & web",
      en: "Software & web",
    },
    description: {
      id: "Antarmuka web berbasis komponen dengan state klien yang terukur, validasi payload runtime, dan standar aksesibilitas WCAG.",
      en: "Component-driven web interfaces with predictable client state, runtime payload validation, and WCAG accessibility discipline.",
    },
    tools: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Base UI"],
  },
  {
    id: "computer-systems",
    index: "02",
    title: {
      id: "Sistem komputer & perangkat keras",
      en: "Computer systems & hardware",
    },
    description: {
      id: "Fondasi Teknik Komputer meliputi arsitektur komputer, pemrograman sistem tingkat rendah, elektronika digital, dan perangkat tertanam.",
      en: "Computer Engineering foundations spanning computer architecture, low-level system programming, digital electronics, and embedded systems.",
    },
    tools: [
      "Computer Architecture",
      "System Programming",
      "Electronics",
      "Embedded",
    ],
  },
  {
    id: "systems-automation",
    index: "03",
    title: {
      id: "Automasi & perkakas rilis",
      en: "Automation & tooling",
    },
    description: {
      id: "Alur build deterministik, pinning versi dan SHA workflow, skrip validasi Python, serta pengemasan rilis yang aman diulang.",
      en: "Deterministic build pipelines, SHA-pinned workflows, Python verification scripts, and repeatable release packaging.",
    },
    tools: ["Linux", "Bash", "Python", "GitHub Actions", "TOML"],
  },
];

export const timelineEntries: TimelineEntry[] = [
  {
    id: "pens",
    period: {
      id: "2025 — Sekarang",
      en: "2025 — Present",
    },
    role: {
      id: "Teknik Komputer",
      en: "Computer Engineering",
    },
    organization: "Politeknik Elektronika Negeri Surabaya (PENS)",
  },
  {
    id: "softdev",
    period: {
      id: "2026",
      en: "2026",
    },
    role: {
      id: "UKM Softdev",
      en: "UKM Softdev",
    },
    organization: "Politeknik Elektronika Negeri Surabaya (PENS)",
  },
];
