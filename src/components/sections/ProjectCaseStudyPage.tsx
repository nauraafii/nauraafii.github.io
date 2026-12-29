"use client";

import { useState, type CSSProperties } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Copy } from "lucide-react";
import { usePreferences } from "@/components/providers/AppProviders";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { ProjectVisualPreview } from "@/components/sections/ProjectPreviews";
import { getAdjacentProjects, type Project } from "@/data/projects";

interface ProjectCaseStudyPageProps {
  project: Project;
}

export function ProjectCaseStudyPage({ project }: ProjectCaseStudyPageProps) {
  const { locale, copy } = usePreferences();
  const [copied, setCopied] = useState(false);
  const { previous, next } = getAdjacentProjects(project.slug);

  const originLabel = project.semester
    ? `${copy.projects.semesterFull} ${project.semester} · ${copy.projects.contexts[project.context]}`
    : copy.projects.contexts[project.context];

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <main
        id="main-content"
        className="flex-1 px-[var(--gutter)] pt-12 pb-8 sm:pt-20"
      >
        <article className="mx-auto max-w-[960px]">
          <Link
            href="/"
            className="hit-expand group inline-flex items-center gap-1.5 font-mono text-sm font-medium text-muted transition-colors duration-150 hover:text-ink"
          >
            <span className="text-subtle">[</span>
            <ArrowLeft
              className="h-3.5 w-3.5 transition-transform duration-150 group-hover:-translate-x-0.5"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <span>{copy.projects.caseStudy.backToProjects}</span>
            <span className="text-subtle">]</span>
          </Link>

          <header className="rise mt-8">
            <p className="font-mono text-xs text-muted tabular-nums">
              <span className="inline-flex items-center gap-1.5 font-medium text-ink">
                <span
                  aria-hidden="true"
                  style={{ backgroundColor: project.accentColor }}
                  className="h-1.5 w-1.5 rounded-full"
                />
                <span>[ {project.index} ]</span>
              </span>
              {" · "}
              {copy.projects.categories[project.category]}
              {" · "}
              {originLabel}
              {" · "}
              {project.year}
            </p>

            <h1 className="mt-3 text-2xl font-medium leading-[1.2] tracking-[-0.025em] text-ink sm:text-[32px]">
              {project.title}
            </h1>

            <p className="mt-3 max-w-[62ch] text-base leading-[1.6] text-muted">
              {project.summary[locale]}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-5 font-mono text-sm font-medium">
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="hit-expand group inline-flex items-center gap-1 text-link transition-opacity duration-150 hover:opacity-75"
              >
                <span className="text-subtle">[</span>
                <span className="inline-flex items-center gap-1 px-0.5">
                  {copy.projects.sourceCode}
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </span>
                <span className="text-subtle">]</span>
              </a>

              {project.releaseUrl && (
                <a
                  href={project.releaseUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hit-expand group inline-flex items-center gap-1 text-ink transition-opacity duration-150 hover:opacity-70"
                >
                  <span className="text-subtle">[</span>
                  <span className="inline-flex items-center gap-1 px-0.5">
                    {copy.projects.latestRelease}
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </span>
                  <span className="text-subtle">]</span>
                </a>
              )}

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hit-expand group inline-flex items-center gap-1 text-ink transition-opacity duration-150 hover:opacity-70"
                >
                  <span className="text-subtle">[</span>
                  <span className="inline-flex items-center gap-1 px-0.5">
                    {copy.projects.liveDemo}
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </span>
                  <span className="text-subtle">]</span>
                </a>
              )}

              <button
                type="button"
                onClick={handleCopyLink}
                className="hit-expand inline-flex cursor-pointer items-center gap-1 text-muted transition-colors duration-150 hover:text-ink"
              >
                <span className="text-subtle">[</span>
                <span className="inline-flex items-center gap-1 px-0.5">
                  {copied ? (
                    <Check
                      className="h-3.5 w-3.5 text-link"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  ) : (
                    <Copy
                      className="h-3.5 w-3.5"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  )}
                  <span>
                    {copied
                      ? copy.projects.linkCopied
                      : copy.projects.copyLink}
                  </span>
                </span>
                <span className="text-subtle">]</span>
              </button>
            </div>
          </header>

          <div
            style={{ "--delay": "90ms" } as CSSProperties}
            className="rise mt-10 rounded-[16px] bg-tile p-4 sm:p-8"
          >
            <div
              style={{ viewTransitionName: `media-${project.slug}` }}
              className="mx-auto max-w-[820px]"
            >
              <ProjectVisualPreview
                project={project}
                locale={locale}
                priority
                interactive
              />
            </div>
          </div>

          <div className="mt-16 space-y-12">
            <Reveal>
              <section
                aria-labelledby="cs-problem"
                className="grid grid-cols-1 gap-4 border-t border-hairline pt-8 md:grid-cols-[180px_minmax(0,1fr)] md:gap-8"
              >
                <h2
                  id="cs-problem"
                  className="font-mono text-sm font-medium text-ink"
                >
                  <span className="text-subtle">[</span>
                  <span className="px-0.5">
                    {copy.projects.caseStudy.problemHeading}
                  </span>
                  <span className="text-subtle">]</span>
                </h2>
                <div className="max-w-[68ch] space-y-5">
                  <p className="text-base leading-[1.7] text-muted">
                    {project.problem[locale]}
                  </p>
                  <div>
                    <h3 className="font-mono text-xs text-subtle">
                      {copy.projects.caseStudy.outcomesHeading}
                    </h3>
                    <ul className="mt-2.5 space-y-2">
                      {project.outcomes[locale].map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-[15px] leading-[1.6] text-ink"
                        >
                          <span
                            aria-hidden="true"
                            style={{ backgroundColor: project.accentColor }}
                            className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </section>
            </Reveal>

            <Reveal delay={0.04}>
              <section
                aria-labelledby="cs-architecture"
                className="grid grid-cols-1 gap-4 border-t border-hairline pt-8 md:grid-cols-[180px_minmax(0,1fr)] md:gap-8"
              >
                <h2
                  id="cs-architecture"
                  className="font-mono text-sm font-medium text-ink"
                >
                  <span className="text-subtle">[</span>
                  <span className="px-0.5">
                    {copy.projects.caseStudy.architectureHeading}
                  </span>
                  <span className="text-subtle">]</span>
                </h2>
                <ul className="max-w-[68ch] space-y-3">
                  {project.architecture[locale].map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-base leading-[1.65] text-muted"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-hairline-strong"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </Reveal>

            {project.verification && project.verification[locale].length > 0 && (
              <Reveal delay={0.06}>
                <section
                  aria-labelledby="cs-verification"
                  className="grid grid-cols-1 gap-4 border-t border-hairline pt-8 md:grid-cols-[180px_minmax(0,1fr)] md:gap-8"
                >
                  <h2
                    id="cs-verification"
                    className="font-mono text-sm font-medium text-ink"
                  >
                    <span className="text-subtle">[</span>
                    <span className="px-0.5">
                      {copy.projects.caseStudy.verificationHeading}
                    </span>
                    <span className="text-subtle">]</span>
                  </h2>
                  <ul className="max-w-[68ch] space-y-3">
                    {project.verification[locale].map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-3 text-base leading-[1.65] text-muted"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-0.5 shrink-0 font-mono text-sm text-ink"
                        >
                          ✓
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              </Reveal>
            )}

            <Reveal delay={0.08}>
              <section
                aria-labelledby="cs-details"
                className="grid grid-cols-1 gap-4 border-t border-hairline pt-8 md:grid-cols-[180px_minmax(0,1fr)] md:gap-8"
              >
                <h2
                  id="cs-details"
                  className="font-mono text-sm font-medium text-ink"
                >
                  <span className="text-subtle">[</span>
                  <span className="px-0.5">
                    {copy.projects.caseStudy.detailsHeading}
                  </span>
                  <span className="text-subtle">]</span>
                </h2>
                <dl className="grid max-w-[68ch] grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <dt className="font-mono text-xs text-subtle">
                      {copy.projects.caseStudy.roleLabel}
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-ink">
                      {project.role[locale]}
                    </dd>
                  </div>

                  {project.course && (
                    <div>
                      <dt className="font-mono text-xs text-subtle">
                        {copy.projects.caseStudy.courseLabel}
                      </dt>
                      <dd className="mt-1 text-sm font-medium text-ink">
                        {project.course[locale]}
                      </dd>
                    </div>
                  )}

                  <div className="sm:col-span-2">
                    <dt className="font-mono text-xs text-subtle">
                      {copy.projects.caseStudy.stackLabel}
                    </dt>
                    <dd className="mt-1.5 font-mono text-[13px] leading-relaxed text-ink">
                      {project.stack.join(" · ")}
                    </dd>
                  </div>
                </dl>
              </section>
            </Reveal>
          </div>

          {(previous || next) && (
            <nav
              aria-label={copy.projects.caseStudy.paginationLabel}
              className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-hairline pt-8 font-mono text-sm font-medium"
            >
              {previous ? (
                <Link
                  href={`/projects/${previous.slug}/`}
                  className="hit-expand group inline-flex items-center gap-1.5 text-muted transition-colors duration-150 hover:text-ink"
                >
                  <span className="text-subtle">[</span>
                  <ArrowLeft
                    className="h-3.5 w-3.5 transition-transform duration-150 group-hover:-translate-x-0.5"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <span>{previous.title}</span>
                  <span className="text-subtle">]</span>
                </Link>
              ) : (
                <div />
              )}

              {next ? (
                <Link
                  href={`/projects/${next.slug}/`}
                  className="hit-expand group inline-flex items-center gap-1.5 text-muted transition-colors duration-150 hover:text-ink"
                >
                  <span className="text-subtle">[</span>
                  <span>{next.title}</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <span className="text-subtle">]</span>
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
