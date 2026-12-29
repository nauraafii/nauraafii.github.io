"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { usePreferences } from "@/components/providers/AppProviders";
import { EASE } from "@/components/motion/MotionPrimitives";
import type { Project, ProjectMedia } from "@/data/projects";
import type { Locale } from "@/data/i18n";
import { cn } from "@/lib/utils";

interface ProjectVisualPreviewProps {
  project: Project;
  locale: Locale;
  priority?: boolean;
  compact?: boolean;
  interactive?: boolean;
  className?: string;
}

function SlideshowPreview({
  media,
  locale,
  priority,
  interactive,
  shellClass,
}: {
  media: Extract<ProjectMedia, { type: "slideshow" }>;
  locale: Locale;
  priority: boolean;
  interactive: boolean;
  shellClass: string;
}) {
  const { theme } = usePreferences();
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const slideCount = media.slides.length;
  const intervalMs = media.intervalMs ?? 3000;

  useEffect(() => {
    if (prefersReducedMotion || paused || slideCount <= 1) return;
    const id = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slideCount);
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [prefersReducedMotion, paused, slideCount, intervalMs]);

  const current = media.slides[activeIndex] ?? media.slides[0];
  if (!current) return null;

  const currentSrc = theme === "light" ? current.light : current.dark;
  const isContain = current.fit === "contain";
  const containBg = isContain
    ? theme === "light"
      ? current.bg?.light
      : current.bg?.dark
    : undefined;

  return (
    <div
      className={shellClass}
      onPointerEnter={() => {
        if (interactive) setPaused(true);
      }}
      onPointerLeave={() => {
        if (interactive) setPaused(false);
      }}
      onFocusCapture={() => {
        if (interactive) setPaused(true);
      }}
      onBlurCapture={() => {
        if (interactive) setPaused(false);
      }}
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-muted">
        <AnimatePresence mode="sync" initial={false}>
          <m.div
            key={activeIndex}
            initial={
              prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: 18 }
            }
            animate={{ opacity: 1, x: 0 }}
            exit={
              prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: -18 }
            }
            transition={{ duration: 0.42, ease: EASE }}
            style={containBg ? { backgroundColor: containBg } : undefined}
            className={cn(
              "absolute inset-0",
              isContain && "flex items-center justify-center p-3 sm:p-5",
            )}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={currentSrc}
              alt={current.alt[locale]}
              width={current.width}
              height={current.height}
              loading={priority && activeIndex === 0 ? "eager" : "lazy"}
              decoding={priority && activeIndex === 0 ? "sync" : "async"}
              className={
                isContain
                  ? "h-full w-full object-contain"
                  : "h-full w-full object-cover object-top"
              }
            />
          </m.div>
        </AnimatePresence>

        {slideCount > 1 && (
          <div
            className={cn(
              "absolute bottom-2.5 left-1/2 z-10 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-ink/70 px-2.5 py-1.5 backdrop-blur-xs",
              !interactive && "pointer-events-none",
            )}
          >
            {media.slides.map((slide, idx) => {
              const isActive = idx === activeIndex;
              if (interactive) {
                return (
                  <button
                    key={slide.light}
                    type="button"
                    aria-label={slide.caption[locale]}
                    aria-pressed={isActive}
                    onClick={() => setActiveIndex(idx)}
                    className={cn(
                      "h-1.5 cursor-pointer rounded-full transition-[width,background-color] duration-200",
                      isActive ? "w-5 bg-bg" : "w-1.5 bg-bg/45 hover:bg-bg/75",
                    )}
                  />
                );
              }
              return (
                <span
                  key={slide.light}
                  aria-hidden="true"
                  className={cn(
                    "h-1.5 rounded-full transition-[width,background-color] duration-200",
                    isActive ? "w-5 bg-bg" : "w-1.5 bg-bg/45",
                  )}
                />
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export function ProjectVisualPreview({
  project,
  locale,
  priority = false,
  compact = false,
  interactive = false,
  className,
}: ProjectVisualPreviewProps) {
  const { theme } = usePreferences();
  const prefersReducedMotion = useReducedMotion();
  const { media } = project;

  const shellClass = cn(
    "overflow-hidden rounded-[12px] bg-surface shadow-[var(--frame-shadow)] sm:rounded-[16px]",
    className,
  );

  if (media.type === "slideshow") {
    return (
      <SlideshowPreview
        media={media}
        locale={locale}
        priority={priority}
        interactive={interactive}
        shellClass={shellClass}
      />
    );
  }

  if (media.type === "themed-image" || media.type === "image") {
    const src =
      media.type === "themed-image"
        ? theme === "light"
          ? media.light
          : media.dark
        : media.src;

    return (
      <div className={shellClass}>
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-muted">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt={media.alt[locale]}
            width={media.width}
            height={media.height}
            loading={priority ? "eager" : "lazy"}
            decoding={priority ? "sync" : "async"}
            className="h-full w-full object-cover object-top"
          />
        </div>
      </div>
    );
  }

  if (media.type === "video") {
    return (
      <div className={shellClass}>
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-muted">
          <video
            src={media.src}
            poster={media.poster}
            width={media.width}
            height={media.height}
            autoPlay={!prefersReducedMotion}
            muted
            loop
            playsInline
            preload="metadata"
            aria-label={media.alt[locale]}
            className="h-full w-full object-cover object-top"
          />
        </div>
      </div>
    );
  }

  return (
    <div className={shellClass}>
      <div className="flex flex-col bg-surface sm:aspect-[16/10]">
        <div
          className={cn(
            "flex items-center justify-between gap-3 border-b border-hairline bg-surface-muted font-mono",
            compact ? "px-3 py-2 text-[11px]" : "px-4 py-2.5 text-xs",
          )}
        >
          <span className="truncate text-ink">{media.label}</span>
          <span className="inline-flex shrink-0 items-center gap-1.5 text-muted tabular-nums">
            <span
              aria-hidden="true"
              style={{ backgroundColor: project.accentColor }}
              className="h-1.5 w-1.5 rounded-full"
            />
            <span>{media.badge}</span>
          </span>
        </div>

        <div
          className={cn(
            "flex flex-1 flex-col justify-center",
            compact ? "px-3 py-2" : "px-4 py-3 sm:px-6 sm:py-4",
          )}
        >
          <div className="divide-y divide-hairline">
            {media.rows.map((row) => (
              <div
                key={row.key}
                className={cn(
                  "flex flex-col gap-0.5 font-mono sm:flex-row sm:items-center sm:justify-between sm:gap-3",
                  compact
                    ? "py-1.5 text-[11px] leading-tight"
                    : "py-1.5 text-[11px] leading-tight sm:py-2.5 sm:text-xs sm:leading-normal md:py-3",
                )}
              >
                <span className="inline-flex min-w-0 items-center gap-2 text-ink">
                  <span
                    aria-hidden="true"
                    style={{
                      backgroundColor: row.highlight
                        ? project.accentColor
                        : "var(--hairline-strong)",
                    }}
                    className="h-1.5 w-1.5 shrink-0 rounded-full"
                  />
                  <span className="truncate">{row.key}</span>
                </span>
                <span
                  className={cn(
                    "pl-3.5 text-left tabular-nums sm:shrink-0 sm:pl-0 sm:text-right",
                    row.highlight ? "font-medium text-ink" : "text-muted",
                  )}
                >
                  {row.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
