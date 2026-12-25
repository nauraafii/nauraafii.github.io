import type { Locale } from "./i18n";

/**
 * 100% data-driven project catalog (Semester 1 through graduation).
 * Adding a new project only requires appending one object below (plus an
 * optional image in `public/images/projects/`). Domain filters, archive rows,
 * hover previews, and static `/projects/[slug]/` case-study routes update
 * automatically without editing any UI components.
 */
export type ProjectCategory = "web" | "systems" | "embedded" | "other";
export type ProjectContext = "coursework" | "ukm" | "personal";

export interface ProjectSpecRow {
  key: string;
  value: string;
  highlight?: boolean;
}

export type ProjectMedia =
  | {
      type: "themed-image";
      dark: string;
      light: string;
      width: number;
      height: number;
      label: string;
      badge: string;
      alt: Record<Locale, string>;
    }
  | {
      type: "image";
      src: string;
      width: number;
      height: number;
      label: string;
      badge: string;
      alt: Record<Locale, string>;
    }
  | {
      type: "spec";
      kind: "pipeline" | "architecture" | "metrics";
      label: string;
      badge: string;
      rows: ProjectSpecRow[];
    };

export interface Project {
  index: string;
  slug: string;
  title: string;
  category: ProjectCategory;
  context: ProjectContext;
  semester?: number;
  course?: Record<Locale, string>;
  year: string;
  featured?: boolean;
  repoUrl: string;
  releaseUrl?: string;
  liveUrl?: string;
  media: ProjectMedia;
  role: Record<Locale, string>;
  summary: Record<Locale, string>;
  archiveLine: Record<Locale, string>;
  outcomes: Record<Locale, string[]>;
  problem: Record<Locale, string>;
  architecture: Record<Locale, string[]>;
  verification: Record<Locale, string[]>;
  stack: string[];
}

export const projects: Project[] = [
  {
    index: "01",
    slug: "studora-frontend",
    title: "Studora Frontend",
    category: "web",
    context: "ukm",
    year: "2026",
    featured: true,
    repoUrl: "https://github.com/nauraafii/studora-frontend",
    media: {
      type: "themed-image",
      dark: "/images/projects/studora-dark.webp",
      light: "/images/projects/studora-light.webp",
      width: 1440,
      height: 900,
      label: "studora-frontend / dashboard",
      badge: "Next.js 16",
      alt: {
        id: "Pratinjau dasbor Studora dengan ringkasan belajar, jadwal, dan metrik mingguan",
        en: "Studora dashboard interface showing study metrics, schedule, and weekly progress",
      },
    },
    role: {
      id: "Prototipe Aplikasi Web & Pengujian E2E",
      en: "Web Application Prototype & E2E Testing",
    },
    summary: {
      id: "Ruang belajar web local-first untuk mahasiswa dengan 12 layar dashboard, asisten AI, dan tema gelap/terang.",
      en: "Local-first study workspace for university students spanning 12 dashboard views, AI assistant UI, and dual themes.",
    },
    archiveLine: {
      id: "Workspace belajar mahasiswa dengan 12 layar dashboard dan uji aksesibilitas otomatis.",
      en: "Student study workspace with 12 dashboard views and automated accessibility testing.",
    },
    outcomes: {
      id: [
        "12 layar kerja terpisah melalui route group App Router (auth) dan (dashboard)",
        "Persistensi state lokal dengan Zustand v5 agar alur belajar jalan tanpa backend penuh",
        "6 spec Playwright dan audit @axe-core/playwright untuk desktop serta mobile",
      ],
      en: [
        "12 workspace screens structured across App Router (auth) and (dashboard) route groups",
        "Client-side persistence with Zustand v5 so study workflows run locally in the browser",
        "6 Playwright E2E specs paired with @axe-core/playwright audits on desktop and mobile",
      ],
    },
    problem: {
      id: "Mahasiswa kerap memecah catatan, materi kuliah, jadwal, dan latihan kuis di berbagai aplikasi terpisah. Studora menyatukan alur tersebut dalam satu ruang kerja dengan batas penyimpanan lokal yang transparan.",
      en: "Students often scatter lecture files, notes, deadlines, and practice quizzes across separate tools. Studora unifies those workflows in a single workspace with clear local-storage boundaries.",
    },
    architecture: {
      id: [
        "Next.js 16 App Router dengan pemisahan layout antara halaman autentikasi dan ruang kerja utama.",
        "Manajemen state lokal berbasis Zustand v5 disertai validasi hidrasi penyimpanan browser.",
        "Komponen antarmuka modular berbasis Radix, CVA, Tailwind CSS v4, dan Recharts untuk grafik progres.",
        "Endpoint minimal /api/chat dan /api/health sebagai batas integrasi Vercel AI SDK v5.",
      ],
      en: [
        "Next.js 16 App Router separating authentication and dashboard layouts via route groups.",
        "Zustand v5 client store with explicit browser storage hydration guards.",
        "Modular UI components built with Radix primitives, CVA, Tailwind CSS v4, and Recharts.",
        "Minimal /api/chat and /api/health route handlers isolating Vercel AI SDK v5 boundaries.",
      ],
    },
    verification: {
      id: [
        "6 suite Playwright menguji state navigasi aktif, modal asisten AI, hidrasi storage, palet aksen, dan tata letak responsif.",
        "Audit aksesibilitas otomatis menggunakan @axe-core/playwright tanpa pelanggaran serius.",
        "Typecheck ketat (tsc --noEmit) berjalan otomatis melalui workflow frontend-ci.yml.",
      ],
      en: [
        "6 Playwright specs verify active navigation states, assistant modal behavior, storage hydration, accent palettes, and responsive grids.",
        "Automated @axe-core/playwright checks validate contrast, landmarks, and keyboard focus across breakpoints.",
        "Strict TypeScript checking (tsc --noEmit) runs in CI via frontend-ci.yml.",
      ],
    },
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind v4",
      "Zustand",
      "Framer Motion",
      "Recharts",
      "Playwright",
    ],
  },
  {
    index: "02",
    slug: "ytrvx-module",
    title: "YTRVX Module",
    category: "systems",
    context: "personal",
    year: "2026",
    featured: true,
    repoUrl: "https://github.com/nauraafii/ytrvx-module",
    releaseUrl: "https://github.com/nauraafii/ytrvx-module/releases/latest",
    media: {
      type: "spec",
      kind: "pipeline",
      label: "ytrvx-module / release gate",
      badge: "CI verified",
      rows: [
        { key: "config.toml", value: "patches v2.7.0 · cli v2.8.0" },
        { key: "check_build.py", value: "6 expected APK & ZIP outputs", highlight: true },
        { key: "unittest", value: "8 offline regression tests" },
        { key: "SHA256SUMS.txt", value: "all-or-nothing publication" },
      ],
    },
    role: {
      id: "Automasi Build, Validasi & Dokumentasi",
      en: "Build Automation, Validation & Docs",
    },
    summary: {
      id: "Pipeline build Android berbasis j-hc/revanced-magisk-module dengan versi Morphe terkunci dan workflow SHA-pinned.",
      en: "Hardened Android build pipeline forked from j-hc/revanced-magisk-module with pinned Morphe releases and Python checks.",
    },
    archiveLine: {
      id: "Automasi build APK dan modul Magisk/KernelSU dengan validasi rilis ketat.",
      en: "Automated APK and Magisk/KernelSU module builder with strict all-or-nothing release checks.",
    },
    outcomes: {
      id: [
        "Gerbang rilis all-or-nothing menolak publikasi parsial jika satu target gagal",
        "8 unit test Python stdlib tanpa dependensi eksternal memvalidasi konfigurasi dan arsip",
        "Seluruh aksi pihak ketiga GitHub Actions di-pin ke commit SHA penuh dengan opsi dry_run",
      ],
      en: [
        "All-or-nothing release gate halts publication if any target download or build fails",
        "8 dependency-free Python unit tests guard config rules, archive integrity, and stale files",
        "Third-party GitHub Actions pinned to full commit SHAs with dry_run validation mode",
      ],
    },
    problem: {
      id: "Referensi upstream yang terus berubah dan kegagalan mirror sementara sering memicu rilis setengah jadi. YTRVX mengunci versi stabil dan memverifikasi kelengkapan setiap artefak sebelum rilis dibuat.",
      en: "Moving upstream tags and transient mirror errors can produce partial or broken releases. YTRVX pins reviewed versions and checks every expected artifact before publishing.",
    },
    architecture: {
      id: [
        "Konfigurasi tunggal di config.toml mengunci patches-version, cli-version, target versi aplikasi stabil, dan excluded-patches.",
        "Validator Python stdlib (scripts/check_build.py) memastikan skema valid dan tepat 6 output APK/ZIP terbentuk bersih.",
        "Tiga workflow terpisah (check.yml, build.yml, ci.yml) dengan runner ubuntu-24.04, opsi dry_run, dan pembuatan SHA256SUMS.txt otomatis.",
        "Pembersihan file sementara saat unduhan gagal agar mirror cadangan dapat mencoba ulang tanpa macet.",
      ],
      en: [
        "Centralized config.toml pins patches-version, cli-version, stable app targets, and excluded-patches.",
        "Standard-library Python validator (scripts/check_build.py) enforces schema constraints and verifies all 6 expected APK/ZIP files.",
        "Dedicated check.yml, build.yml, and ci.yml workflows on ubuntu-24.04 with dry_run support and automated SHA256SUMS.txt generation.",
        "Failed temporary downloads are cleaned immediately so fallback APK mirrors retry cleanly.",
      ],
    },
    verification: {
      id: [
        "8 unit test Python memeriksa penolakan rilis parsial, file HTML rusak, skema tidak valid, dan file sisa build lama.",
        "Skrip scripts/check_downloads.sh menguji skenario kegagalan jaringan dan parsing argumen patch.",
        "Pemeriksaan sintaks bash -n dan runtime Java 21 berjalan otomatis di workflow Check builder pada tiap push dan PR.",
      ],
      en: [
        "8 Python unit tests assert rejection of partial builds, invalid HTML downloads, malformed configs, and stale output files.",
        "scripts/check_downloads.sh exercises download failure cleanup and multi-word patch exclusion parsing.",
        "bash -n syntax checks and Java 21 runtime verification execute on every push and pull request.",
      ],
    },
    stack: ["Bash", "Python", "GitHub Actions", "TOML", "Morphe CLI"],
  },
  {
    index: "03",
    slug: "softdev-store",
    title: "Softdev Store",
    category: "web",
    context: "ukm",
    year: "2026",
    featured: false,
    repoUrl: "https://github.com/nauraafii/softdev-store",
    media: {
      type: "spec",
      kind: "architecture",
      label: "softdev-store / storefront",
      badge: "Base UI v1.8",
      rows: [
        { key: "Primitives", value: "@base-ui/react + shadcn v4" },
        { key: "Payload guard", value: "id · title · price · URL check", highlight: true },
        { key: "Lifecycle", value: "AbortController fetch cleanup" },
        { key: "Formatting", value: "Intl.NumberFormat (id-ID / IDR)" },
      ],
    },
    role: {
      id: "Starter Storefront & Pola Komponen",
      en: "Storefront Starter & Component Patterns",
    },
    summary: {
      id: "Starter katalog e-commerce Next.js 16 memakai React 19, Tailwind CSS v4, Base UI, dan validasi runtime payload API.",
      en: "Next.js 16 storefront starter built with React 19, Tailwind CSS v4, Base UI primitives, and runtime API payload guards.",
    },
    archiveLine: {
      id: "Storefront Next.js 16 dengan Base UI, CVA, dan validasi payload API sisi klien.",
      en: "Next.js 16 storefront starter with Base UI, CVA variants, and client-side payload guards.",
    },
    outcomes: {
      id: [
        "Adopsi primitif @base-ui/react ^1.8.0 dengan varian CVA dan Tailwind CSS v4",
        "Guard runtime memverifikasi tipe field produk dan menolak ID duplikat sebelum render",
        "Fetch katalog aman memakai AbortController dan format mata uang IDR via Intl.NumberFormat",
      ],
      en: [
        "Adopts @base-ui/react ^1.8.0 primitives paired with CVA button variants and Tailwind CSS v4",
        "Runtime validation guards reject malformed catalog records or duplicate IDs before render",
        "Clean AbortController fetch lifecycle and id-ID IDR currency formatting via Intl.NumberFormat",
      ],
    },
    problem: {
      id: "Latihan terarah untuk membangun fondasi katalog produk dan keranjang yang tangguh terhadap data eksternal tidak konsisten tanpa membebani ukuran bundle.",
      en: "A focused build practicing resilient catalog fetching and cart interactions against untrusted external JSON without heavy runtime dependencies.",
    },
    architecture: {
      id: [
        "Memakai @base-ui/react ^1.8.0, konfigurasi shadcn v4, dan class-variance-authority untuk komponen kontrol konsisten.",
        "Pengambilan data DummyJSON dibungkus AbortController agar permintaan batal bersih saat komponen unmount.",
        "Pemeriksaan runtime terhadap id integer positif, title, category, price numerik, dan URL thumbnail valid.",
        "Format rupiah konsisten melalui Intl.NumberFormat serta ikon Lucide seragam.",
      ],
      en: [
        "Combines @base-ui/react ^1.8.0, shadcn v4 setup, and class-variance-authority for predictable UI primitives.",
        "Wraps DummyJSON product fetches in AbortController to prevent stale updates on unmount.",
        "Explicit runtime checks validate positive integer IDs, titles, categories, finite prices, and HTTP(S) thumbnail URLs.",
        "Formats IDR prices via Intl.NumberFormat with consistent Lucide icons.",
      ],
    },
    verification: {
      id: [
        "ESLint 9 dengan eslint-config-next 16.3.5 memvalidasi aturan React dan Next.js.",
        "Validasi runtime secara otomatis memicu state error aman saat payload API tidak memenuhi kontrak.",
      ],
      en: [
        "ESLint 9 with eslint-config-next 16.3.5 checks React and Next.js best practices.",
        "Runtime payload checks transition cleanly to a retryable error state when API schemas drift.",
      ],
    },
    stack: ["Next.js 16", "React 19", "Base UI", "Tailwind v4", "CVA", "Lucide"],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getAdjacentProjects(slug: string): {
  previous: Project | null;
  next: Project | null;
} {
  const idx = projects.findIndex((project) => project.slug === slug);
  if (idx === -1) return { previous: null, next: null };
  return {
    previous: idx > 0 ? projects[idx - 1] : null,
    next: idx < projects.length - 1 ? projects[idx + 1] : null,
  };
}
