import type { Metadata } from "next";
import { AboutPageContent } from "@/components/sections/AboutPageContent";

export const metadata: Metadata = {
  title: "About",
  description:
    "Background, technical focus, and timeline for Naufal Abrar Afifi (Computer Engineering, PENS, class of 2025).",
  alternates: {
    canonical: "/about/",
  },
};

export default function AboutPage() {
  return <AboutPageContent />;
}
