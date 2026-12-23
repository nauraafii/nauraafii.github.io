import type { Locale } from "./i18n";

export interface FocusArea {
  id: string;
  title: Record<Locale, string>;
  description: Record<Locale, string>;
  tools: string[];
}

export interface BackgroundEntry {
  id: string;
  period: Record<Locale, string>;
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
    id: "software-web",
    title: {
      id: "Perangkat lunak & web",
      en: "Software & web",
    },
    description: {
      id: "Pengembangan aplikasi web modern berbasis komponen, pengelolaan state sisi klien, dan validasi data serta antarmuka yang responsif.",
      en: "Building component-based web applications with client state management, runtime data validation, and responsive interfaces.",
    },
    tools: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Base UI"],
  },
  {
    id: "systems-automation",
    title: {
      id: "Sistem, automasi & build",
      en: "Systems, automation & build",
    },
    description: {
      id: "Pengelolaan alur build yang dapat diulang, skrip validasi, pinning versi, serta workflow CI/CD yang menjaga konsistensi rilis.",
      en: "Maintaining repeatable build pipelines, validation scripts, version pinning, and CI/CD workflows for reliable releases.",
    },
    tools: ["Linux", "Bash", "Python", "GitHub Actions", "TOML"],
  },
  {
    id: "computer-systems",
    title: {
      id: "Sistem komputer & perangkat keras",
      en: "Computer systems & hardware",
    },
    description: {
      id: "Ruang lingkup inti studi Teknik Komputer meliputi arsitektur komputer, pemrograman tingkat rendah, elektronika, dan sistem tertanam. Proyek kuliah terkait akan ditambahkan bertahap.",
      en: "Core Computer Engineering coursework spanning computer architecture, low-level programming, electronics, and embedded systems. Related semester projects will be added progressively.",
    },
    tools: ["Arsitektur", "Pemrograman sistem", "Elektronika", "Embedded"],
  },
];

export const backgroundEntries: BackgroundEntry[] = [
  {
    id: "pens",
    period: {
      id: "2025 — Sekarang",
      en: "2025 — Present",
    },
    role: {
      id: "Mahasiswa Teknik Komputer",
      en: "Computer Engineering Student",
    },
    organization: "Politeknik Elektronika Negeri Surabaya (PENS)",
    detail: {
      id: "Menempuh pendidikan Teknik Komputer sejak 2025. Situs ini menjadi arsip proyek mata kuliah, organisasi, dan eksplorasi mandiri dari semester 1 hingga lulus.",
      en: "Studying Computer Engineering since 2025. This site archives coursework, organizational work, and independent projects from semester 1 through graduation.",
    },
  },
  {
    id: "softdev",
    period: {
      id: "2026",
      en: "2026",
    },
    role: {
      id: "Anggota — UKM Softdev",
      en: "Member — UKM Softdev",
    },
    organization: "Politeknik Elektronika Negeri Surabaya (PENS)",
    detail: {
      id: "Mengikuti UKM Softdev pada tahun 2026 untuk mempelajari dan mempraktikkan pengembangan web modern dengan React, Next.js, Tailwind CSS, dan arsitektur komponen.",
      en: "Participated in UKM Softdev in 2026, practicing modern web development with React, Next.js, Tailwind CSS, and component architecture.",
    },
  },
];
