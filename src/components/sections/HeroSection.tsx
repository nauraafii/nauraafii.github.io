"use client";

import { useSyncExternalStore, type CSSProperties } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { usePreferences } from "@/components/providers/AppProviders";
import { getAge, profile } from "@/data/profile";
import { projects } from "@/data/projects";

const noopSubscribe = () => () => {};
const BUILD_AGE = getAge();
const BUILD_YEAR = new Date().getFullYear();

export function HeroSection() {
  const { copy } = usePreferences();
  const age = useSyncExternalStore(
    noopSubscribe,
    () => getAge(),
    () => BUILD_AGE,
  );
  const currentYear = useSyncExternalStore(
    noopSubscribe,
    () => new Date().getFullYear(),
    () => BUILD_YEAR,
  );
  const projectCount = String(projects.length).padStart(2, "0");

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="px-[var(--gutter)] pt-14 sm:pt-20 lg:pt-[96px]"
    >
      <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end md:gap-12">
        <div className="max-w-[600px]">
          <h1
            id="hero-title"
            className="rise text-[20px] font-medium leading-[1.3] tracking-[-0.025em] text-balance text-ink sm:text-[24px] sm:leading-[1.25]"
          >
            {copy.hero.greeting}
            <span className="ml-2 inline-block align-baseline font-mono text-[0.72em] font-normal tracking-normal text-muted tabular-nums">
              [ {age}y ]
            </span>
            <span className="block">{copy.hero.roleLine}</span>
            <span className="block text-muted">{copy.hero.subLine}</span>
          </h1>

          <p
            style={{ "--delay": "70ms" } as CSSProperties}
            className="rise mt-6 text-sm font-medium text-muted"
          >
            {copy.hero.statusPrefix}
            {" · "}
            <Link
              href="/about/"
              className="hit-expand text-ink underline decoration-hairline-strong underline-offset-4 transition-colors duration-150 hover:decoration-ink"
            >
              {copy.hero.aboutCta}
            </Link>
          </p>

          <div
            style={{ "--delay": "120ms" } as CSSProperties}
            className="rise mt-4 flex flex-wrap items-center gap-4 font-mono text-[13px] font-medium"
          >
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="hit-expand group inline-flex items-center gap-0.5 text-muted transition-colors duration-150 hover:text-ink"
            >
              <span className="text-subtle">[</span>
              <span className="inline-flex items-center gap-1 px-0.5">
                {copy.hero.githubLabel}
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </span>
              <span className="text-subtle">]</span>
            </a>

            {profile.socials.map((social) => (
              <a
                key={social.href}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="hit-expand inline-flex items-center text-muted transition-colors duration-150 hover:text-ink"
              >
                <span className="text-subtle">[</span>
                <span className="px-0.5">{social.label}</span>
                <span className="text-subtle">]</span>
              </a>
            ))}
          </div>
        </div>

        <div
          style={{ "--delay": "100ms" } as CSSProperties}
          className="rise md:text-right"
        >
          <p className="font-mono text-xs text-subtle">{copy.hero.statusLabel}</p>
          <p className="mt-1.5 text-sm font-medium text-ink">
            {profile.location}
          </p>
          <p className="mt-0.5 text-sm text-muted">{copy.hero.focusShort}</p>
          <p className="mt-1 font-mono text-xs text-subtle tabular-nums">
            {projectCount} {copy.hero.archiveCountSuffix} · 2025—{currentYear}
          </p>
        </div>
      </div>
    </section>
  );
}
