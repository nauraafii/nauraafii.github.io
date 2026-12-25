"use client";

import Link from "next/link";
import { m, useReducedMotion } from "framer-motion";
import { ArrowDownRight, ArrowRight, Github } from "lucide-react";
import { usePreferences } from "@/components/providers/AppProviders";
import { EDITORIAL_EASE } from "@/components/motion/MotionPrimitives";
import { Button, buttonVariants } from "@/components/ui/button";
import { ProjectVisualPreview } from "@/components/sections/ProjectPreviews";
import { profile } from "@/data/profile";
import { projects, type Project } from "@/data/projects";

interface HeroSectionProps {
  onInspectProject: (project: Project) => void;
}

export function HeroSection({ onInspectProject }: HeroSectionProps) {
  const { locale, copy } = usePreferences();
  const prefersReducedMotion = useReducedMotion();
  const flagship = projects.find((item) => item.featured) ?? projects[0];

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="flex items-center py-12 sm:py-16 lg:min-h-[calc(100svh-4rem)] lg:py-20"
    >
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:gap-12 lg:px-8">
        <div className="lg:col-span-6">
          <m.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
            className="font-mono text-xs tracking-[0.01em] text-fg-muted tabular-nums"
          >
            {copy.hero.eyebrow}
          </m.p>

          <m.div
            aria-hidden="true"
            initial={prefersReducedMotion ? false : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.48, delay: 0.08, ease: EDITORIAL_EASE }}
            className="mt-4 h-px w-full origin-left bg-border-strong"
          />

          <h1
            id="hero-title"
            className="mt-6 font-serif text-4xl font-normal leading-[1.06] tracking-[-0.028em] text-balance text-fg-primary sm:text-5xl lg:text-[3.35rem]"
          >
            {copy.hero.headlineLines.map((line, index) => (
              <span key={line} className="block overflow-hidden pb-1">
                <m.span
                  className="block"
                  initial={
                    prefersReducedMotion ? false : { y: "105%", opacity: 0.01 }
                  }
                  animate={{ y: "0%", opacity: 1 }}
                  transition={{
                    duration: 0.44,
                    delay: 0.1 + index * 0.06,
                    ease: EDITORIAL_EASE,
                  }}
                >
                  {line}
                  {index < copy.hero.headlineLines.length - 1 ? " " : ""}
                </m.span>
              </span>
            ))}
          </h1>

          <m.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.36, delay: 0.32, ease: EDITORIAL_EASE }}
            className="mt-5 max-w-lg text-[15px] leading-[1.65] text-pretty text-fg-secondary sm:text-base"
          >
            {copy.hero.intro}
          </m.p>

          <m.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.36, delay: 0.4, ease: EDITORIAL_EASE }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a
              href="#projects"
              className={`${buttonVariants({ variant: "primary" })} group`}
            >
              <span>{copy.hero.primaryCta}</span>
              <ArrowDownRight
                className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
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
          </m.div>
        </div>

        <div className="lg:col-span-6">
          <m.figure
            initial={
              prefersReducedMotion
                ? false
                : {
                    opacity: 0,
                    clipPath: "inset(0 0 18% 0 round 16px)",
                    scale: 1.04,
                  }
            }
            animate={{
              opacity: 1,
              clipPath: "inset(0 0 0% 0 round 16px)",
              scale: 1,
            }}
            transition={{ duration: 0.56, delay: 0.14, ease: EDITORIAL_EASE }}
            className="group rounded-[16px] border border-border bg-surface p-2 transition-colors duration-150 hover:border-border-strong"
          >
            <Link
              href={`/projects/${flagship.slug}/`}
              className="block rounded-[8px]"
              aria-label={`${flagship.title} — ${copy.hero.readCaseStudy}`}
            >
              <ProjectVisualPreview
                project={flagship}
                locale={locale}
                priority
                zoomOnHover
              />
            </Link>

            <figcaption className="flex flex-wrap items-center justify-between gap-3 px-2 pt-3 pb-1.5">
              <div className="min-w-0">
                <p className="font-mono text-xs text-fg-muted tabular-nums">
                  {flagship.index} · {copy.hero.flagshipLabel} · {flagship.year}
                </p>
                <p className="mt-0.5 truncate text-sm font-medium text-fg-primary">
                  {flagship.title}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onInspectProject(flagship)}
                  className="min-h-10"
                >
                  {copy.hero.quickInspect}
                </Button>
                <Link
                  href={`/projects/${flagship.slug}/`}
                  className="group/link inline-flex min-h-10 items-center gap-1.5 rounded-[8px] border border-border bg-bg px-3 text-xs font-medium text-fg-primary transition-colors duration-150 hover:border-border-strong hover:bg-surface-raised"
                >
                  <span>{copy.hero.readCaseStudy}</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-150 group-hover/link:translate-x-0.5"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </figcaption>
          </m.figure>
        </div>
      </div>
    </section>
  );
}
