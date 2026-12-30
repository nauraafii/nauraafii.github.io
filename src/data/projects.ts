import type { Locale } from "./i18n";

export type ProjectCategory = "web" | "systems" | "embedded" | "other";
export type ProjectContext = "coursework" | "ukm" | "personal";

export interface ProjectSpecRow {
  key: string;
  value: string;
  highlight?: boolean;
}

export interface ProjectSlide {
  dark: string;
  light: string;
  width: number;
  height: number;
  caption: Record<Locale, string>;
  alt: Record<Locale, string>;
  fit?: "cover" | "contain";
  bg?: {
    dark: string;
    light: string;
  };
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
      type: "slideshow";
      intervalMs?: number;
      label: string;
      badge: string;
      slides: ProjectSlide[];
    }
  | {
      type: "video";
      src: string;
      poster: string;
      width: number;
      height: number;
      label: string;
      badge: string;
      alt: Record<Locale, string>;
    }
  | {
      type: "spec";
      kind: "pipeline" | "architecture" | "metrics" | "hardware";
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
  wide?: boolean;
  accentColor: string;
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
  verification?: Record<Locale, string[]>;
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
    accentColor: "#b45309",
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
      id: "Prototipe Aplikasi Web",
      en: "Web Application Prototype",
    },
    summary: {
      id: "Ruang belajar web local-first untuk mahasiswa dengan 12 layar dashboard, asisten AI, dan tema gelap/terang.",
      en: "Local-first study workspace for university students spanning 12 dashboard views, AI assistant UI, and dual themes.",
    },
    archiveLine: {
      id: "Workspace belajar mahasiswa dengan 12 layar dashboard dan penyimpanan lokal.",
      en: "Student study workspace with 12 dashboard views and local persistence.",
    },
    outcomes: {
      id: [
        "12 layar kerja terpisah melalui route group App Router (auth) dan (dashboard)",
        "Persistensi state lokal dengan Zustand v5 agar alur belajar jalan tanpa backend penuh",
      ],
      en: [
        "12 workspace screens structured across App Router (auth) and (dashboard) route groups",
        "Client-side persistence with Zustand v5 so study workflows run locally in the browser",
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
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind v4",
      "Zustand",
      "Framer Motion",
      "Recharts",
    ],
  },
  {
    index: "02",
    slug: "phone-audio-bridge",
    title: "Phone Audio Bridge",
    category: "systems",
    context: "personal",
    year: "2026",
    featured: true,
    accentColor: "#b91c1c",
    repoUrl: "https://github.com/nauraafii/phone-audio-bridge",
    releaseUrl: "https://github.com/nauraafii/phone-audio-bridge/releases/latest",
    media: {
      type: "slideshow",
      intervalMs: 3000,
      label: "phone-audio-bridge",
      badge: "v2.3.0",
      slides: [
        {
          dark: "/images/projects/phone-audio-bridge-cli.webp",
          light: "/images/projects/phone-audio-bridge-cli.webp",
          width: 954,
          height: 812,
          fit: "contain",
          bg: {
            dark: "#0b0b0d",
            light: "#0b0b0d",
          },
          caption: {
            id: "Toolbox CLI",
            en: "CLI Toolbox",
          },
          alt: {
            id: "Toolbox terminal phone-audio-bridge v2.3 menampilkan status stream Wi-Fi UDP Opus, telemetri, dan menu interaktif",
            en: "phone-audio-bridge v2.3 terminal toolbox showing Wi-Fi UDP Opus stream status, live telemetry, and interactive menu",
          },
        },
        {
          dark: "/images/projects/phone-audio-bridge-android-dark.webp",
          light: "/images/projects/phone-audio-bridge-android-light.webp",
          width: 540,
          height: 1200,
          fit: "contain",
          bg: {
            dark: "#111113",
            light: "#f5f4f0",
          },
          caption: {
            id: "Aplikasi Android",
            en: "Android App",
          },
          alt: {
            id: "Aplikasi penerima Android Phone Audio Bridge dengan meter stereo L/R, telemetri bitrate/loss/buffer, pilihan mode latensi, dan deteksi LAN",
            en: "Phone Audio Bridge Android receiver showing stereo L/R meter, bitrate/loss/buffer telemetry, latency mode switch, and LAN discovery",
          },
        },
      ],
    },
    role: {
      id: "Streaming Audio Linux ke Android",
      en: "Linux-to-Android Audio Streaming",
    },
    summary: {
      id: "Streaming audio latensi rendah dari Linux PipeWire ke Android lewat Wi-Fi (Opus/UDP dengan PIN) atau USB ADB (PCM/TCP lossless), memakai sender C11 dan APK Java murni ~39 KB.",
      en: "Low-latency Linux PipeWire-to-Android audio streaming over Wi-Fi (PIN-authenticated Opus/UDP) or USB ADB (lossless PCM/TCP), pairing a C11 host sender with a ~39 KB pure-Java APK.",
    },
    archiveLine: {
      id: "Sender PipeWire C11, APK Android Java murni ~39 KB, dan toolbox CLI interaktif.",
      en: "PipeWire C11 sender, ~39 KB pure-Java Android APK, and interactive CLI toolbox.",
    },
    outcomes: {
      id: [
        "Sender PipeWire C11 dengan framing header 16-byte, Opus 96–256 kbps (20 ms) di UDP :19850, beacon LAN di UDP :19851, autentikasi PIN 6 digit constant-time (PAB_DENY saat salah), dan DTX 1,5 dtk ke keepalive 1 Hz",
        "Penerima Android Java murni ~39 KB (tanpa Gradle/AndroidX) dengan meter stereo L/R, profil Low latency (40 ms) / Smooth (80 ms), auto-pause AudioTrack saat senyap, pelepasan WifiLock saat idle, dan auto-mute ACTION_AUDIO_BECOMING_NOISY",
        "Fallback USB ADB lossless (Raw PCM 10 ms via TCP :19850 dengan DEX app_process ~5 KB) serta toolbox CLI phone-audio bermode latar setsid dan konfigurasi chmod 600",
      ],
      en: [
        "C11 PipeWire sender with 16-byte framed headers, Opus 96–256 kbps (20 ms) over UDP :19850, LAN discovery on UDP :19851, 6-digit constant-time PIN auth (PAB_DENY on mismatch), and 1.5 s DTX silence gating to 1 Hz keepalive",
        "~39 KB CLI-built pure-Java Android receiver (zero Gradle/AndroidX) with custom stereo L/R peak meter, Low latency (40 ms) / Smooth (80 ms) profiles, AudioTrack silence auto-pause, WifiLock idle release, and ACTION_AUDIO_BECOMING_NOISY auto-mute",
        "Lossless USB ADB fallback (10 ms Raw PCM over TCP :19850 via ~5 KB app_process DEX) plus interactive phone-audio CLI toolbox with setsid background mode and chmod 600 config",
      ],
    },
    problem: {
      id: "Memakai ponsel Android sebagai speaker nirkabel atau kabel yang stabil bagi desktop Linux PipeWire sering terhambat oleh dependensi aplikasi yang berat, konsumsi baterai saat idle, atau port audio LAN terbuka tanpa autentikasi.",
      en: "Using an Android phone as a reliable wireless or wired speaker for a Linux PipeWire desktop often runs into bloated client dependencies, idle battery drain, or open unauthenticated LAN audio ports.",
    },
    architecture: {
      id: [
        "host/sender.c dan host/protocol.h (C11): pengambilan audio PipeWire dengan header 16-byte, Opus/UDP :19850, beacon penemuan LAN UDP :19851, autentikasi PIN 6 digit constant-time, dan silence gating DTX.",
        "android-app/: APK Java murni ~39 KB hasil build CLI tanpa Gradle/AndroidX berisi AudioBridgeService, StereoMeterView, SegmentedSwitchView, drain burst UDP, pemulihan restart sender, MulticastLock, dan foreground service mediaPlayback.",
        "android/src/com/phoneaudio/Receiver.java: fallback USB ADB lossless menggunakan Raw PCM 10 ms melalui TCP :19850 via app_process DEX (~5 KB).",
        "scripts/phone-audio.sh: toolbox interaktif dengan subperintah wifi, usb, pin, logs, status, stop, doctor, dan install-apk beserta penyimpanan konfigurasi chmod 600.",
      ],
      en: [
        "host/sender.c and host/protocol.h (C11): PipeWire capture with 16-byte framing, Opus/UDP :19850, UDP :19851 LAN discovery beacon, constant-time 6-digit PIN auth, and DTX silence gating.",
        "android-app/: ~39 KB CLI-built pure-Java APK without Gradle/AndroidX featuring AudioBridgeService, StereoMeterView, SegmentedSwitchView, UDP burst drain, sender-restart sequence recovery, MulticastLock, and mediaPlayback foreground service.",
        "android/src/com/phoneaudio/Receiver.java: lossless USB ADB fallback streaming 10 ms Raw PCM over TCP :19850 via a ~5 KB app_process DEX.",
        "scripts/phone-audio.sh: interactive CLI toolbox providing wifi, usb, pin, logs, status, stop, doctor, and install-apk subcommands with chmod 600 config storage.",
      ],
    },
    verification: {
      id: [
        "tests/test_framing.c memverifikasi ukuran header 16-byte serta asersi panjang frame PCM 10 ms dan 20 ms.",
        "tests/test_loopback.py menjalankan test_usb_tcp untuk framing TCP lossless dan test_wifi_udp_opus_pin_and_dtx untuk alur Opus, penolakan PIN salah, dan keepalive DTX.",
      ],
      en: [
        "tests/test_framing.c asserts the 16-byte framed header layout and 10 ms / 20 ms PCM frame sizes.",
        "tests/test_loopback.py exercises test_usb_tcp lossless framing and test_wifi_udp_opus_pin_and_dtx covering Opus streaming, PIN rejection, and DTX keepalive.",
      ],
    },
    stack: [
      "C11",
      "PipeWire",
      "Opus",
      "Java",
      "Android SDK",
      "Bash",
      "ADB",
      "UDP / TCP",
    ],
  },
  {
    index: "03",
    slug: "ytrvx-module",
    title: "YTRVX Module",
    category: "systems",
    context: "personal",
    year: "2026",
    featured: true,
    accentColor: "#0f766e",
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
    index: "04",
    slug: "softdev-store",
    title: "Softdev Store",
    category: "web",
    context: "ukm",
    year: "2026",
    featured: false,
    accentColor: "#1d4ed8",
    repoUrl: "https://github.com/nauraafii/softdev-store",
    media: {
      type: "image",
      src: "/images/projects/softdev-store.webp",
      width: 1440,
      height: 900,
      label: "softdev-store / catalog",
      badge: "Next.js 16",
      alt: {
        id: "Pratinjau katalog Softdev Store dengan pencarian produk, harga IDR, dan keranjang",
        en: "Softdev Store catalog interface showing product grid, search bar, IDR pricing, and cart",
      },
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
  {
    index: "05",
    slug: "youtube-zen-mode",
    title: "YouTube Zen Mode",
    category: "web",
    context: "personal",
    year: "2026",
    featured: false,
    accentColor: "#3f3f46",
    repoUrl: "https://github.com/nauraafii/youtube-zen-mode",
    media: {
      type: "slideshow",
      intervalMs: 3000,
      label: "youtube-zen-mode",
      badge: "v1.1.1",
      slides: [
        {
          dark: "/images/projects/youtube-zen-mode-home-dark.webp",
          light: "/images/projects/youtube-zen-mode-home-light.webp",
          width: 1280,
          height: 720,
          fit: "cover",
          caption: {
            id: "Peluncur Beranda",
            en: "Home Launcher",
          },
          alt: {
            id: "YouTube Zen Mode menampilkan peluncur Focused Viewing bebas umpan algoritmik",
            en: "YouTube Zen Mode showing the Focused Viewing launcher without algorithmic home feeds",
          },
        },
        {
          dark: "/images/projects/youtube-zen-mode-settings-dark.webp",
          light: "/images/projects/youtube-zen-mode-settings-light.webp",
          width: 328,
          height: 418,
          fit: "contain",
          bg: {
            dark: "#0f0f0f",
            light: "#ffffff",
          },
          caption: {
            id: "Menu Pengaturan",
            en: "Settings Menu",
          },
          alt: {
            id: "Menu pengaturan YouTube Zen Mode dengan 6 tombol toggle modul",
            en: "YouTube Zen Mode settings popover with 6 modular toggles",
          },
        },
        {
          dark: "/images/projects/youtube-zen-mode-watch-dark.webp",
          light: "/images/projects/youtube-zen-mode-watch-light.webp",
          width: 1280,
          height: 1180,
          fit: "cover",
          caption: {
            id: "Halaman Tontonan",
            en: "Watch Page",
          },
          alt: {
            id: "Halaman tontonan YouTube Zen Mode dengan pemutar terpusat tanpa rekomendasi sidebar",
            en: "YouTube Zen Mode watch page with centered player and hidden sidebar recommendations",
          },
        },
      ],
    },
    role: {
      id: "Userscript Browser & Arsitektur DOM",
      en: "Browser Userscript & DOM Architecture",
    },
    summary: {
      id: "Userscript Tampermonkey ringan tanpa dependensi untuk tampilan YouTube desktop bebas distraksi algoritmik.",
      en: "Zero-dependency Tampermonkey userscript that removes algorithmic distractions on desktop YouTube without breaking core workflows.",
    },
    archiveLine: {
      id: "Userscript YouTube desktop dengan CSS berbasis atribut, redirect Shorts, dan kontrol Alt+Z.",
      en: "Desktop YouTube userscript with attribute-driven CSS, Shorts redirect, and Alt+Z controls.",
    },
    outcomes: {
      id: [
        "Menyembunyikan Home feed, Shorts, rekomendasi sidebar, end screen, autoplay, dan clutter pencarian tanpa merusak komentar, langganan, playlist, atau transkrip",
        "Mengalihkan /shorts/<id> ke pemutar reguler /watch?v=<id> dengan 6 modul toggle tersimpan di GM_setValue",
        "Patuh terhadap Trusted Types CSP YouTube tanpa innerHTML maupun MutationObserver permanen",
      ],
      en: [
        "Suppresses Home feed, Shorts, sidebar recommendations, end screens, autoplay, and search clutter while preserving comments, subscriptions, playlists, and transcripts",
        "Redirects /shorts/<id> to /watch?v=<id> with 6 modular toggles persisted via GM_setValue",
        "Compliant with YouTube Trusted Types CSP using zero innerHTML sinks and no permanent MutationObserver",
      ],
    },
    problem: {
      id: "YouTube desktop memadati halaman utama, sidebar tontonan, dan hasil pencarian dengan umpan algoritmik serta Shorts yang mengganggu fokus. YouTube Zen Mode menyaring distraksi tersebut sejak document-start sambil mempertahankan komentar, playlist, live chat, dan transkrip.",
      en: "Desktop YouTube crowds the home page, watch sidebar, and search results with algorithmic feeds and Shorts. YouTube Zen Mode strips those distractions at document-start while preserving comments, playlists, live chat, and transcripts.",
    },
    architecture: {
      id: [
        "Berjalan pada @run-at document-start memakai CSS berbasis atribut (html[data-yt-zen='on']) untuk mencegah FOUC dan menghindari overhead MutationObserver permanen.",
        "Menangani transisi SPA YouTube lewat event yt-navigate-*, yt-page-data-updated, popstate, dan window.onurlchange.",
        "Memusatkan pemutar video saat #related disembunyikan hanya ketika panel Playlist, Live Chat, atau Transkrip sedang tidak terbuka.",
        "Menyediakan pintasan Alt+Z (aman di input teks), pil status di sudut kanan bawah, serta sinkronisasi menu Tampermonkey via GM_setValue.",
      ],
      en: [
        "Injects at @run-at document-start with attribute-driven CSS (html[data-yt-zen='on']) to prevent FOUC and avoid permanent MutationObserver overhead.",
        "Tracks YouTube SPA navigation through yt-navigate-*, yt-page-data-updated, popstate, and window.onurlchange.",
        "Centers the video player when hiding #related only if Playlist, Live Chat, and Transcript panels are closed.",
        "Exposes Alt+Z shortcut (ignored inside text inputs), bottom-right status pill, and mirrored Tampermonkey menu persisted via GM_setValue.",
      ],
    },
    verification: {
      id: [
        "9 uji regresi offline via node --test (Node.js 20+) memverifikasi sintaks node --check dan metadata v1.1.0.",
        "Menguji sanitasi konfigurasi tersimpan yang korup, pemulihan DOM null saat document-start, serta keamanan Trusted Types CSP.",
        "Memastikan toggle autoplay pada halaman tontonan dan pengabaian keydown Alt+Z berulang berjalan konsisten.",
      ],
      en: [
        "9 offline regression tests via node --test (Node.js 20+) verify node --check syntax and v1.1.0 metadata.",
        "Validates sanitization of corrupted persisted configs, null DOM recovery at document-start, and Trusted Types CSP safety.",
        "Covers watch-page autoplay disabling even with preceding hidden preview toggles and ignores repeated Alt+Z keydown events.",
      ],
    },
    stack: ["JavaScript", "CSS", "Tampermonkey", "Node Test"],
  },
  {
    index: "06",
    slug: "unified-cpu-tamper",
    title: "Unified CPU Tamer",
    category: "systems",
    context: "personal",
    year: "2026",
    featured: false,
    accentColor: "#15803d",
    repoUrl: "https://github.com/nauraafii/unified-cpu-tamper",
    media: {
      type: "spec",
      kind: "metrics",
      label: "unified-cpu-tamer / scheduler",
      badge: "v1.1.0",
      rows: [
        { key: "YouTube mode", value: "Playback-aware rAF (800 ms window)" },
        { key: "Idle wakeups", value: "0 / sec · 150 ms on-demand watchdog", highlight: true },
        { key: "Web mode", value: "MutationObserver + MessageChannel" },
        { key: "Tests", value: "10 node --test runtime checks" },
      ],
    },
    role: {
      id: "Penjadwalan Timer Browser & Optimasi Runtime",
      en: "Browser Timer Scheduling & Runtime Tuning",
    },
    summary: {
      id: "Userscript Tampermonkey tunggal bebas konflik yang menggabungkan throttling AnimationFrame YouTube dan micro-scheduling timer web.",
      en: "Single collision-free Tampermonkey userscript unifying playback-aware YouTube AnimationFrame throttling and lightweight web timer micro-scheduling.",
    },
    archiveLine: {
      id: "Penjadwal timer dual-mode tanpa idle wakeup untuk menekan beban CPU dan daya browser.",
      en: "Dual-mode browser timer scheduler with zero idle wakeups to lower CPU and power overhead.",
    },
    outcomes: {
      id: [
        "Menggabungkan konsep YouTube CPU Tamer dan Web CPU Tamer karya CY Fung (MIT) ke satu dispatcher tanpa bentrok mutex nzsxclvflluv",
        "Nol idle wakeup per detik berkat watchdog 150 ms on-demand menggantikan setInterval permanen",
        "Membersihkan konteks probe WebGL segera lewat WEBGL_lose_context untuk mencegah kebocoran GPU",
      ],
      en: [
        "Unifies CY Fung's MIT-licensed YouTube CPU Tamer and Web CPU Tamer concepts into one dispatcher sharing the nzsxclvflluv guard",
        "Zero idle wakeups per second via an on-demand 150 ms fallback watchdog instead of a permanent polling interval",
        "Releases the WebGL capability probe context immediately with WEBGL_lose_context to avoid GPU leaks",
      ],
    },
    problem: {
      id: "Menjalankan YouTube CPU Tamer dan Web CPU Tamer secara terpisah memicu konflik mutex di YouTube, sedangkan timer polling permanen tetap membangunkan CPU saat idle. Unified CPU Tamer menyatukan keduanya dalam satu skrip MAIN_WORLD yang bersih dan hemat daya.",
      en: "Running separate YouTube CPU Tamer and Web CPU Tamer scripts causes a mutex collision on YouTube, while permanent polling timers still wake the CPU at idle. Unified CPU Tamer merges both into one clean MAIN_WORLD dispatcher.",
    },
    architecture: {
      id: [
        "Mode YouTube (dengan WebGL): menyelaraskan setTimeout/setInterval ke animation frame hanya saat video aktif (timeupdate dalam 800 ms) disertai watchdog fallback 150 ms on-demand.",
        "Mode Web generik (situs http/https lain): menunda setTimeout, setInterval, dan requestAnimationFrame lewat gerbang giliran MutationObserver + MessageChannel.",
        "Berjalan di MAIN_WORLD (@inject-into page, @sandbox raw) dengan penjaga mutex nzsxclvflluv yang keluar diam-diam jika skrip lama masih aktif.",
        "Selalu memanggil clearTimeout/clearInterval asli, membatalkan handle rAF basi saat watchdog aktif, menjaga strict-mode this === window, dan membersihkan iframe sandbox saat galat.",
      ],
      en: [
        "YouTube mode (with WebGL): aligns frequent setTimeout/setInterval ticks to animation frames only during active playback (timeupdate within 800 ms) backed by a 150 ms on-demand fallback watchdog.",
        "Generic web mode (other http/https sites): defers setTimeout, setInterval, and requestAnimationFrame through a MutationObserver + MessageChannel turn gate.",
        "Runs in MAIN_WORLD (@inject-into page, @sandbox raw) with a shared nzsxclvflluv mutex guard that exits silently if an older copy is active.",
        "Always clears native timer IDs, cancels stale rAF handles on watchdog timeout, preserves strict-mode this === window, and cleans up the sandboxed iframe on SecurityError.",
      ],
    },
    verification: {
      id: [
        "10 uji runtime dan statis via node --test (Node.js 20+) memeriksa sintaks node --check, direktif MAIN_WORLD, dan keamanan Trusted Types.",
        "Memverifikasi propagasi clearTimeout/clearInterval asli, pemeliharaan this === window di strict mode, serta pembatalan handle rawRAF saat watchdog memicu.",
        "Menguji penanganan DocumentTimeline pada currentTime === 0 dan pembersihan kontainer iframe saat SecurityError.",
      ],
      en: [
        "10 runtime and static tests via node --test (Node.js 20+) validate node --check syntax, MAIN_WORLD directives, and Trusted Types safety.",
        "Verifies native clearTimeout/clearInterval propagation, strict-mode this === window preservation, and stale rawRAF cancellation on watchdog timeout.",
        "Covers DocumentTimeline at currentTime === 0 and <noscript><iframe> cleanup on SecurityError.",
      ],
    },
    stack: ["JavaScript", "Web APIs", "Tampermonkey", "Node Test"],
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
