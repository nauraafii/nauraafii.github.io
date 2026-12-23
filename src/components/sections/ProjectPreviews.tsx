"use client";

import { CheckCircle2, ShieldCheck, Terminal } from "lucide-react";
import type { Project } from "@/data/projects";
import type { Locale } from "@/data/i18n";
import { cn } from "@/lib/utils";

interface PreviewProps {
  project: Project;
  locale: Locale;
  compact?: boolean;
}

export function ProjectVisualPreview({
  project,
  locale,
  compact = false,
}: PreviewProps) {
  if (project.previewType === "image" && project.images) {
    return (
      <div className="overflow-hidden rounded-xl border border-border bg-bg">
        <div className="flex items-center gap-2 border-b border-border bg-surface-raised px-3 py-2">
          <span className="h-2 w-2 rounded-full bg-fg-muted/40" />
          <span className="h-2 w-2 rounded-full bg-fg-muted/40" />
          <span className="h-2 w-2 rounded-full bg-fg-muted/40" />
          <span className="ml-2 truncate font-mono text-[11px] text-fg-muted">
            studora-frontend / dashboard
          </span>
        </div>
        <div
          className={cn(
            "relative w-full overflow-hidden bg-surface",
            compact ? "aspect-[16/10]" : "aspect-[16/9]",
          )}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={project.images.dark}
            alt={project.images.alt[locale]}
            loading={compact ? "eager" : "lazy"}
            className="preview-img-dark h-full w-full object-cover object-top"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={project.images.light}
            alt={project.images.alt[locale]}
            loading={compact ? "eager" : "lazy"}
            className="preview-img-light h-full w-full object-cover object-top"
          />
        </div>
      </div>
    );
  }

  if (project.previewType === "pipeline") {
    const steps = [
      { label: "config.toml", detail: "patches v2.7.0 · cli v2.8.0" },
      { label: "check_build.py", detail: "6 expected outputs" },
      { label: "unittest", detail: "8 tests passed" },
      { label: "SHA256SUMS.txt", detail: "release gate ready" },
    ];

    return (
      <div className="overflow-hidden rounded-xl border border-border bg-bg">
        <div className="flex items-center justify-between border-b border-border bg-surface-raised px-3 py-2">
          <span className="inline-flex items-center gap-2 font-mono text-[11px] text-fg-secondary">
            <Terminal className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
            <span>ytrvx-module / check.yml</span>
          </span>
          <span className="font-mono text-[11px] text-accent-ink tabular-nums">
            dry_run
          </span>
        </div>
        <div className={cn("space-y-2 p-4 font-mono text-xs", compact ? "py-3" : "py-5")}>
          {steps.map((step) => (
            <div
              key={step.label}
              className="flex items-center justify-between gap-3 rounded-lg border border-border bg-surface px-3 py-2"
            >
              <span className="inline-flex min-w-0 items-center gap-2 text-fg-primary">
                <CheckCircle2
                  className="h-3.5 w-3.5 shrink-0 text-accent-ink"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <span className="truncate">{step.label}</span>
              </span>
              <span className="shrink-0 text-[11px] text-fg-muted tabular-nums">
                {step.detail}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-bg">
      <div className="flex items-center justify-between border-b border-border bg-surface-raised px-3 py-2">
        <span className="inline-flex items-center gap-2 font-mono text-[11px] text-fg-secondary">
          <ShieldCheck className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
          <span>softdev-store / components</span>
        </span>
        <span className="font-mono text-[11px] text-fg-muted">
          base-ui v1.8
        </span>
      </div>
      <div className={cn("space-y-3 p-4", compact ? "py-3" : "py-5")}>
        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-lg border border-border bg-surface p-3">
            <p className="font-mono text-[11px] text-fg-muted">Runtime guard</p>
            <p className="mt-1 font-mono text-xs text-fg-primary">
              id · title · price
            </p>
          </div>
          <div className="rounded-lg border border-border bg-surface p-3">
            <p className="font-mono text-[11px] text-fg-muted">Currency</p>
            <p className="mt-1 font-mono text-xs text-accent-ink tabular-nums">
              Intl (id-ID / IDR)
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2 rounded-lg border border-border bg-surface px-3 py-2.5">
          <span className="rounded-md bg-accent px-2.5 py-1 text-xs font-medium text-accent-fg">
            primary
          </span>
          <span className="rounded-md border border-border-strong bg-surface-raised px-2.5 py-1 text-xs font-medium text-fg-primary">
            outline
          </span>
          <span className="rounded-md px-2.5 py-1 text-xs text-fg-secondary">
            ghost
          </span>
          <span className="ml-auto font-mono text-[11px] text-fg-muted">
            cva variants
          </span>
        </div>
      </div>
    </div>
  );
}
