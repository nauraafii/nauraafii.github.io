"use client";

import { useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { ArrowDownRight, ArrowRight, ArrowUpRight, Github } from "lucide-react";
import { usePreferences } from "@/components/providers/AppProviders";
import { PORTFOLIO_EASE } from "@/components/layout/Reveal";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { ProjectVisualPreview } from "@/components/sections/ProjectPreviews";
import { profile } from "@/data/profile";
import { projects, type Project } from "@/data/projects";

interface HeroSectionProps {
  onInspectProject: (project: Project) => void;
}

export function HeroSection({ onInspectProject }: HeroSectionProps) {
  const { locale, copy } = usePreferences();
  const [activeSlug, setActiveSlug] = useState(projects[0].slug);
  const activeProject =
    projects.find((item) => item.slug === activeSlug) ?? projects[0];

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:gap-12 lg:px-8">
        <m.div
          className="lg:col-span-6"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.36, ease: PORTFOLIO_EASE }}
        >
          <p className="inline-flex items-center gap-2 font-mono text-xs text-fg-muted">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-accent"
            />
            <span>{copy.hero.eyebrow}</span>
          </p>

          <h1
            id="hero-title"
            className="mt-4 max-w-[18ch] text-4xl font-medium leading-[1.08] tracking-[-0.03em] text-fg-primary sm:text-5xl"
          >
            {copy.hero.title}
          </h1>

          <p className="mt-5 max-w-lg text-base leading-relaxed text-fg-secondary">
            {copy.hero.intro}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className={buttonVariants({ variant: "primary" })}
            >
              <span>{copy.hero.primaryCta}</span>
              <ArrowDownRight
                className="h-4 w-4"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </a>

            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noreferrer"
              className={buttonVariants({ variant: "secondary" })}
            >
              <Github className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              <span>{copy.hero.secondaryCta}</span>
            </a>
          </div>
        </m.div>

        <m.div
          className="lg:col-span-6"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.42, delay: 0.06, ease: PORTFOLIO_EASE }}
        >
          <div className="rounded-2xl border border-border bg-surface p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
              <span className="font-mono text-xs text-fg-muted">
                {copy.hero.workbenchLabel}
              </span>
              <span className="font-mono text-xs text-fg-muted tabular-nums">
                {activeProject.metaTag}
              </span>
            </div>

            <div
              role="tablist"
              aria-label={copy.hero.workbenchLabel}
              className="grid grid-cols-3 gap-1 rounded-xl border border-border bg-bg p-1"
            >
              {projects.map((item) => {
                const isActive = item.slug === activeProject.slug;
                return (
                  <button
                    key={item.slug}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => setActiveSlug(item.slug)}
                    className="relative min-h-10 cursor-pointer truncate rounded-[8px] px-2 text-xs font-medium transition-colors"
                  >
                    {isActive && (
                      <m.span
                        layoutId="hero-workbench-pill"
                        transition={{ duration: 0.24, ease: PORTFOLIO_EASE }}
                        className="absolute inset-0 rounded-[8px] border border-border-strong bg-surface-raised"
                      />
                    )}
                    <span
                      className={
                        isActive
                          ? "relative z-10 text-fg-primary"
                          : "relative z-10 text-fg-muted hover:text-fg-secondary"
                      }
                    >
                      {item.title.split(" ")[0]}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-4">
              <AnimatePresence mode="wait">
                <m.div
                  key={activeProject.slug}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2, ease: PORTFOLIO_EASE }}
                >
                  <ProjectVisualPreview
                    project={activeProject}
                    locale={locale}
                    compact
                  />

                  <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {activeProject.stack.slice(0, 3).map((tech) => (
                        <Badge key={tech}>{tech}</Badge>
                      ))}
                    </div>

                    <div className="flex items-center gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onInspectProject(activeProject)}
                        className="min-h-10 text-fg-primary"
                      >
                        <span>{copy.hero.inspectProject}</span>
                        <ArrowRight
                          className="h-3.5 w-3.5"
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />
                      </Button>
                      <a
                        href={activeProject.releaseUrl ?? activeProject.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={
                          activeProject.releaseUrl
                            ? copy.hero.release
                            : copy.hero.repository
                        }
                        className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] border border-border bg-bg text-fg-secondary transition-colors hover:border-border-strong hover:text-fg-primary"
                      >
                        <ArrowUpRight
                          className="h-4 w-4"
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />
                      </a>
                    </div>
                  </div>
                </m.div>
              </AnimatePresence>
            </div>
          </div>
        </m.div>
      </div>
    </section>
  );
}
