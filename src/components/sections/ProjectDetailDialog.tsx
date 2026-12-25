"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { usePreferences } from "@/components/providers/AppProviders";
import { buttonVariants } from "@/components/ui/button";
import {
  DialogContent,
  DialogDescription,
  DialogRoot,
  DialogTitle,
} from "@/components/ui/dialog";
import { TabsList, TabsPanel, TabsRoot, TabsTab } from "@/components/ui/tabs";
import { ProjectVisualPreview } from "@/components/sections/ProjectPreviews";
import type { Project } from "@/data/projects";

type DetailTab = "overview" | "architecture" | "verification";

interface ProjectDetailDialogProps {
  project: Project | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ProjectDetailDialog({
  project,
  open,
  onOpenChange,
}: ProjectDetailDialogProps) {
  const { locale, copy } = usePreferences();
  const [tab, setTab] = useState<DetailTab>("overview");

  const handleOpenChange = (nextOpen: boolean) => {
    if (!nextOpen) {
      setTab("overview");
    }
    onOpenChange(nextOpen);
  };

  return (
    <DialogRoot open={open} onOpenChange={handleOpenChange}>
      {project && (
        <DialogContent closeLabel={copy.projects.dialog.close}>
          <div className="p-6 sm:p-8">
            <div className="pr-14">
              <p className="font-mono text-xs tracking-[0.01em] text-fg-muted tabular-nums">
                <span className="text-accent-ink">{project.index}</span>
                {" · "}
                {copy.projects.categories[project.category]}
                {" · "}
                {project.semester
                  ? `${copy.projects.semesterFull} ${project.semester} · ${copy.projects.contexts[project.context]}`
                  : copy.projects.contexts[project.context]}
                {" · "}
                {project.year}
              </p>
              <DialogTitle className="mt-2.5">{project.title}</DialogTitle>
              <DialogDescription className="mt-2">
                {project.summary[locale]}
              </DialogDescription>
            </div>

            <div className="mt-6">
              <ProjectVisualPreview project={project} locale={locale} compact />
            </div>

            <TabsRoot
              value={tab}
              onValueChange={(value) => setTab(value as DetailTab)}
              className="mt-6"
            >
              <TabsList aria-label={project.title}>
                <TabsTab
                  value="overview"
                  active={tab === "overview"}
                  layoutId={`dialog-tab-${project.slug}`}
                >
                  {copy.projects.dialog.tabs.overview}
                </TabsTab>
                <TabsTab
                  value="architecture"
                  active={tab === "architecture"}
                  layoutId={`dialog-tab-${project.slug}`}
                >
                  {copy.projects.dialog.tabs.architecture}
                </TabsTab>
                <TabsTab
                  value="verification"
                  active={tab === "verification"}
                  layoutId={`dialog-tab-${project.slug}`}
                >
                  {copy.projects.dialog.tabs.verification}
                </TabsTab>
              </TabsList>

              <TabsPanel value="overview" className="mt-5 space-y-5">
                <div>
                  <h4 className="text-sm font-medium text-fg-primary">
                    {copy.projects.dialog.problemLabel}
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-fg-secondary">
                    {project.problem[locale]}
                  </p>
                </div>

                <div className="grid gap-4 border-t border-border pt-4 sm:grid-cols-2">
                  <div>
                    <p className="font-mono text-xs text-fg-muted">
                      {copy.projects.dialog.roleLabel}
                    </p>
                    <p className="mt-1 text-sm text-fg-primary">
                      {project.role[locale]}
                    </p>
                    {project.course && (
                      <div className="mt-3">
                        <p className="font-mono text-xs text-fg-muted">
                          {copy.projects.dialog.courseLabel}
                        </p>
                        <p className="mt-1 text-sm text-fg-primary">
                          {project.course[locale]}
                        </p>
                      </div>
                    )}
                  </div>
                  <div>
                    <p className="font-mono text-xs text-fg-muted">
                      {copy.projects.dialog.stackLabel}
                    </p>
                    <p className="mt-1.5 font-mono text-xs leading-relaxed text-fg-secondary">
                      {project.stack.join(" · ")}
                    </p>
                  </div>
                </div>
              </TabsPanel>

              <TabsPanel value="architecture" className="mt-5">
                <ul className="space-y-3">
                  {project.architecture[locale].map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-fg-secondary"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </TabsPanel>

              <TabsPanel value="verification" className="mt-5">
                <ul className="space-y-3">
                  {project.verification[locale].map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-fg-secondary"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-accent-ink"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </TabsPanel>
            </TabsRoot>

            <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-border pt-5">
              <Link
                href={`/projects/${project.slug}/`}
                onClick={() => handleOpenChange(false)}
                className={`${buttonVariants({ variant: "primary" })} group`}
              >
                <span>{copy.projects.dialog.fullCaseStudy}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </Link>

              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className={buttonVariants({ variant: "secondary" })}
              >
                <span>{copy.projects.sourceCode}</span>
                <ArrowUpRight
                  className="h-4 w-4"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </a>

              {project.releaseUrl && (
                <a
                  href={project.releaseUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={buttonVariants({ variant: "ghost" })}
                >
                  <span>{copy.projects.latestRelease}</span>
                  <ArrowUpRight
                    className="h-4 w-4"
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
                  className={buttonVariants({ variant: "ghost" })}
                >
                  <span>{copy.projects.liveDemo}</span>
                  <ArrowUpRight
                    className="h-4 w-4"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </a>
              )}
            </div>
          </div>
        </DialogContent>
      )}
    </DialogRoot>
  );
}
