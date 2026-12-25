"use client";

import { usePreferences } from "@/components/providers/AppProviders";
import { profile } from "@/data/profile";

export function SiteFooter() {
  const { copy } = usePreferences();

  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-8 text-sm text-fg-muted sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <span className="font-mono text-xs tabular-nums">
          © 2026 {profile.name}
        </span>
        <a
          href={profile.portfolioRepoUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-9 items-center text-sm text-fg-secondary transition-colors duration-150 hover:text-fg-primary"
        >
          {copy.footer.source}
        </a>
      </div>
    </footer>
  );
}
