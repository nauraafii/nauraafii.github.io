export type Locale = "id" | "en";

export interface UiCopy {
  nav: {
    projects: string;
    about: string;
    contact: string;
    openMenu: string;
    closeMenu: string;
    switchToLight: string;
    switchToDark: string;
    switchLocale: string;
    primaryLabel: string;
    homeLabel: string;
  };
  hero: {
    eyebrow: string;
    headlineLines: [string, string, string];
    intro: string;
    primaryCta: string;
    secondaryCta: string;
    flagshipLabel: string;
    readCaseStudy: string;
    quickInspect: string;
  };
  projects: {
    selectedHeading: string;
    selectedSubheading: string;
    archiveHeading: string;
    archiveSubheading: string;
    domainFilterLabel: string;
    originFilterLabel: string;
    allFilter: string;
    emptyTitle: string;
    emptyDescription: string;
    resetFilters: string;
    previewLabel: string;
    readCaseStudy: string;
    quickInspect: string;
    sourceCode: string;
    latestRelease: string;
    liveDemo: string;
    semesterShort: string;
    semesterFull: string;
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
    dialog: {
      close: string;
      fullCaseStudy: string;
      tabs: {
        overview: string;
        architecture: string;
        verification: string;
      };
      problemLabel: string;
      outcomesLabel: string;
      stackLabel: string;
      roleLabel: string;
      courseLabel: string;
    };
    caseStudy: {
      backToProjects: string;
      overviewHeading: string;
      problemHeading: string;
      architectureHeading: string;
      verificationHeading: string;
      stackHeading: string;
      previousProject: string;
      nextProject: string;
    };
  };
  about: {
    heading: string;
    subheading: string;
    timelineHeading: string;
  };
  contact: {
    heading: string;
    description: string;
    githubCta: string;
    copyEmail: string;
    emailCopied: string;
  };
  footer: {
    source: string;
  };
}

export const dictionary: Record<Locale, UiCopy> = {
  id: {
    nav: {
      projects: "Proyek",
      about: "Tentang",
      contact: "Kontak",
      openMenu: "Buka menu navigasi",
      closeMenu: "Tutup menu navigasi",
      switchToLight: "Ganti ke mode terang",
      switchToDark: "Ganti ke mode gelap",
      switchLocale: "Pilih bahasa",
      primaryLabel: "Navigasi utama",
      homeLabel: "Kembali ke beranda",
    },
    hero: {
      eyebrow: "Teknik Komputer · PENS",
      headlineLines: [
        "Naufal Abrar Afifi",
        "membangun sistem,",
        "web & proyek kuliah",
      ],
      intro:
        "Mahasiswa Teknik Komputer PENS angkatan 2025. Mengarsipkan karya pribadi, proyek UKM Softdev, dan tugas kuliah di bidang perangkat lunak, automasi, serta sistem komputer.",
      primaryCta: "Jelajahi proyek",
      secondaryCta: "GitHub",
      flagshipLabel: "Sorotan utama",
      readCaseStudy: "Baca studi kasus",
      quickInspect: "Pratinjau cepat",
    },
    projects: {
      selectedHeading: "Karya pilihan",
      selectedSubheading:
        "Proyek utama dengan dokumentasi arsitektur, keputusan teknis, dan verifikasi lengkap.",
      archiveHeading: "Arsip proyek",
      archiveSubheading:
        "Indeks seluruh proyek kuliah, organisasi, dan eksplorasi mandiri yang terus bertambah setiap semester.",
      domainFilterLabel: "Bidang",
      originFilterLabel: "Asal",
      allFilter: "Semua",
      emptyTitle: "Belum ada proyek untuk kombinasi filter ini",
      emptyDescription:
        "Ubah filter bidang atau asal untuk melihat entri lain di arsip.",
      resetFilters: "Reset filter",
      previewLabel: "Pratinjau arsip",
      readCaseStudy: "Studi kasus",
      quickInspect: "Inspeksi cepat",
      sourceCode: "Kode sumber",
      latestRelease: "Rilis terbaru",
      liveDemo: "Demo langsung",
      semesterShort: "Smt",
      semesterFull: "Semester",
      categories: {
        web: "Web & Perangkat Lunak",
        systems: "Sistem & Automasi",
        embedded: "Embedded & Perangkat Keras",
        other: "Lainnya",
      },
      contexts: {
        coursework: "Kuliah",
        ukm: "UKM Softdev",
        personal: "Pribadi",
      },
      dialog: {
        close: "Tutup dialog",
        fullCaseStudy: "Buka halaman penuh",
        tabs: {
          overview: "Ringkasan",
          architecture: "Arsitektur",
          verification: "Verifikasi",
        },
        problemLabel: "Konteks masalah",
        outcomesLabel: "Hasil teknis",
        stackLabel: "Stack teknologi",
        roleLabel: "Peran",
        courseLabel: "Mata kuliah",
      },
      caseStudy: {
        backToProjects: "Kembali ke daftar proyek",
        overviewHeading: "Ringkasan",
        problemHeading: "Konteks masalah",
        architectureHeading: "Arsitektur & keputusan teknis",
        verificationHeading: "Verifikasi & pengujian",
        stackHeading: "Stack & spesifikasi",
        previousProject: "Proyek sebelumnya",
        nextProject: "Proyek berikutnya",
      },
    },
    about: {
      heading: "Fokus teknis",
      subheading:
        "Disiplin utama yang dikerjakan di bangku kuliah Teknik Komputer dan proyek teknis.",
      timelineHeading: "Linimasa",
    },
    contact: {
      heading: "Kontak & repositori",
      description:
        "Seluruh kode sumber, riwayat commit, dan catatan rilis tersedia terbuka di GitHub.",
      githubCta: "Buka GitHub",
      copyEmail: "Salin email",
      emailCopied: "Email disalin",
    },
    footer: {
      source: "Kode sumber situs",
    },
  },
  en: {
    nav: {
      projects: "Projects",
      about: "About",
      contact: "Contact",
      openMenu: "Open navigation menu",
      closeMenu: "Close navigation menu",
      switchToLight: "Switch to light mode",
      switchToDark: "Switch to dark mode",
      switchLocale: "Select language",
      primaryLabel: "Primary navigation",
      homeLabel: "Back to home",
    },
    hero: {
      eyebrow: "Computer Engineering · PENS",
      headlineLines: [
        "Naufal Abrar Afifi",
        "engineering software,",
        "systems & coursework",
      ],
      intro:
        "Computer Engineering student at PENS, class of 2025. An evolving archive of personal builds, UKM Softdev projects, and university work across software, automation, and computer systems.",
      primaryCta: "Explore projects",
      secondaryCta: "GitHub",
      flagshipLabel: "Featured work",
      readCaseStudy: "Read case study",
      quickInspect: "Quick inspect",
    },
    projects: {
      selectedHeading: "Selected work",
      selectedSubheading:
        "Curated projects documented through architecture decisions, trade-offs, and verification checks.",
      archiveHeading: "Project archive",
      archiveSubheading:
        "Filterable index of coursework, organization, and personal engineering builds across semesters.",
      domainFilterLabel: "Domain",
      originFilterLabel: "Origin",
      allFilter: "All",
      emptyTitle: "No projects match this filter combination",
      emptyDescription:
        "Adjust the domain or origin filter to browse other entries in the archive.",
      resetFilters: "Reset filters",
      previewLabel: "Archive specimen",
      readCaseStudy: "Case study",
      quickInspect: "Quick inspect",
      sourceCode: "Source",
      latestRelease: "Release",
      liveDemo: "Live demo",
      semesterShort: "Smt",
      semesterFull: "Semester",
      categories: {
        web: "Web & Software",
        systems: "Systems & Automation",
        embedded: "Embedded & Hardware",
        other: "Other",
      },
      contexts: {
        coursework: "Coursework",
        ukm: "UKM Softdev",
        personal: "Personal",
      },
      dialog: {
        close: "Close dialog",
        fullCaseStudy: "Open full case study",
        tabs: {
          overview: "Overview",
          architecture: "Architecture",
          verification: "Verification",
        },
        problemLabel: "Problem context",
        outcomesLabel: "Key outcomes",
        stackLabel: "Technology stack",
        roleLabel: "Scope",
        courseLabel: "Course",
      },
      caseStudy: {
        backToProjects: "Back to projects",
        overviewHeading: "Overview",
        problemHeading: "Problem context",
        architectureHeading: "Architecture & technical decisions",
        verificationHeading: "Verification & quality checks",
        stackHeading: "Stack & specifications",
        previousProject: "Previous project",
        nextProject: "Next project",
      },
    },
    about: {
      heading: "Technical focus",
      subheading:
        "Core engineering areas practiced across Computer Engineering coursework and independent builds.",
      timelineHeading: "Timeline",
    },
    contact: {
      heading: "Contact & source",
      description:
        "All source code, commit history, and release verification logs are published openly on GitHub.",
      githubCta: "Open GitHub",
      copyEmail: "Copy email",
      emailCopied: "Email copied",
    },
    footer: {
      source: "Site source",
    },
  },
};
