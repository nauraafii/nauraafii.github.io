import type { Locale } from "./i18n";

/**
 * Schema for adding new projects (from Semester 1 through graduation):
 * - category: "web" | "systems" | "embedded" | "other"
 *   Filter tabs in ProjectsSection update automatically from active categories.
 * - context: "coursework" | "ukm" | "personal"
 *   Clarifies whether a project came from university classes, UKM Softdev, or personal work.
 * - semester?: optional number (1..8) shown when present, e.g. "Semester 2 · Kuliah".
 */
export type ProjectCategory = "web" | "systems" | "embedded" | "other";
export type ProjectContext = "coursework" | "ukm" | "personal";

export interface Project {
  slug: string;
  title: string;
  category: ProjectCategory;
  context: ProjectContext;
  semester?: number;
  year: string;
  featured?: boolean;
  repoUrl: string;
  releaseUrl?: string;
  previewType: "image" | "pipeline" | "tokens";
  images?: {
    dark: string;
    light: string;
    alt: Record<Locale, string>;
  };
  role: Record<Locale, string>;
  summary: Record<Locale, string>;
  problem: Record<Locale, string>;
  architecture: Record<Locale, string[]>;
  verification: Record<Locale, string[]>;
  highlights: Record<Locale, string[]>;
  stack: string[];
  metaTag: string;
}

export const projects: Project[] = [
  {
    slug: "studora-frontend",
    title: "Studora Frontend",
    category: "web",
    context: "ukm",
    year: "2026",
    featured: true,
    repoUrl: "https://github.com/nauraafii/studora-frontend",
    previewType: "image",
    images: {
      dark: "/images/projects/studora-dark.png",
      light: "/images/projects/studora-light.png",
      alt: {
        id: "Tampilan dasbor Studora pada mode gelap dan terang dengan data belajar sampel",
        en: "Studora dashboard preview showing study metrics and activity layout",
      },
    },
    role: {
      id: "Proyek Aplikasi Web (UKM Softdev)",
      en: "Web Application Prototype (UKM Softdev)",
    },
    summary: {
      id: "Prototipe ruang belajar berbasis web untuk mahasiswa dengan 12 layar dashboard, state lokal, integrasi antarmuka asisten AI, dan dukungan mode gelap/terang.",
      en: "A local-first study workspace web prototype for university students featuring 12 dashboard views, AI assistant UI, and dark/light theme support.",
    },
    problem: {
      id: "Mahasiswa sering berpindah aplikasi antara materi kuliah, catatan, tugas, dan kuis. Studora menyatukan alur belajar tersebut dalam satu workspace terstruktur dengan batasan penyimpanan lokal yang jelas.",
      en: "Students jump across separate tools for lecture materials, notes, tasks, and quizzes. Studora consolidates those workflows into one structured workspace with explicit local storage boundaries.",
    },
    architecture: {
      id: [
        "Next.js 16 App Router dengan route group (auth) dan (dashboard) yang memisahkan tata letak login dan ruang kerja.",
        "Pengelolaan state klien lokal menggunakan Zustand v5 sehingga alur belajar berjalan di browser tanpa ketergantungan backend penuh.",
        "Primitif UI modular berbasis Radix, CVA, Tailwind CSS v4, dan Recharts untuk visualisasi progres mingguan.",
        "Endpoint minimal /api/chat dan /api/health sebagai batas integrasi AI SDK v5.",
      ],
      en: [
        "Next.js 16 App Router with (auth) and (dashboard) route groups separating authentication and workspace layouts.",
        "Client-side persistence with Zustand v5 so study flows work locally in the browser without requiring a full backend.",
        "Modular UI primitives using Radix, CVA, Tailwind CSS v4, and Recharts for weekly progress visualization.",
        "Minimal /api/chat and /api/health routes isolating AI SDK v5 integration boundaries.",
      ],
    },
    verification: {
      id: [
        "6 spec Playwright mencakup navigasi aktif, modal asisten AI, hidrasi penyimpanan lokal, palet aksen, dan harmoni visual.",
        "Audit aksesibilitas otomatis menggunakan @axe-core/playwright pada tata letak desktop dan mobile.",
        "Pengecekan tipe ketat TypeScript (tsc --noEmit) dan pipeline CI frontend-ci.yml.",
      ],
      en: [
        "6 Playwright specs covering active navigation states, assistant modal behavior, storage hydration, accent palettes, and visual harmony.",
        "Automated accessibility checks using @axe-core/playwright across desktop and mobile viewports.",
        "Strict TypeScript checking (tsc --noEmit) wired through frontend-ci.yml.",
      ],
    },
    highlights: {
      id: [
        "12 layar dashboard responsif",
        "Mode terang & gelap",
        "Playwright + axe-core CI",
      ],
      en: [
        "12 responsive dashboard screens",
        "Light and dark theme tokens",
        "Playwright + axe-core CI",
      ],
    },
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind v4",
      "Zustand",
      "Framer Motion",
      "Playwright",
    ],
    metaTag: "next-16 · 6 e2e specs",
  },
  {
    slug: "ytrvx-module",
    title: "YTRVX Module",
    category: "systems",
    context: "personal",
    year: "2026",
    repoUrl: "https://github.com/nauraafii/ytrvx-module",
    releaseUrl: "https://github.com/nauraafii/ytrvx-module/releases/latest",
    previewType: "pipeline",
    role: {
      id: "Automasi Build & Rilis Android",
      en: "Android Build & Release Automation",
    },
    summary: {
      id: "Fork personal berbasis j-hc/revanced-magisk-module yang mem-pin Morphe Patches dan Desktop CLI dengan validasi rilis ketat serta GitHub Actions yang diperkeras.",
      en: "A personal fork of j-hc/revanced-magisk-module pinning Morphe Patches and Desktop CLI with strict release checks and hardened GitHub Actions.",
    },
    problem: {
      id: "Versi upstream yang bergerak dan kegagalan unduhan mirror dapat menghasilkan rilis parsial atau tidak konsisten. YTRVX mem-pin versi stabil dan memblokir publikasi jika satu target gagal.",
      en: "Moving upstream refs and transient mirror failures can cause partial or inconsistent releases. YTRVX pins stable versions and blocks publication whenever any target fails.",
    },
    architecture: {
      id: [
        "Konfigurasi terpusat di config.toml dengan pinning patches-version, cli-version, versi aplikasi stabil, dan excluded-patches.",
        "Skrip Python stdlib (scripts/check_build.py) memvalidasi aturan konfigurasi dan memastikan tepat 6 output APK/ZIP terbentuk.",
        "Workflow GitHub Actions (check.yml, build.yml, ci.yml) dengan aksi pihak ketiga yang di-pin ke commit SHA penuh dan opsi dry_run.",
        "Checksum SHA256SUMS.txt dan pembaruan metadata cabang update dilakukan otomatis saat rilis berhasil.",
      ],
      en: [
        "Centralized config.toml pinning patches-version, cli-version, stable app targets, and excluded-patches.",
        "Standard-library Python validator (scripts/check_build.py) enforces schema rules and checks all 6 expected APK/ZIP outputs.",
        "GitHub Actions workflows (check.yml, build.yml, ci.yml) with SHA-pinned third-party actions and a dry_run validation flag.",
        "Automated SHA256SUMS.txt generation and update-branch metadata publishing on clean builds.",
      ],
    },
    verification: {
      id: [
        "8 unit test Python (unittest) memeriksa penolakan rilis parsial, file HTML rusak, konfigurasi tidak valid, dan file usang.",
        "Skrip scripts/check_downloads.sh menguji pembersihan file sementara dan kegagalan unduhan mirror.",
        "Pengecekan sintaks bash -n dan Java 21 berjalan otomatis di Check builder pada setiap push dan PR.",
      ],
      en: [
        "8 Python unit tests verify rejection of partial releases, invalid HTML downloads, bad configs, and stale build artifacts.",
        "scripts/check_downloads.sh covers temporary-file cleanup and fallback download error paths.",
        "bash -n syntax validation and Java 21 checks run automatically via Check builder on pushes and PRs.",
      ],
    },
    highlights: {
      id: [
        "All-or-nothing release gate",
        "8 offline unit tests",
        "SHA-pinned Actions",
      ],
      en: [
        "All-or-nothing release gate",
        "8 offline unit tests",
        "SHA-pinned Actions",
      ],
    },
    stack: ["Bash", "Python", "TOML", "GitHub Actions", "Morphe CLI"],
    metaTag: "v2.7.0 · 6 outputs",
  },
  {
    slug: "softdev-store",
    title: "Softdev Store",
    category: "web",
    context: "ukm",
    year: "2026",
    repoUrl: "https://github.com/nauraafii/softdev-store",
    previewType: "tokens",
    role: {
      id: "Latihan Aplikasi Web (UKM Softdev)",
      en: "Web Storefront Exercise (UKM Softdev)",
    },
    summary: {
      id: "Starter storefront Next.js 16 yang dibangun dengan React 19, Tailwind CSS v4, Base UI, dan validasi payload API sisi klien untuk katalog produk serta keranjang.",
      en: "A Next.js 16 storefront starter built with React 19, Tailwind CSS v4, Base UI, and runtime API payload validation for catalog browsing and cart state.",
    },
    problem: {
      id: "Dirancang sebagai latihan praktis untuk mengadopsi pola komponen terbaru tanpa overhead library besar, sekaligus mempraktikkan penanganan abort controller dan validasi bentuk data eksternal.",
      en: "Built as a focused exercise in adopting modern component primitives without heavy library overhead, while practicing AbortController cleanup and runtime payload validation.",
    },
    architecture: {
      id: [
        "Menggunakan @base-ui/react ^1.8.0 dan konfigurasi shadcn v4 dengan helper CVA untuk varian komponen tombol yang konsisten.",
        "Pengambilan data katalog DummyJSON memakai AbortController untuk mencegah race condition saat komponen dilepas.",
        "Validasi eksplisit terhadap field id, title, category, price, dan URL thumbnail sebelum data ditampilkan ke UI.",
        "Pemformatan mata uang IDR berbasis Intl.NumberFormat dan ikon Lucide yang seragam.",
      ],
      en: [
        "Uses @base-ui/react ^1.8.0 and shadcn v4 setup with CVA helpers for consistent button variant styling.",
        "Fetches DummyJSON product catalog data with AbortController cleanup to avoid stale updates on unmount.",
        "Validates id, title, category, price, and thumbnail URL fields before rendering external catalog data.",
        "Uses Intl.NumberFormat for IDR currency formatting and Lucide icons with consistent sizing.",
      ],
    },
    verification: {
      id: [
        "Konfigurasi ESLint 9 dengan eslint-config-next 16.3.5 untuk pengecekan kualitas kode JavaScript/React.",
        "Validasi runtime menolak respons produk yang tidak memiliki field wajib atau memiliki ID duplikat.",
      ],
      en: [
        "ESLint 9 configured with eslint-config-next 16.3.5 for React and Next.js static checks.",
        "Runtime guards reject malformed product payloads or duplicate item IDs before state updates.",
      ],
    },
    highlights: {
      id: [
        "Base UI v1.8 + shadcn v4",
        "Runtime payload guard",
        "AbortController fetch",
      ],
      en: [
        "Base UI v1.8 + shadcn v4",
        "Runtime payload guard",
        "AbortController fetch",
      ],
    },
    stack: ["Next.js 16", "React 19", "Base UI", "Tailwind v4", "CVA", "Lucide"],
    metaTag: "base-ui · tw-v4",
  },
];
