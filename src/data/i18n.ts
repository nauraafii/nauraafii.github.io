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
    };
    featuredLabel: string;
    inspect: string;
    sourceCode: string;
    latestRelease: string;
    semesterPrefix: string;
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
      systems: string;
      embedded: string;
      other: string;
    };
    contexts: {
      coursework: string;
      ukm: string;
      personal: string;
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
    source: string;
  };
}

export const dictionary: Record<Locale, UiCopy> = {
  id: {
    nav: {
      projects: "Proyek",
      focus: "Ruang lingkup",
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
      eyebrow: "Teknik Komputer · PENS (2025)",
      title: "Arsip proyek kuliah dan rekayasa komputer.",
      intro:
        "Saya Naufal Abrar Afifi, mahasiswa Teknik Komputer di PENS angkatan 2025. Situs ini menghimpun proyek perangkat lunak, sistem, automasi, dan mata kuliah dari semester 1 hingga lulus.",
      primaryCta: "Lihat proyek",
      secondaryCta: "GitHub",
      workbenchLabel: "Ringkasan proyek aktif",
      inspectProject: "Lihat detail",
      repository: "Repositori",
      release: "Rilis terbaru",
    },
    projects: {
      heading: "Proyek",
      subheading:
        "Daftar proyek dari kegiatan UKM, eksplorasi personal, dan tugas kuliah Teknik Komputer. Proyek baru ditambahkan secara bertahap setiap semester.",
      filters: {
        all: "Semua",
      },
      featuredLabel: "Proyek utama",
      inspect: "Buka rincian",
      sourceCode: "Kode sumber",
      latestRelease: "Rilis",
      semesterPrefix: "Semester",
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
        roleLabel: "Lingkup kerja",
        yearLabel: "Tahun",
        categoryLabel: "Kategori",
      },
      categories: {
        web: "Web & Aplikasi",
        systems: "Sistem & Automasi",
        embedded: "Embedded & Hardware",
        other: "Rekayasa Lainnya",
      },
      contexts: {
        coursework: "Kuliah",
        ukm: "UKM Softdev",
        personal: "Personal",
      },
    },
    focus: {
      heading: "Ruang lingkup",
      subheading:
        "Bidang yang dipelajari dan dikerjakan selama menempuh studi Teknik Komputer serta kegiatan pendukung.",
      backgroundHeading: "Latar belakang",
    },
    contact: {
      heading: "Terhubung",
      description:
        "Kode sumber, riwayat perubahan, dan catatan pengujian dapat ditelusuri langsung di GitHub.",
      githubCta: "Kunjungi GitHub",
      copyEmail: "Salin email",
      emailCopied: "Email disalin",
      selectedRepos: "Tautan repositori",
    },
    footer: {
      source: "Kode sumber situs",
    },
  },
  en: {
    nav: {
      projects: "Projects",
      focus: "Scope",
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
      eyebrow: "Computer Engineering · PENS (2025)",
      title: "An archive of coursework and computer engineering projects.",
      intro:
        "I am Naufal Abrar Afifi, a Computer Engineering student at PENS (class of 2025). This site collects software, systems, automation, and coursework projects from semester 1 through graduation.",
      primaryCta: "View projects",
      secondaryCta: "GitHub",
      workbenchLabel: "Active project snapshot",
      inspectProject: "Inspect project",
      repository: "Repository",
      release: "Latest release",
    },
    projects: {
      heading: "Projects",
      subheading:
        "Projects across student organizations, personal experiments, and Computer Engineering coursework. New entries are added each semester.",
      filters: {
        all: "All",
      },
      featuredLabel: "Featured",
      inspect: "Inspect details",
      sourceCode: "Source code",
      latestRelease: "Releases",
      semesterPrefix: "Semester",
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
        roleLabel: "Scope",
        yearLabel: "Year",
        categoryLabel: "Category",
      },
      categories: {
        web: "Web & Software",
        systems: "Systems & Automation",
        embedded: "Embedded & Hardware",
        other: "Other Engineering",
      },
      contexts: {
        coursework: "Coursework",
        ukm: "UKM Softdev",
        personal: "Personal",
      },
    },
    focus: {
      heading: "Engineering scope",
      subheading:
        "Domains covered throughout Computer Engineering coursework and supporting technical activities.",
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
      source: "Site source",
    },
  },
};
