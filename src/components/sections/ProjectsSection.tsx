"use client";

import { useMemo, useState, type CSSProperties } from "react";
import Link from "next/link";
import { AnimatePresence, m } from "framer-motion";
import { usePreferences } from "@/components/providers/AppProviders";
import { EASE } from "@/components/motion/MotionPrimitives";
import {
  CursorPill,
  type CursorPillState,
} from "@/components/motion/CursorPill";
import { ProjectVisualPreview } from "@/components/sections/ProjectPreviews";
import {
  projects,
  type Project,
  type ProjectCategory,
} from "@/data/projects";
import { cn } from "@/lib/utils";

type DomainFilter = "all" | ProjectCategory;

const CORE_DOMAINS: ProjectCategory[] = ["web", "embedded", "systems"];

export function ProjectsSection() {
  const { locale, copy } = usePreferences();
  const [domainFilter, setDomainFilter] = useState<DomainFilter>("all");
  const [hovered, setHovered] = useState<CursorPillState | null>(null);

  const activeDomains = useMemo(() => {
    const hasOther = projects.some((project) => project.category === "other");
    return hasOther ? [...CORE_DOMAINS, "other" as const] : CORE_DOMAINS;
  }, []);

  const filtered = useMemo(
    () =>
      domainFilter === "all"
        ? projects
        : projects.filter((project) => project.category === domainFilter),
    [domainFilter],
  );

  const formatOrigin = (project: Project) =>
    project.semester
      ? `${copy.projects.semesterShort} ${project.semester} · ${copy.projects.contexts[project.context]}`
      : copy.projects.contexts[project.context];

  const countLabel =
    filtered.length === 1
      ? `${filtered.length} ${copy.projects.countSingular}`
      : `${filtered.length} ${copy.projects.countPlural}`;

  return (
    <section
      id="projects"
      aria-label={copy.projects.filterLabel}
      className="mt-12 px-[var(--gutter)] sm:mt-16"
    >
      <div
        style={{ "--delay": "150ms" } as CSSProperties}
        className="rise sticky top-0 z-20 -mx-[var(--gutter)] flex items-center justify-between gap-4 bg-bg/92 px-[var(--gutter)] py-5 backdrop-blur-sm"
      >
        <div
          role="tablist"
          aria-label={copy.projects.filterLabel}
          className="flex flex-wrap items-center gap-4 font-mono text-sm font-medium sm:gap-5"
        >
          {(["all", ...activeDomains] as DomainFilter[]).map((value) => {
            const active = domainFilter === value;
            const label =
              value === "all"
                ? copy.projects.allFilter
                : copy.projects.categories[value];
            return (
              <button
                key={value}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setDomainFilter(value)}
                className={cn(
                  "hit-expand relative cursor-pointer pb-1 transition-colors duration-150",
                  active ? "text-ink" : "text-muted hover:text-ink",
                )}
              >
                <span className="text-subtle">[</span>
                <span className="px-0.5">{label}</span>
                <span className="text-subtle">]</span>
                {active && (
                  <m.span
                    layoutId="work-tab-bar"
                    transition={{ duration: 0.24, ease: EASE }}
                    className="absolute right-0 bottom-0 left-0 h-[1.5px] bg-ink"
                  />
                )}
              </button>
            );
          })}
        </div>

        <span className="hidden font-mono text-xs text-subtle tabular-nums sm:inline">
          {countLabel}
        </span>
      </div>

      <div role="tabpanel">
        {filtered.length === 0 ? (
          <m.div
            key={`empty-${domainFilter}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="rounded-[12px] bg-tile px-6 py-14 sm:px-10 sm:py-16"
          >
            <p className="font-mono text-xs text-subtle tabular-nums">[ 00 ]</p>
            <p className="mt-3 text-base font-medium text-ink">
              {copy.projects.emptyHeading}
            </p>
            <p className="mt-1.5 max-w-[52ch] text-sm leading-[1.6] text-muted">
              {copy.projects.emptyDescription}
            </p>
            <button
              type="button"
              onClick={() => setDomainFilter("all")}
              className="hit-expand mt-5 inline-flex cursor-pointer items-center font-mono text-sm font-medium text-ink transition-opacity duration-150 hover:opacity-70"
            >
              <span className="text-subtle">[</span>
              <span className="px-1">{copy.projects.resetFilter}</span>
              <span className="text-subtle">]</span>
            </button>
          </m.div>
        ) : (
          <ul className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <AnimatePresence mode="popLayout" initial={false}>
              {filtered.map((project, idx) => {
                const isWide =
                  Boolean(project.wide) ||
                  filtered.length === 1 ||
                  (filtered.length >= 3 &&
                    filtered.length % 2 === 1 &&
                    idx === filtered.length - 1);

                return (
                  <m.li
                    key={project.slug}
                    layout
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{
                      duration: 0.4,
                      delay: Math.min(idx, 3) * 0.05,
                      ease: EASE,
                    }}
                    className={cn(
                      "min-w-0",
                      isWide && "md:col-span-2",
                    )}
                  >
                    <Link
                      href={`/projects/${project.slug}/`}
                      onPointerEnter={(event) => {
                        if (
                          event.pointerType === "mouse" ||
                          event.pointerType === "pen"
                        ) {
                          setHovered({
                            label: project.title,
                            color: project.accentColor,
                          });
                        }
                      }}
                      onPointerLeave={() => setHovered(null)}
                      onFocus={() => setHovered(null)}
                      className={cn(
                        "group relative flex w-full flex-col justify-between overflow-hidden rounded-[12px] bg-tile p-4 transition-transform duration-300 ease-[var(--ease)] hover:scale-[0.985] active:scale-[0.97] sm:p-8",
                        isWide
                          ? "min-h-[280px] sm:aspect-[4/3] md:aspect-[16/9]"
                          : "min-h-[280px] sm:aspect-[4/3]",
                      )}
                    >
                      <div className="flex flex-1 items-center justify-center">
                        <div
                          style={{
                            viewTransitionName: `media-${project.slug}`,
                          }}
                          className={cn(
                            "w-full transition-transform duration-500 ease-[var(--ease)] group-hover:scale-[1.015]",
                            isWide ? "max-w-[760px]" : "max-w-[92%]",
                          )}
                        >
                          <ProjectVisualPreview
                            project={project}
                            locale={locale}
                            priority={idx < 2}
                          />
                        </div>
                      </div>

                      <div className="flex items-baseline justify-between gap-4 pt-3 sm:pt-4">
                        <h2 className="truncate text-sm font-medium text-ink">
                          {project.title}
                        </h2>
                        <span className="shrink-0 font-mono text-xs text-muted tabular-nums">
                          {formatOrigin(project)} · {project.year}
                        </span>
                      </div>
                    </Link>
                  </m.li>
                );
              })}
            </AnimatePresence>
          </ul>
        )}
      </div>

      <CursorPill active={hovered} />
    </section>
  );
}
