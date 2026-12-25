"use client";

import Link from "next/link";
import { m, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { usePreferences } from "@/components/providers/AppProviders";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { EDITORIAL_EASE, Reveal } from "@/components/motion/MotionPrimitives";
import { buttonVariants } from "@/components/ui/button";
import { ProjectVisualPreview } from "@/components/sections/ProjectPreviews";
import { getAdjacentProjects, type Project } from "@/data/projects";

interface ProjectCaseStudyPageProps {
  project: Project;
}

export function ProjectCaseStudyPage({ project }: ProjectCaseStudyPageProps) {
  const { locale, copy } = usePreferences();
  const prefersReducedMotion = useReducedMotion();
  const { previous, next } = getAdjacentProjects(project.slug);

  const originLabel = project.semester
    ? `${copy.projects.semesterFull} ${project.semester} · ${copy.projects.contexts[project.context]}`
    : copy.projects.contexts[project.context];

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <main id="main-content" className="flex-1 py-12 sm:py-16 lg:py-20">
        <article className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/#projects"
            className="group inline-flex min-h-11 items-center gap-2 rounded-[8px] pr-3 text-sm text-fg-secondary transition-colors duration-150 hover:text-fg-primary"
          >
            <ArrowLeft
              className="h-4 w-4 transition-transform duration-150 group-hover:-translate-x-0.5"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <span>{copy.projects.caseStudy.backToProjects}</span>
          </Link>

          <m.header
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
            className="mt-6 border-b border-border pb-8"
          >
            <p className="font-mono text-xs tracking-[0.01em] text-fg-muted tabular-nums">
              <span className="text-accent-ink">{project.index}</span>
              {" · "}
              {copy.projects.categories[project.category]}
              {" · "}
              {originLabel}
              {" · "}
              {project.year}
            </p>

            <h1 className="mt-3 font-serif text-4xl font-normal leading-[1.08] tracking-[-0.028em] text-balance text-fg-primary sm:text-5xl">
              {project.title}
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-[1.65] text-pretty text-fg-secondary">
              {project.summary[locale]}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className={`${buttonVariants({ variant: "primary" })} group`}
              >
                <span>{copy.projects.sourceCode}</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </a>

              {project.releaseUrl && (
                <a
                  href={project.releaseUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={`${buttonVariants({ variant: "secondary" })} group`}
                >
                  <span>{copy.projects.latestRelease}</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </a>
              )}

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={`${buttonVariants({ variant: "secondary" })} group`}
                >
                  <span>{copy.projects.liveDemo}</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </a>
              )}
            </div>
          </m.header>

          <m.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.44, delay: 0.08, ease: EDITORIAL_EASE }}
            className="mt-8 rounded-[16px] border border-border bg-surface p-2"
          >
            <ProjectVisualPreview
              project={project}
              locale={locale}
              priority
            />
          </m.div>

          <div className="mt-12 grid gap-10 lg:grid-cols-12">
            <div className="space-y-10 lg:col-span-8">
              <Reveal>
                <section aria-labelledby="cs-problem">
                  <h2
                    id="cs-problem"
                    className="font-serif text-2xl font-normal leading-[1.15] tracking-[-0.02em] text-fg-primary"
                  >
                    {copy.projects.caseStudy.problemHeading}
                  </h2>
                  <p className="mt-3 text-[15px] leading-[1.7] text-pretty text-fg-secondary">
                    {project.problem[locale]}
                  </p>
                </section>
              </Reveal>

              <Reveal delay={0.04}>
                <section
                  aria-labelledby="cs-architecture"
                  className="border-t border-border pt-8"
                >
                  <h2
                    id="cs-architecture"
                    className="font-serif text-2xl font-normal leading-[1.15] tracking-[-0.02em] text-fg-primary"
                  >
                    {copy.projects.caseStudy.architectureHeading}
                  </h2>
                  <ul className="mt-4 space-y-3">
                    {project.architecture[locale].map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-3 text-[15px] leading-[1.65] text-fg-secondary"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              </Reveal>

              <Reveal delay={0.06}>
                <section
                  aria-labelledby="cs-verification"
                  className="border-t border-border pt-8"
                >
                  <h2
                    id="cs-verification"
                    className="font-serif text-2xl font-normal leading-[1.15] tracking-[-0.02em] text-fg-primary"
                  >
                    {copy.projects.caseStudy.verificationHeading}
                  </h2>
                  <ul className="mt-4 space-y-3">
                    {project.verification[locale].map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-3 text-[15px] leading-[1.65] text-fg-secondary"
                      >
                        <CheckCircle2
                          className="mt-1 h-4 w-4 shrink-0 text-accent-ink"
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              </Reveal>
            </div>

            <aside className="lg:col-span-4">
              <div className="rounded-[12px] border border-border bg-surface p-5 lg:sticky lg:top-24">
                <h2 className="font-mono text-xs tracking-[0.01em] text-fg-muted">
                  {copy.projects.caseStudy.stackHeading}
                </h2>

                <dl className="mt-4 divide-y divide-border text-sm">
                  <div className="py-3 first:pt-0">
                    <dt className="font-mono text-xs text-fg-muted">
                      {copy.projects.dialog.roleLabel}
                    </dt>
                    <dd className="mt-1 text-fg-primary">
                      {project.role[locale]}
                    </dd>
                  </div>

                  {project.course && (
                    <div className="py-3">
                      <dt className="font-mono text-xs text-fg-muted">
                        {copy.projects.dialog.courseLabel}
                      </dt>
                      <dd className="mt-1 text-fg-primary">
                        {project.course[locale]}
                      </dd>
                    </div>
                  )}

                  <div className="py-3">
                    <dt className="font-mono text-xs text-fg-muted">
                      {copy.projects.dialog.outcomesLabel}
                    </dt>
                    <dd className="mt-2 space-y-2 text-xs leading-relaxed text-fg-secondary">
                      {project.outcomes[locale].map((item) => (
                        <p key={item}>{item}</p>
                      ))}
                    </dd>
                  </div>

                  <div className="py-3 last:pb-0">
                    <dt className="font-mono text-xs text-fg-muted">
                      {copy.projects.dialog.stackLabel}
                    </dt>
                    <dd className="mt-2 font-mono text-xs leading-relaxed text-fg-primary">
                      {project.stack.join(" · ")}
                    </dd>
                  </div>
                </dl>
              </div>
            </aside>
          </div>

          {(previous || next) && (
            <nav
              aria-label="Project pagination"
              className="mt-16 grid gap-4 border-t border-border pt-8 sm:grid-cols-2"
            >
              {previous ? (
                <Link
                  href={`/projects/${previous.slug}/`}
                  className="group flex flex-col rounded-[12px] border border-border bg-surface p-5 transition-colors duration-150 hover:border-border-strong hover:bg-surface-raised"
                >
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-fg-muted">
                    <ArrowLeft
                      className="h-3.5 w-3.5 transition-transform duration-150 group-hover:-translate-x-0.5"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                    <span>{copy.projects.caseStudy.previousProject}</span>
                  </span>
                  <span className="mt-2 font-serif text-xl font-normal text-fg-primary">
                    {previous.title}
                  </span>
                </Link>
              ) : (
                <div />
              )}

              {next ? (
                <Link
                  href={`/projects/${next.slug}/`}
                  className="group flex flex-col items-end rounded-[12px] border border-border bg-surface p-5 text-right transition-colors duration-150 hover:border-border-strong hover:bg-surface-raised"
                >
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-fg-muted">
                    <span>{copy.projects.caseStudy.nextProject}</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </span>
                  <span className="mt-2 font-serif text-xl font-normal text-fg-primary">
                    {next.title}
                  </span>
                </Link>
              ) : (
                <div />
              )}
            </nav>
          )}
        </article>
      </main>

      <SiteFooter />
    </div>
  );
}
