"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { usePreferences } from "@/components/providers/AppProviders";
import { profile } from "@/data/profile";

const noopSubscribe = () => () => {};
const BUILD_YEAR = new Date().getFullYear();

export function SiteFooter() {
  const { copy } = usePreferences();
  const currentYear = useSyncExternalStore(
    noopSubscribe,
    () => new Date().getFullYear(),
    () => BUILD_YEAR,
  );

  return (
    <footer className="mt-auto px-[var(--gutter)] pt-24 pb-6 sm:pt-28">
      <div className="flex items-center justify-between gap-4 text-sm font-medium text-muted">
        <span className="tabular-nums">
          © {currentYear}
          <span className="hidden sm:inline"> {profile.name}</span>
        </span>

        <div className="flex items-center gap-5 sm:gap-6">
          <Link
            href="/about/"
            className="hit-expand transition-colors duration-150 hover:text-ink"
          >
            {copy.footer.about}
          </Link>

          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="hit-expand group inline-flex items-center gap-1 transition-colors duration-150 hover:text-ink"
          >
            <span>{copy.footer.github}</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </a>

          <a
            href={profile.portfolioRepoUrl}
            target="_blank"
            rel="noreferrer"
            className="hit-expand group inline-flex items-center gap-1 transition-colors duration-150 hover:text-ink"
          >
            <span>{copy.footer.source}</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </a>

          {profile.socials.map((social) => (
            <a
              key={social.href}
              href={social.href}
              target="_blank"
              rel="noreferrer"
              className="hit-expand group inline-flex items-center gap-1 transition-colors duration-150 hover:text-ink"
            >
              <span>{social.label}</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
