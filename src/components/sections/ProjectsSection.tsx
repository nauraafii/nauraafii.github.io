"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, m } from "framer-motion";
import { ArrowRight, ArrowUpRight, RotateCcw } from "lucide-react";
import { usePreferences } from "@/components/providers/AppProviders";
import {
  EDITORIAL_EASE,
  Reveal,
} from "@/components/motion/MotionPrimitives";
import { Button } from "@/components/ui/button";
import { TabsList, TabsRoot, TabsTab } from "@/components/ui/tabs";
import { ProjectVisualPreview } from "@/components/sections/ProjectPreviews";
import { ProjectDetailDialog } from "@/components/sections/ProjectDetailDialog";
import {
  projects,
  type Project,
  type ProjectCategory,
  type ProjectContext,
} from "@/data/projects";
import { cn } from "@/lib/utils";

type DomainFilter = "all" | ProjectCategory;
type OriginFilter = "all" | ProjectContext;

interface ProjectsSectionProps {
  selectedProject: Project | null;
  dialogOpen: boolean;
  onSelectProject: (project: Project) => void;
  onDialogOpenChange: (open: boolean) => void;
}

const DOMAIN_ORDER: ProjectCategory[] = ["web", "systems", "embedded", "other"];
const ORIGIN_ORDER: ProjectContext[] = ["coursework", "personal", "ukm"];

export function ProjectsSection({
  selectedProject,
  dialogOpen,
  onSelectProject,
  onDialogOpenChange,
}: ProjectsSectionProps) {
  const { locale, copy } = usePreferences();
  const [domainFilter, setDomainFilter] = useState<DomainFilter>("all");
  const [originFilter, setOriginFilter] = useState<OriginFilter>("all");
  const [hoveredSlug, setHoveredSlug] = useState<string>(projects[0].slug);

  const featuredProjects = useMemo(
    () => projects.filter((project) => project.featured),
    [],
  );

  const activeDomains = useMemo(() => {
    const present = new Set(projects.map((project) => project.category));
    return DOMAIN_ORDER.filter((category) => present.has(category));
  }, []);

  const filteredArchive = useMemo(
    () =>
      projects.filter((project) => {
        const domainOk =
          domainFilter === "all" || project.category === domainFilter;
        const originOk =
          originFilter === "all" || project.context === originFilter;
        return domainOk && originOk;
      }),
    [domainFilter, originFilter],
  );

  const previewProject =
    filteredArchive.find((item) => item.slug === hoveredSlug) ??
    filteredArchive[0] ??
    null;

  const formatOrigin = (project: Project) =>
    project.semester
      ? `${copy.projects.semesterShort} ${project.semester} · ${copy.projects.contexts[project.context]}`
      : copy.projects.contexts[project.context];

  const resetFilters = () => {
    setDomainFilter("all");
    setOriginFilter("all");
  };

  return (
    <section
      id="projects"
      aria-labelledby="selected-work-heading"
      className="scroll-mt-16 border-t border-border py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Tier 1: Selected Work */}
        <Reveal>
          <div className="max-w-2xl">
            <h2
              id="selected-work-heading"
              className="font-serif text-3xl font-normal leading-[1.1] tracking-[-0.025em] text-balance text-fg-primary sm:text-4xl"
            >
              {copy.projects.selectedHeading}
            </h2>
            <p className="mt-3 text-[15px] leading-[1.6] text-pretty text-fg-secondary sm:text-base">
              {copy.projects.selectedSubheading}
            </p>
          </div>
        </Reveal>

        <div className="mt-12 space-y-12 sm:space-y-16">
          {featuredProjects.map((project, idx) => {
            const mediaFirst = idx % 2 === 0;
            return (
              <Reveal key={project.slug} delay={idx * 0.05}>
                <article className="group grid gap-6 border-t border-border pt-8 lg:grid-cols-12 lg:items-center lg:gap-10">
                  <div
                    className={cn(
                      "lg:col-span-7",
                      !mediaFirst && "lg:order-2",
                    )}
                  >
                    <Link
                      href={`/projects/${project.slug}/`}
                      className="block rounded-[16px] border border-border bg-surface p-2 transition-colors duration-150 hover:border-border-strong"
                      aria-label={`${project.title} — ${copy.projects.readCaseStudy}`}
                    >
                      <ProjectVisualPreview
                        project={project}
                        locale={locale}
                        zoomOnHover
                        parallax
                      />
                    </Link>
                  </div>

                  <div
                    className={cn(
                      "flex flex-col lg:col-span-5",
                      !mediaFirst && "lg:order-1",
                    )}
                  >
                    <p className="font-mono text-xs tracking-[0.01em] text-fg-muted tabular-nums">
                      <span className="text-accent-ink">{project.index}</span>
                      {" · "}
                      {copy.projects.categories[project.category]}
                      {" · "}
                      {formatOrigin(project)}
                      {" · "}
                      {project.year}
                    </p>

                    <h3 className="mt-3 font-serif text-2xl font-normal leading-[1.12] tracking-[-0.025em] text-fg-primary sm:text-[1.75rem]">
                      <Link
                        href={`/projects/${project.slug}/`}
                        className="transition-colors duration-150 hover:text-accent-ink"
                      >
                        {project.title}
                      </Link>
                    </h3>

                    <p className="mt-3 text-[15px] leading-[1.6] text-pretty text-fg-secondary">
                      {project.summary[locale]}
                    </p>

                    <ul className="mt-5 space-y-2 border-t border-border pt-4">
                      {project.outcomes[locale].slice(0, 3).map((outcome) => (
                        <li
                          key={outcome}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-fg-secondary"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                          />
                          <span>{outcome}</span>
                        </li>
                      ))}
                    </ul>

                    <p className="mt-5 font-mono text-xs text-fg-muted">
                      {project.stack.slice(0, 3).join(" · ")}
                    </p>

                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <Link
                        href={`/projects/${project.slug}/`}
                        className="group/cta inline-flex min-h-11 items-center gap-2 rounded-[8px] border border-border-strong bg-surface px-4 text-sm font-medium text-fg-primary transition-[color,border-color,background-color,transform] duration-150 hover:border-fg-muted hover:bg-surface-raised active:scale-[0.98]"
                      >
                        <span>{copy.projects.readCaseStudy}</span>
                        <ArrowRight
                          className="h-4 w-4 transition-transform duration-150 group-hover/cta:translate-x-0.5"
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />
                      </Link>

                      <Button
                        variant="ghost"
                        onClick={() => onSelectProject(project)}
                      >
                        {copy.projects.quickInspect}
                      </Button>

                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="group/ext inline-flex min-h-11 items-center gap-1 rounded-[8px] px-2 text-sm text-fg-secondary transition-colors duration-150 hover:text-fg-primary"
                      >
                        <span>{copy.projects.sourceCode}</span>
                        <ArrowUpRight
                          className="h-4 w-4 transition-transform duration-150 group-hover/ext:translate-x-0.5 group-hover/ext:-translate-y-0.5"
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />
                      </a>

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="group/ext inline-flex min-h-11 items-center gap-1 rounded-[8px] px-2 text-sm text-fg-secondary transition-colors duration-150 hover:text-fg-primary"
                        >
                          <span>{copy.projects.liveDemo}</span>
                          <ArrowUpRight
                            className="h-4 w-4 transition-transform duration-150 group-hover/ext:translate-x-0.5 group-hover/ext:-translate-y-0.5"
                            strokeWidth={1.5}
                            aria-hidden="true"
                          />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Tier 2: Scalable Project Archive */}
        <div
          id="archive"
          className="mt-20 border-t border-border-strong pt-14 sm:mt-24 sm:pt-16"
        >
          <Reveal>
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-xl">
                <h2 className="font-serif text-2xl font-normal leading-[1.12] tracking-[-0.025em] text-balance text-fg-primary sm:text-3xl">
                  {copy.projects.archiveHeading}
                </h2>
                <p className="mt-2.5 text-[15px] leading-[1.6] text-pretty text-fg-secondary">
                  {copy.projects.archiveSubheading}
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-end">
                <div className="flex flex-col gap-1.5">
                  <span className="font-mono text-xs text-fg-muted">
                    {copy.projects.domainFilterLabel}
                  </span>
                  <TabsRoot
                    value={domainFilter}
                    onValueChange={(value) =>
                      setDomainFilter(value as DomainFilter)
                    }
                  >
                    <TabsList aria-label={copy.projects.domainFilterLabel}>
                      <TabsTab
                        value="all"
                        active={domainFilter === "all"}
                        layoutId="archive-domain-pill"
                      >
                        {copy.projects.allFilter}
                      </TabsTab>
                      {activeDomains.map((category) => (
                        <TabsTab
                          key={category}
                          value={category}
                          active={domainFilter === category}
                          layoutId="archive-domain-pill"
                        >
                          {copy.projects.categories[category]}
                        </TabsTab>
                      ))}
                    </TabsList>
                  </TabsRoot>
                </div>

                <div className="flex flex-col gap-1.5">
                  <span className="font-mono text-xs text-fg-muted">
                    {copy.projects.originFilterLabel}
                  </span>
                  <TabsRoot
                    value={originFilter}
                    onValueChange={(value) =>
                      setOriginFilter(value as OriginFilter)
                    }
                  >
                    <TabsList aria-label={copy.projects.originFilterLabel}>
                      <TabsTab
                        value="all"
                        active={originFilter === "all"}
                        layoutId="archive-origin-pill"
                      >
                        {copy.projects.allFilter}
                      </TabsTab>
                      {ORIGIN_ORDER.map((origin) => (
                        <TabsTab
                          key={origin}
                          value={origin}
                          active={originFilter === origin}
                          layoutId="archive-origin-pill"
                        >
                          {copy.projects.contexts[origin]}
                        </TabsTab>
                      ))}
                    </TabsList>
                  </TabsRoot>
                </div>
              </div>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-8">
              {filteredArchive.length === 0 ? (
                <div className="rounded-[12px] border border-border bg-surface p-8 text-center">
                  <p className="text-base font-medium text-fg-primary">
                    {copy.projects.emptyTitle}
                  </p>
                  <p className="mt-1.5 text-sm text-fg-secondary">
                    {copy.projects.emptyDescription}
                  </p>
                  <Button
                    variant="secondary"
                    onClick={resetFilters}
                    className="mt-5"
                  >
                    <RotateCcw
                      className="h-4 w-4"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                    <span>{copy.projects.resetFilters}</span>
                  </Button>
                </div>
              ) : (
                <div className="border-b border-border">
                  <AnimatePresence mode="popLayout" initial={false}>
                    {filteredArchive.map((project) => {
                      const isPreviewed = previewProject?.slug === project.slug;
                      return (
                        <m.article
                          key={project.slug}
                          layout
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
                          onMouseEnter={() => setHoveredSlug(project.slug)}
                          onFocus={() => setHoveredSlug(project.slug)}
                          className={cn(
                            "group border-t border-border py-5 transition-colors duration-150",
                            isPreviewed && "bg-surface/60 lg:-mx-3 lg:rounded-[10px] lg:px-3",
                          )}
                        >
                          <div className="grid gap-3 sm:grid-cols-[44px_minmax(0,1fr)_auto] sm:items-start sm:gap-4">
                            <span className="font-mono text-xs text-fg-muted tabular-nums sm:pt-1">
                              {project.index}
                            </span>

                            <div className="min-w-0">
                              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                                <h3 className="text-base font-medium text-fg-primary">
                                  <Link
                                    href={`/projects/${project.slug}/`}
                                    className="transition-colors duration-150 hover:text-accent-ink"
                                  >
                                    {project.title}
                                  </Link>
                                </h3>
                                <span className="font-mono text-xs text-fg-muted tabular-nums">
                                  {formatOrigin(project)} · {project.year}
                                </span>
                              </div>

                              <p className="mt-1.5 text-sm leading-relaxed text-fg-secondary">
                                {project.archiveLine[locale]}
                              </p>

                              <p className="mt-2 font-mono text-xs text-fg-muted">
                                {project.stack.slice(0, 3).join(" · ")}
                              </p>
                            </div>

                            <div className="flex shrink-0 items-center gap-1 pt-1 sm:pt-0">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => onSelectProject(project)}
                                className="min-h-10"
                              >
                                {copy.projects.quickInspect}
                              </Button>
                              <Link
                                href={`/projects/${project.slug}/`}
                                aria-label={`${project.title} — ${copy.projects.readCaseStudy}`}
                                className="group/arr inline-flex h-10 w-10 items-center justify-center rounded-[8px] border border-border bg-bg text-fg-secondary transition-colors duration-150 hover:border-border-strong hover:bg-surface-raised hover:text-fg-primary"
                              >
                                <ArrowRight
                                  className="h-4 w-4 transition-transform duration-150 group-hover/arr:translate-x-0.5"
                                  strokeWidth={1.5}
                                  aria-hidden="true"
                                />
                              </Link>
                            </div>
                          </div>
                        </m.article>
                      );
                    })}
                  </AnimatePresence>
                </div>
              )}
            </div>

            {/* Subtle desktop hover/focus specimen preview */}
            <aside
              aria-label={copy.projects.previewLabel}
              className="hidden lg:sticky lg:top-24 lg:col-span-4 lg:block"
            >
              <div className="rounded-[16px] border border-border bg-surface p-2">
                <AnimatePresence mode="wait">
                  {previewProject ? (
                    <m.div
                      key={previewProject.slug}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                    >
                      <ProjectVisualPreview
                        project={previewProject}
                        locale={locale}
                        compact
                      />
                      <div className="flex items-center justify-between gap-3 px-2 pt-3 pb-1.5">
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium text-fg-primary">
                            {previewProject.title}
                          </p>
                          <p className="font-mono text-xs text-fg-muted tabular-nums">
                            {copy.projects.categories[previewProject.category]}
                          </p>
                        </div>
                        <a
                          href={previewProject.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="group/repo inline-flex min-h-9 shrink-0 items-center gap-1 rounded-[6px] px-2 font-mono text-xs text-fg-secondary transition-colors hover:text-accent-ink"
                        >
                          <span>{copy.projects.sourceCode}</span>
                          <ArrowUpRight
                            className="h-3.5 w-3.5 transition-transform duration-150 group-hover/repo:translate-x-0.5 group-hover/repo:-translate-y-0.5"
                            strokeWidth={1.5}
                            aria-hidden="true"
                          />
                        </a>
                      </div>
                    </m.div>
                  ) : (
                    <m.div
                      key="empty-preview"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex aspect-[16/10] items-center justify-center rounded-[8px] border border-border bg-bg p-4 font-mono text-xs text-fg-muted"
                    >
                      {copy.projects.previewLabel}
                    </m.div>
                  )}
                </AnimatePresence>
              </div>
            </aside>
          </div>
        </div>
      </div>

      <ProjectDetailDialog
        project={selectedProject}
        open={dialogOpen}
        onOpenChange={onDialogOpenChange}
      />
    </section>
  );
}
