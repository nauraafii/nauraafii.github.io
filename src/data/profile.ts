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
  location: "Surabaya, Indonesia",
  birthYear: 2006,
  birthMonth: 5,
  siteUrl: "https://nauraafii.github.io",
  githubUrl: "https://github.com/nauraafii",
  portfolioRepoUrl: "https://github.com/nauraafii/nauraafii.github.io",
  email: null as string | null,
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
      id: "Aplikasi web berbasis komponen dengan state terukur dan standar aksesibilitas.",
      en: "Component-driven web apps with predictable state and accessibility checks.",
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
      id: "Arsitektur komputer, pemrograman sistem, elektronika digital, dan embedded.",
      en: "Computer architecture, system programming, digital electronics, and embedded systems.",
    },
    tools: ["Architecture", "C / Systems", "Electronics", "Embedded"],
  },
  {
    id: "systems-automation",
    index: "03",
    title: {
      id: "Automasi & perkakas rilis",
      en: "Automation & tooling",
    },
    description: {
      id: "Alur build deterministik, skrip validasi, dan workflow CI/CD yang konsisten.",
      en: "Deterministic build pipelines, validation scripts, and repeatable CI/CD workflows.",
    },
    tools: ["Linux", "Bash", "Python", "GitHub Actions"],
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

export function getAge(now: Date = new Date()): number {
  const year = now.getFullYear();
  const month = now.getMonth() + 1;
  const hadBirthday = month >= profile.birthMonth;
  return year - profile.birthYear - (hadBirthday ? 0 : 1);
}
