export type Locale = "id" | "en";

export interface UiCopy {
  nav: {
    projects: string;
    focus: string;
    contact: string;
    openMenu: string;
    closeMenu: string;
    toggleTheme: string;
    switchToLight: string;
    switchToDark: string;
    switchLocale: string;
    primaryLabel: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    intro: string;
    primaryCta: string;
    secondaryCta: string;
    workbenchLabel: string;
    inspectProject: string;
    repository: string;
    release: string;
  };
  projects: {
    heading: string;
    subheading: string;
    filters: {
      all: string;
      web: string;
      automation: string;
    };
    featuredLabel: string;
    inspect: string;
    sourceCode: string;
    latestRelease: string;
    dialog: {
      close: string;
      tabs: {
        overview: string;
        architecture: string;
        verification: string;
      };
      problemLabel: string;
      highlightsLabel: string;
      stackLabel: string;
      roleLabel: string;
      yearLabel: string;
      categoryLabel: string;
    };
    categories: {
      web: string;
      automation: string;
    };
  };
  focus: {
    heading: string;
    subheading: string;
    backgroundHeading: string;
  };
  contact: {
    heading: string;
    description: string;
    githubCta: string;
    copyEmail: string;
    emailCopied: string;
    selectedRepos: string;
  };
  footer: {
    builtWith: string;
    source: string;
  };
}

export const dictionary: Record<Locale, UiCopy> = {
  id: {
    nav: {
      projects: "Proyek",
      focus: "Fokus",
      contact: "Kontak",
      openMenu: "Buka menu navigasi",
      closeMenu: "Tutup menu navigasi",
      toggleTheme: "Ubah tema",
      switchToLight: "Ganti ke mode terang",
      switchToDark: "Ganti ke mode gelap",
      switchLocale: "Ganti bahasa",
      primaryLabel: "Navigasi utama",
    },
    hero: {
      eyebrow: "Teknik Komputer · PENS",
      title: "Membangun antarmuka web dan alur build yang terukur.",
      intro:
        "Saya Naufal Abrar Afifi. Halaman ini merangkum proyek frontend, automasi rilis Android, dan eksperimen UI yang saya kerjakan di kuliah maupun UKM Softdev.",
      primaryCta: "Lihat proyek",
      secondaryCta: "GitHub",
      workbenchLabel: "Ringkasan proyek aktif",
      inspectProject: "Lihat detail",
      repository: "Repositori",
      release: "Rilis terbaru",
    },
    projects: {
      heading: "Proyek pilihan",
      subheading:
        "Tiga proyek utama dengan fokus pada arsitektur komponen, validasi otomatis, dan dokumentasi yang jelas.",
      filters: {
        all: "Semua",
        web: "Web",
        automation: "Automasi",
      },
      featuredLabel: "Proyek utama",
      inspect: "Buka rincian",
      sourceCode: "Kode sumber",
      latestRelease: "Rilis",
      dialog: {
        close: "Tutup dialog",
        tabs: {
          overview: "Ringkasan",
          architecture: "Arsitektur",
          verification: "Verifikasi",
        },
        problemLabel: "Masalah yang diselesaikan",
        highlightsLabel: "Poin teknis",
        stackLabel: "Teknologi",
        roleLabel: "Fokus kerja",
        yearLabel: "Tahun",
        categoryLabel: "Kategori",
      },
      categories: {
        web: "Web",
        automation: "Automasi",
      },
    },
    focus: {
      heading: "Fokus rekayasa",
      subheading:
        "Pendekatan yang saya terapkan saat merancang antarmuka, alur build, dan pengujian otomatis.",
      backgroundHeading: "Latar belakang",
    },
    contact: {
      heading: "Terhubung",
      description:
        "Semua kode sumber, riwayat perubahan, dan catatan pengujian dapat ditelusuri langsung di GitHub.",
      githubCta: "Kunjungi GitHub",
      copyEmail: "Salin email",
      emailCopied: "Email disalin",
      selectedRepos: "Tautan repositori",
    },
    footer: {
      builtWith: "Dibangun dengan Next.js 16, Base UI, Tailwind CSS v4, dan Framer Motion.",
      source: "Kode sumber situs",
    },
  },
  en: {
    nav: {
      projects: "Projects",
      focus: "Focus",
      contact: "Contact",
      openMenu: "Open navigation menu",
      closeMenu: "Close navigation menu",
      toggleTheme: "Toggle theme",
      switchToLight: "Switch to light mode",
      switchToDark: "Switch to dark mode",
      switchLocale: "Switch language",
      primaryLabel: "Primary navigation",
    },
    hero: {
      eyebrow: "Computer Engineering · PENS",
      title: "Building web interfaces and repeatable build workflows.",
      intro:
        "I am Naufal Abrar Afifi. This site documents the frontend work, Android release automation, and UI experiments built during university coursework and UKM Softdev.",
      primaryCta: "View projects",
      secondaryCta: "GitHub",
      workbenchLabel: "Active project snapshot",
      inspectProject: "Inspect project",
      repository: "Repository",
      release: "Latest release",
    },
    projects: {
      heading: "Selected projects",
      subheading:
        "Three core projects focused on component architecture, automated validation, and readable documentation.",
      filters: {
        all: "All",
        web: "Web",
        automation: "Automation",
      },
      featuredLabel: "Featured",
      inspect: "Inspect details",
      sourceCode: "Source code",
      latestRelease: "Releases",
      dialog: {
        close: "Close dialog",
        tabs: {
          overview: "Overview",
          architecture: "Architecture",
          verification: "Verification",
        },
        problemLabel: "Problem addressed",
        highlightsLabel: "Technical highlights",
        stackLabel: "Stack",
        roleLabel: "Focus",
        yearLabel: "Year",
        categoryLabel: "Category",
      },
      categories: {
        web: "Web",
        automation: "Automation",
      },
    },
    focus: {
      heading: "Engineering focus",
      subheading:
        "Practices I apply across interface design, release automation, and automated verification.",
      backgroundHeading: "Background",
    },
    contact: {
      heading: "Get in touch",
      description:
        "Source code, commit history, and verification notes are available directly on GitHub.",
      githubCta: "Visit GitHub",
      copyEmail: "Copy email",
      emailCopied: "Email copied",
      selectedRepos: "Repository links",
    },
    footer: {
      builtWith: "Built with Next.js 16, Base UI, Tailwind CSS v4, and Framer Motion.",
      source: "Site source",
    },
  },
};
