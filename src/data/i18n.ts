export type Locale = "id" | "en";

export interface UiCopy {
  nav: {
    about: string;
    homeLabel: string;
    primaryLabel: string;
    switchToLight: string;
    switchToDark: string;
    switchLocale: string;
  };
  hero: {
    greeting: string;
    roleLine: string;
    subLine: string;
    statusPrefix: string;
    aboutCta: string;
    statusLabel: string;
    focusShort: string;
    archiveCountSuffix: string;
    githubLabel: string;
  };
  projects: {
    filterLabel: string;
    allFilter: string;
    countSingular: string;
    countPlural: string;
    openProject: string;
    sourceCode: string;
    latestRelease: string;
    liveDemo: string;
    copyLink: string;
    linkCopied: string;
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
    caseStudy: {
      backToProjects: string;
      problemHeading: string;
      outcomesHeading: string;
      architectureHeading: string;
      verificationHeading: string;
      detailsHeading: string;
      roleLabel: string;
      courseLabel: string;
      stackLabel: string;
      previousProject: string;
      nextProject: string;
      paginationLabel: string;
    };
  };
  about: {
    pageTitle: string;
    backHome: string;
    hoverHint: string;
    focusHeading: string;
    timelineHeading: string;
    linksHeading: string;
    copyEmail: string;
    emailCopied: string;
    portfolioSource: string;
  };
  footer: {
    about: string;
    github: string;
    source: string;
  };
}

export const dictionary: Record<Locale, UiCopy> = {
  id: {
    nav: {
      about: "Tentang",
      homeLabel: "nauraafii, beranda",
      primaryLabel: "Navigasi utama",
      switchToLight: "Ganti ke mode terang",
      switchToDark: "Ganti ke mode gelap",
      switchLocale: "Ganti bahasa ke Inggris",
    },
    hero: {
      greeting: "Halo, saya Naufal Abrar Afifi",
      roleLine: "Mahasiswa Teknik Komputer di PENS",
      subLine: "Membangun perangkat lunak, sistem & proyek kuliah",
      statusPrefix: "Sedang menempuh studi Teknik Komputer di PENS",
      aboutCta: "Tentang saya",
      statusLabel: "Lokasi & fokus",
      focusShort: "Perangkat lunak · Sistem · Perangkat keras",
      archiveCountSuffix: "proyek terarsip",
      githubLabel: "GitHub",
    },
    projects: {
      filterLabel: "Filter bidang",
      allFilter: "Semua",
      countSingular: "proyek",
      countPlural: "proyek",
      openProject: "Buka",
      sourceCode: "Kode",
      latestRelease: "Rilis",
      liveDemo: "Demo",
      copyLink: "Salin tautan",
      linkCopied: "Tersalin",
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
        ukm: "UKM",
        personal: "Pribadi",
      },
      caseStudy: {
        backToProjects: "Kembali ke proyek",
        problemHeading: "Masalah",
        outcomesHeading: "Hasil utama",
        architectureHeading: "Arsitektur",
        verificationHeading: "Verifikasi",
        detailsHeading: "Spesifikasi",
        roleLabel: "Lingkup",
        courseLabel: "Mata kuliah",
        stackLabel: "Teknologi",
        previousProject: "Sebelumnya",
        nextProject: "Berikutnya",
        paginationLabel: "Navigasi proyek",
      },
    },
    about: {
      pageTitle: "Tentang",
      backHome: "Kembali ke beranda",
      hoverHint: "Arahkan kursor pada nama proyek untuk pratinjau",
      focusHeading: "Fokus teknis",
      timelineHeading: "Linimasa",
      linksHeading: "Tautan",
      copyEmail: "Salin email",
      emailCopied: "Email disalin",
      portfolioSource: "Kode sumber situs",
    },
    footer: {
      about: "Tentang",
      github: "GitHub",
      source: "Kode sumber",
    },
  },
  en: {
    nav: {
      about: "About",
      homeLabel: "nauraafii, home",
      primaryLabel: "Primary navigation",
      switchToLight: "Switch to light mode",
      switchToDark: "Switch to dark mode",
      switchLocale: "Switch language to Indonesian",
    },
    hero: {
      greeting: "Hi, I’m Naufal Abrar Afifi",
      roleLine: "Computer Engineering student at PENS",
      subLine: "Building software, systems & coursework",
      statusPrefix: "Currently studying Computer Engineering at PENS",
      aboutCta: "About me",
      statusLabel: "Location & focus",
      focusShort: "Software · Systems · Hardware",
      archiveCountSuffix: "archived projects",
      githubLabel: "GitHub",
    },
    projects: {
      filterLabel: "Filter by domain",
      allFilter: "All",
      countSingular: "project",
      countPlural: "projects",
      openProject: "View",
      sourceCode: "Source",
      latestRelease: "Release",
      liveDemo: "Live",
      copyLink: "Copy link",
      linkCopied: "Copied",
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
        ukm: "UKM",
        personal: "Personal",
      },
      caseStudy: {
        backToProjects: "Back to projects",
        problemHeading: "Problem",
        outcomesHeading: "Key outcomes",
        architectureHeading: "Architecture",
        verificationHeading: "Verification",
        detailsHeading: "Details",
        roleLabel: "Scope",
        courseLabel: "Course",
        stackLabel: "Stack",
        previousProject: "Previous",
        nextProject: "Next",
        paginationLabel: "Project navigation",
      },
    },
    about: {
      pageTitle: "About",
      backHome: "Back home",
      hoverHint: "Hover a highlighted project to preview",
      focusHeading: "Technical focus",
      timelineHeading: "Timeline",
      linksHeading: "Links",
      copyEmail: "Copy email",
      emailCopied: "Email copied",
      portfolioSource: "Site source",
    },
    footer: {
      about: "About",
      github: "GitHub",
      source: "Source",
    },
  },
};
