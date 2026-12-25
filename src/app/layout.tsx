import type { Metadata } from "next";
import { IBM_Plex_Sans, JetBrains_Mono, Newsreader } from "next/font/google";
import "./globals.css";
import { AppProviders } from "@/components/providers/AppProviders";

const newsreader = Newsreader({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-newsreader",
  display: "swap",
});

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-ibm-plex-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://nauraafii.github.io"),
  title: {
    default: "Naufal Abrar Afifi — Computer Engineering Portfolio",
    template: "%s — Naufal Abrar Afifi",
  },
  description:
    "Engineering portfolio and project archive by Naufal Abrar Afifi (Computer Engineering, PENS, class of 2025), covering software, systems, automation, and university coursework.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "https://nauraafii.github.io/",
    siteName: "Naufal Abrar Afifi",
    title: "Naufal Abrar Afifi — Computer Engineering Portfolio",
    description:
      "Project archive across software, systems, automation, and Computer Engineering coursework at PENS.",
    images: [
      {
        url: "/images/projects/studora-dark.webp",
        width: 1440,
        height: 900,
        alt: "Naufal Abrar Afifi portfolio preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Naufal Abrar Afifi — Computer Engineering Portfolio",
    description:
      "Project archive across software, systems, automation, and Computer Engineering coursework at PENS.",
    images: ["/images/projects/studora-dark.webp"],
  },
};

const themeInitScript = `
(function () {
  try {
    var stored = window.localStorage.getItem("theme");
    var theme = stored === "light" || stored === "dark" ? stored : "dark";
    document.documentElement.dataset.theme = theme;
    var locale = window.localStorage.getItem("locale");
    if (locale === "en" || locale === "id") {
      document.documentElement.lang = locale;
    }
  } catch (e) {
    document.documentElement.dataset.theme = "dark";
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      data-theme="dark"
      className={`${newsreader.variable} ${ibmPlexSans.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen bg-bg text-fg-primary font-sans antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-[8px] focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-accent-fg"
        >
          Skip to content
        </a>
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
