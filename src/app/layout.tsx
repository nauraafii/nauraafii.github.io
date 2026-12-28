import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AppProviders } from "@/components/providers/AppProviders";

const geistSans = Geist({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-geist-sans",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://nauraafii.github.io"),
  title: {
    default: "Naufal Abrar Afifi — Computer Engineering Portfolio",
    template: "%s — Naufal Abrar Afifi",
  },
  description:
    "Engineering portfolio and project archive by Naufal Abrar Afifi (Computer Engineering, PENS, class of 2025), covering hardware, embedded systems, software, automation, and university coursework.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "https://nauraafii.github.io/",
    siteName: "Naufal Abrar Afifi",
    title: "Naufal Abrar Afifi — Computer Engineering Portfolio",
    description:
      "Project archive across hardware, embedded systems, software, automation, and Computer Engineering coursework at PENS.",
    images: [
      {
        url: "/images/projects/studora-light.webp",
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
      "Project archive across hardware, embedded systems, software, automation, and Computer Engineering coursework at PENS.",
    images: ["/images/projects/studora-light.webp"],
  },
};

const themeInitScript = `
(function () {
  try {
    var stored = window.localStorage.getItem("theme");
    var theme = stored === "dark" || stored === "light" ? stored : "light";
    document.documentElement.dataset.theme = theme;
    var locale = window.localStorage.getItem("locale");
    if (locale === "en" || locale === "id") {
      document.documentElement.lang = locale;
    }
  } catch (e) {
    document.documentElement.dataset.theme = "light";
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
      data-theme="light"
      className={`${geistSans.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen bg-bg text-ink font-sans antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-[6px] focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-bg"
        >
          Skip to content
        </a>
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
