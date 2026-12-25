"use client";

import { useRef } from "react";
import { m, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Activity, CheckCircle2, Layers, Terminal } from "lucide-react";
import { usePreferences } from "@/components/providers/AppProviders";
import type { Project, ProjectMedia } from "@/data/projects";
import type { Locale } from "@/data/i18n";
import { cn } from "@/lib/utils";

interface ProjectVisualPreviewProps {
  project: Project;
  locale: Locale;
  compact?: boolean;
  priority?: boolean;
  zoomOnHover?: boolean;
  parallax?: boolean;
  className?: string;
}

function SpecIcon({
  kind,
}: {
  kind: Extract<ProjectMedia, { type: "spec" }>["kind"];
}) {
  if (kind === "pipeline") {
    return (
      <Terminal
        className="h-4 w-4 text-fg-muted"
        strokeWidth={1.5}
        aria-hidden="true"
      />
    );
  }
  if (kind === "metrics") {
    return (
      <Activity
        className="h-4 w-4 text-fg-muted"
        strokeWidth={1.5}
        aria-hidden="true"
      />
    );
  }
  return (
    <Layers
      className="h-4 w-4 text-fg-muted"
      strokeWidth={1.5}
      aria-hidden="true"
    />
  );
}

function ParallaxImage({
  src,
  alt,
  width,
  height,
  priority,
  zoomOnHover,
  parallax,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  priority: boolean;
  zoomOnHover: boolean;
  parallax: boolean;
}) {
  const frameRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ["start end", "end start"],
  });
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    parallax && !prefersReducedMotion ? [-10, 10] : [0, 0],
  );

  return (
    <div
      ref={frameRef}
      className="relative aspect-[16/10] w-full overflow-hidden bg-surface"
    >
      <m.div
        style={{ y }}
        className={cn(
          "h-full w-full will-change-transform",
          parallax && !prefersReducedMotion && "scale-[1.06]",
        )}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading={priority ? "eager" : "lazy"}
          decoding={priority ? "sync" : "async"}
          className={cn(
            "h-full w-full object-cover object-top",
            zoomOnHover &&
              "transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.025]",
          )}
        />
      </m.div>
    </div>
  );
}

export function ProjectVisualPreview({
  project,
  locale,
  compact = false,
  priority = false,
  zoomOnHover = false,
  parallax = false,
  className,
}: ProjectVisualPreviewProps) {
  const { theme } = usePreferences();
  const { media } = project;

  if (media.type === "themed-image" || media.type === "image") {
    const src =
      media.type === "themed-image"
        ? theme === "light"
          ? media.light
          : media.dark
        : media.src;

    return (
      <div
        className={cn(
          "overflow-hidden rounded-[8px] border border-border bg-bg",
          className,
        )}
      >
        <div className="flex items-center justify-between gap-3 border-b border-border bg-surface-raised px-3.5 py-2">
          <span className="truncate font-mono text-xs tracking-[0.01em] text-fg-secondary">
            {media.label}
          </span>
          <span className="shrink-0 font-mono text-xs text-fg-muted tabular-nums">
            {media.badge}
          </span>
        </div>
        <ParallaxImage
          src={src}
          alt={media.alt[locale]}
          width={media.width}
          height={media.height}
          priority={priority}
          zoomOnHover={zoomOnHover}
          parallax={parallax}
        />
      </div>
    );
  }

  return (
    <div
      className={cn(
        "overflow-hidden rounded-[8px] border border-border bg-bg",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-3 border-b border-border bg-surface-raised px-3.5 py-2">
        <span className="inline-flex min-w-0 items-center gap-2 font-mono text-xs tracking-[0.01em] text-fg-secondary">
          <SpecIcon kind={media.kind} />
          <span className="truncate">{media.label}</span>
        </span>
        <span className="shrink-0 font-mono text-xs text-accent-ink tabular-nums">
          {media.badge}
        </span>
      </div>

      <div
        className={cn(
          "flex flex-col justify-center",
          compact ? "p-3.5" : "aspect-[16/10] p-5 sm:p-6",
        )}
      >
        <div className="divide-y divide-border border-y border-border">
          {media.rows.map((row) => (
            <div
              key={row.key}
              className={cn(
                "font-mono text-xs",
                compact
                  ? "flex flex-col gap-0.5 py-2.5"
                  : "flex items-center justify-between gap-4 py-3",
              )}
            >
              <span className="inline-flex min-w-0 items-center gap-2 text-fg-primary">
                {media.kind === "pipeline" ? (
                  <CheckCircle2
                    className="h-3.5 w-3.5 shrink-0 text-accent-ink"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 shrink-0 rounded-full bg-fg-muted"
                  />
                )}
                <span className={compact ? "text-fg-muted" : "truncate"}>
                  {row.key}
                </span>
              </span>
              <span
                className={cn(
                  "tabular-nums",
                  compact ? "pl-5 text-xs" : "shrink-0 text-right",
                  row.highlight ? "text-accent-ink" : "text-fg-secondary",
                )}
              >
                {row.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
