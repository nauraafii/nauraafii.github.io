"use client";

import { useEffect, useState, type CSSProperties } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  m,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { ArrowLeft, ArrowUpRight, Check, Copy } from "lucide-react";
import { usePreferences } from "@/components/providers/AppProviders";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { EASE } from "@/components/motion/MotionPrimitives";
import { ProjectVisualPreview } from "@/components/sections/ProjectPreviews";
import { focusAreas, profile, timelineEntries } from "@/data/profile";
import { getProjectBySlug, type Project } from "@/data/projects";

export function AboutPageContent() {
  const { locale, copy } = usePreferences();
  const prefersReducedMotion = useReducedMotion();
  const [previewProject, setPreviewProject] = useState<Project | null>(null);
  const [copied, setCopied] = useState(false);

  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const rotateX = useSpring(tiltX, { stiffness: 260, damping: 24 });
  const rotateY = useSpring(tiltY, { stiffness: 260, damping: 24 });

  useEffect(() => {
    if (!previewProject) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setPreviewProject(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [previewProject]);

  const handleTriggerMove = (event: React.PointerEvent<HTMLAnchorElement>) => {
    if (prefersReducedMotion || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const nx = (event.clientX - (rect.left + rect.width / 2)) / Math.max(rect.width / 2, 1);
    const ny = (event.clientY - (rect.top + rect.height / 2)) / Math.max(rect.height / 2, 1);
    tiltY.set(Math.max(-1, Math.min(1, nx)) * 6);
    tiltX.set(Math.max(-1, Math.min(1, -ny)) * 6);
  };

  const resetPreview = () => {
    setPreviewProject(null);
    tiltX.set(0);
    tiltY.set(0);
  };

  const handleCopyEmail = async () => {
    if (!profile.email) return;
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const renderProjectLink = (slug: string, label: string) => {
    const project = getProjectBySlug(slug);
    return (
      <Link
        href={`/projects/${slug}/`}
        onPointerEnter={(event) => {
          if (project && event.pointerType === "mouse") {
            setPreviewProject(project);
          }
        }}
        onPointerMove={handleTriggerMove}
        onPointerLeave={resetPreview}
        onBlur={resetPreview}
        className="font-medium text-ink underline decoration-dotted decoration-hairline-strong underline-offset-4 transition-colors duration-150 hover:decoration-ink"
      >
        {label}
      </Link>
    );
  };

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <AnimatePresence>
        {previewProject && (
          <>
            <m.div
              key="about-veil"
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25, ease: EASE }}
              className="pointer-events-none fixed inset-0 z-30 hidden bg-[var(--veil)] backdrop-blur-[5px] md:block"
            />
            <m.div
              key={`about-card-${previewProject.slug}`}
              aria-hidden="true"
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.94, y: 12 }
              }
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.96, y: 8 }
              }
              transition={{ duration: 0.28, ease: EASE }}
              style={{ perspective: 700 }}
              className="pointer-events-none fixed top-1/2 left-1/2 z-40 hidden w-[min(460px,42vw)] -translate-x-1/2 -translate-y-1/2 md:block"
            >
              <m.div
                style={
                  prefersReducedMotion
                    ? undefined
                    : { rotateX, rotateY, rotate: -1.5 }
                }
                className="rounded-[18px] bg-surface p-2 shadow-[var(--card-shadow)]"
              >
                <ProjectVisualPreview
                  project={previewProject}
                  locale={locale}
                  compact
                  className="shadow-none"
                />
                <div className="flex items-baseline justify-between gap-3 px-2 pt-2.5 pb-1">
                  <span className="text-sm font-medium text-ink">
                    {previewProject.title}
                  </span>
                  <span className="font-mono text-xs text-muted tabular-nums">
                    {previewProject.year}
                  </span>
                </div>
              </m.div>
            </m.div>
          </>
        )}
      </AnimatePresence>

      <main
        id="main-content"
        className="flex-1 px-[var(--gutter)] pt-12 sm:pt-20"
      >
        <div className="max-w-[560px]">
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
            <span>{copy.about.backHome}</span>
            <span className="text-subtle">]</span>
          </Link>

          <h1 className="rise mt-8 text-2xl font-medium leading-[1.25] tracking-[-0.025em] text-ink">
            {profile.name}
          </h1>

          <div
            style={{ "--delay": "70ms" } as CSSProperties}
            className="rise mt-6 space-y-5 text-base leading-[1.65] text-muted"
          >
            {locale === "id" ? (
              <>
                <p>
                  Mahasiswa <strong className="font-medium text-ink">Teknik Komputer</strong>{" "}
                  di Politeknik Elektronika Negeri Surabaya (PENS), angkatan{" "}
                  <span className="font-mono text-[0.9em] text-ink tabular-nums">2025</span>,
                  dengan fokus pada <strong className="font-medium text-ink">perangkat keras</strong>,{" "}
                  <strong className="font-medium text-ink">sistem tertanam (embedded)</strong>, dan{" "}
                  <strong className="font-medium text-ink">perangkat lunak</strong>.
                  Situs ini mengumpulkan proyek kuliah, karya organisasi, dan
                  eksperimen pribadi dari semester awal hingga lulus nanti.
                </p>
                <p>
                  Arsip yang sudah terpublikasi mencakup pengembangan web dari UKM Softdev (
                  <span className="font-mono text-[0.9em] text-ink tabular-nums">2026</span>
                  ) — {renderProjectLink("studora-frontend", "Studora Frontend")} dan{" "}
                  {renderProjectLink("softdev-store", "Softdev Store")} — serta automasi
                  build pada {renderProjectLink("ytrvx-module", "YTRVX Module")}. Proyek
                  perangkat keras, elektronika digital, dan sistem tertanam akan
                  ditambahkan seiring berjalannya kuliah dan eksperimen.
                </p>
              </>
            ) : (
              <>
                <p>
                  <strong className="font-medium text-ink">Computer Engineering</strong>{" "}
                  student at Politeknik Elektronika Negeri Surabaya (PENS), class of{" "}
                  <span className="font-mono text-[0.9em] text-ink tabular-nums">2025</span>,
                  working across <strong className="font-medium text-ink">hardware</strong>,{" "}
                  <strong className="font-medium text-ink">embedded systems</strong>, and{" "}
                  <strong className="font-medium text-ink">software</strong>. This archive
                  collects coursework, organization builds, and personal engineering
                  projects from semester one through graduation.
                </p>
                <p>
                  Published entries currently cover web engineering from UKM Softdev (
                  <span className="font-mono text-[0.9em] text-ink tabular-nums">2026</span>
                  ) — {renderProjectLink("studora-frontend", "Studora Frontend")} and{" "}
                  {renderProjectLink("softdev-store", "Softdev Store")} — alongside build
                  automation in {renderProjectLink("ytrvx-module", "YTRVX Module")}.
                  Hardware, digital electronics, and embedded systems builds are added
                  as coursework and lab projects complete.
                </p>
              </>
            )}

            <p className="hidden font-mono text-xs text-subtle md:block">
              {copy.about.hoverHint}
            </p>
          </div>
        </div>

        <section
          style={{ "--delay": "140ms" } as CSSProperties}
          className="rise mt-20 grid grid-cols-1 gap-12 border-t border-hairline pt-12 sm:mt-24 md:grid-cols-3 md:gap-8"
        >
          <div>
            <h2 className="font-mono text-sm font-medium text-ink">
              <span className="text-subtle">[</span>
              <span className="px-0.5">{copy.about.focusHeading}</span>
              <span className="text-subtle">]</span>
            </h2>

            <div className="mt-6 space-y-6">
              {focusAreas.map((area) => (
                <div key={area.id}>
                  <p className="text-sm font-medium text-ink">
                    <span className="mr-2 font-mono text-xs text-subtle tabular-nums">
                      {area.index}
                    </span>
                    {area.title[locale]}
                  </p>
                  <p className="mt-1 text-sm leading-[1.6] text-muted">
                    {area.description[locale]}
                  </p>
                  <p className="mt-1.5 font-mono text-xs text-subtle">
                    {area.tools.join(" · ")}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="font-mono text-sm font-medium text-ink">
              <span className="text-subtle">[</span>
              <span className="px-0.5">{copy.about.timelineHeading}</span>
              <span className="text-subtle">]</span>
            </h2>

            <ol className="mt-6 space-y-6">
              {timelineEntries.map((entry) => (
                <li key={entry.id}>
                  <p className="font-mono text-xs text-subtle tabular-nums">
                    {entry.period[locale]}
                  </p>
                  <p className="mt-1 text-sm font-medium text-ink">
                    {entry.role[locale]}
                  </p>
                  <p className="mt-0.5 text-sm text-muted">
                    {entry.organization}
                  </p>
                </li>
              ))}
            </ol>
          </div>

          <div>
            <h2 className="font-mono text-sm font-medium text-ink">
              <span className="text-subtle">[</span>
              <span className="px-0.5">{copy.about.linksHeading}</span>
              <span className="text-subtle">]</span>
            </h2>

            <ul className="mt-6 space-y-3 text-sm font-medium">
              <li>
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hit-expand group inline-flex items-center gap-1.5 text-ink transition-opacity duration-150 hover:opacity-70"
                >
                  <span>GitHub</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 text-muted transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </a>
              </li>

              <li>
                <a
                  href={profile.portfolioRepoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hit-expand group inline-flex items-center gap-1.5 text-ink transition-opacity duration-150 hover:opacity-70"
                >
                  <span>{copy.about.portfolioSource}</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 text-muted transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </a>
              </li>

              {profile.email && (
                <li>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="hit-expand inline-flex cursor-pointer items-center gap-1.5 text-ink transition-opacity duration-150 hover:opacity-70"
                  >
                    {copied ? (
                      <Check
                        className="h-3.5 w-3.5 text-link"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    ) : (
                      <Copy
                        className="h-3.5 w-3.5 text-muted"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    )}
                    <span>
                      {copied ? copy.about.emailCopied : copy.about.copyEmail}
                    </span>
                  </button>
                </li>
              )}

              {profile.socials.map((social) => (
                <li key={social.href}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="hit-expand group inline-flex items-center gap-1.5 text-ink transition-opacity duration-150 hover:opacity-70"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 text-muted transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
