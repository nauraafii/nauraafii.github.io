import { PortfolioShell } from "@/components/PortfolioShell";
import { profile } from "@/data/profile";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  alternateName: profile.handle,
  url: profile.siteUrl,
  sameAs: [profile.githubUrl, ...profile.socials.map((s) => s.href)],
  affiliation: {
    "@type": "CollegeOrUniversity",
    name: "Politeknik Elektronika Negeri Surabaya (PENS)",
  },
  description:
    "Computer Engineering student at PENS (class of 2025) building software, systems, automation, and university engineering projects.",
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <PortfolioShell />
    </>
  );
}
