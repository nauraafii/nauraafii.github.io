"use client";

import { usePreferences } from "@/components/providers/AppProviders";
import { profile } from "@/data/profile";

export function SiteFooter() {
  const { copy } = usePreferences();

  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-8 text-sm text-fg-muted sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <p>{copy.footer.builtWith}</p>
        <div className="flex flex-wrap items-center gap-4">
          <a
            href={profile.portfolioRepoUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-9 items-center text-fg-secondary transition-colors hover:text-fg-primary"
          >
            {copy.footer.source}
          </a>
          <span className="font-mono text-xs tabular-nums">
            © 2026 {profile.handle}
          </span>
        </div>
      </div>
    </footer>
  );
}
