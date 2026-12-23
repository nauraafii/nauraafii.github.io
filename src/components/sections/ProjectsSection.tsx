"use client";

import { useMemo, useState } from "react";
import { m } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { usePreferences } from "@/components/providers/AppProviders";
import { PORTFOLIO_EASE, Reveal } from "@/components/layout/Reveal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TabsList, TabsRoot, TabsTab } from "@/components/ui/tabs";
import { ProjectVisualPreview } from "@/components/sections/ProjectPreviews";
import { ProjectDetailDialog } from "@/components/sections/ProjectDetailDialog";
import { projects, type Project, type ProjectCategory } from "@/data/projects";
import { cn } from "@/lib/utils";

type FilterValue = "all" | ProjectCategory;

interface ProjectsSectionProps {
  selectedProject: Project | null;
  dialogOpen: boolean;
  onSelectProject: (project: Project) => void;
  onDialogOpenChange: (open: boolean) => void;
}

export function ProjectsSection({
  selectedProject,
  dialogOpen,
  onSelectProject,
  onDialogOpenChange,
}: ProjectsSectionProps) {
  const { locale, copy } = usePreferences();
  const [filter, setFilter] = useState<FilterValue>("all");

  const availableCategories = useMemo(() => {
    const order: ProjectCategory[] = ["web", "systems", "embedded", "other"];
    const present = new Set(projects.map((project) => project.category));
    return order.filter((category) => present.has(category));
  }, []);

  const filtered =
    filter === "all"
      ? projects
      : projects.filter((project) => project.category === filter);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-20 border-t border-border py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <h2
                id="projects-heading"
                className="text-2xl font-medium tracking-[-0.02em] text-fg-primary sm:text-3xl"
              >
                {copy.projects.heading}
              </h2>
              <p className="mt-3 text-fg-secondary">
                {copy.projects.subheading}
              </p>
            </div>

            <TabsRoot
              value={filter}
              onValueChange={(value) => setFilter(value as FilterValue)}
            >
              <TabsList aria-label={copy.projects.heading}>
                <TabsTab
                  value="all"
                  active={filter === "all"}
                  layoutId="projects-filter-pill"
                >
                  {copy.projects.filters.all}
                </TabsTab>
                {availableCategories.map((category) => (
                  <TabsTab
                    key={category}
                    value={category}
                    active={filter === category}
                    layoutId="projects-filter-pill"
                  >
                    {copy.projects.categories[category]}
                  </TabsTab>
                ))}
              </TabsList>
            </TabsRoot>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {filtered.map((project, index) => {
            const isFeaturedWide = filter === "all" && project.featured;
            const contextLabel = project.semester
              ? `${copy.projects.semesterPrefix} ${project.semester} · ${copy.projects.contexts[project.context]}`
              : copy.projects.contexts[project.context];

            return (
              <m.article
                key={project.slug}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.32,
                  delay: index * 0.05,
                  ease: PORTFOLIO_EASE,
                }}
                className={cn(
                  "group flex flex-col rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-border-strong sm:p-6",
                  isFeaturedWide &&
                    "md:col-span-2 md:grid md:grid-cols-12 md:items-center md:gap-8",
                )}
              >
                <div className={cn(isFeaturedWide && "md:col-span-7")}>
                  <ProjectVisualPreview project={project} locale={locale} />
                </div>

                <div
                  className={cn(
                    "mt-5 flex flex-1 flex-col",
                    isFeaturedWide && "md:col-span-5 md:mt-0",
                  )}
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge>{copy.projects.categories[project.category]}</Badge>
                    <Badge>{contextLabel}</Badge>
                    <Badge>{project.year}</Badge>
                    {isFeaturedWide && (
                      <span className="font-mono text-xs text-accent-ink">
                        {copy.projects.featuredLabel}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3 text-xl font-medium tracking-[-0.02em] text-fg-primary">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-fg-secondary">
                    {project.summary[locale]}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.highlights[locale].map((item) => (
                      <Badge key={item} className="bg-bg">
                        {item}
                      </Badge>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3 pt-1">
                    <Button
                      variant="secondary"
                      onClick={() => onSelectProject(project)}
                    >
                      <span>{copy.projects.inspect}</span>
                      <ArrowRight
                        className="h-4 w-4"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    </Button>

                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-11 items-center gap-1.5 rounded-[10px] px-2 text-sm text-fg-secondary transition-colors hover:text-fg-primary"
                    >
                      <span>{copy.projects.sourceCode}</span>
                      <ArrowUpRight
                        className="h-4 w-4"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </div>
              </m.article>
            );
          })}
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
