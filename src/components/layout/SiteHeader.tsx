"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, m } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { usePreferences } from "@/components/providers/AppProviders";
import { EASE } from "@/components/motion/MotionPrimitives";
import { profile } from "@/data/profile";

export function SiteHeader() {
  const { theme, toggleTheme, locale, setLocale, copy } = usePreferences();
  const pathname = usePathname();
  const isAbout = pathname.startsWith("/about");

  return (
    <header className="px-[var(--gutter)] pt-6">
      <div className="flex h-11 items-center justify-between gap-4">
        <Link
          href="/"
          aria-label={copy.nav.homeLabel}
          className="hit-expand text-sm font-medium text-ink transition-opacity duration-150 hover:opacity-65 active:opacity-50"
        >
          {profile.handle}
        </Link>

        <nav
          aria-label={copy.nav.primaryLabel}
          className="flex items-center gap-5 text-sm font-medium sm:gap-6"
        >
          <Link
            href="/about/"
            aria-current={isAbout ? "page" : undefined}
            className={
              isAbout
                ? "hit-expand text-ink transition-opacity duration-150 hover:opacity-70"
                : "hit-expand text-muted transition-colors duration-150 hover:text-ink"
            }
          >
            {copy.nav.about}
          </Link>

          <button
            type="button"
            onClick={() => setLocale(locale === "id" ? "en" : "id")}
            aria-label={copy.nav.switchLocale}
            title={copy.nav.switchLocale}
            className="hit-expand cursor-pointer font-mono text-[13px] font-medium transition-opacity duration-150 hover:opacity-80 active:opacity-50"
          >
            <span className={locale === "id" ? "text-ink" : "text-subtle"}>
              id
            </span>
            <span className="text-subtle">/</span>
            <span className={locale === "en" ? "text-ink" : "text-subtle"}>
              en
            </span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === "dark" ? copy.nav.switchToLight : copy.nav.switchToDark
            }
            title={
              theme === "dark" ? copy.nav.switchToLight : copy.nav.switchToDark
            }
            className="hit-expand inline-flex cursor-pointer items-center justify-center text-muted transition-colors duration-150 hover:text-ink active:opacity-50"
          >
            <AnimatePresence mode="wait" initial={false}>
              {theme === "dark" ? (
                <m.span
                  key="sun"
                  initial={{ opacity: 0, rotate: -30, scale: 0.8 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 30, scale: 0.8 }}
                  transition={{ duration: 0.16, ease: EASE }}
                  className="inline-flex items-center justify-center"
                >
                  <Sun className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                </m.span>
              ) : (
                <m.span
                  key="moon"
                  initial={{ opacity: 0, rotate: 30, scale: 0.8 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: -30, scale: 0.8 }}
                  transition={{ duration: 0.16, ease: EASE }}
                  className="inline-flex items-center justify-center"
                >
                  <Moon className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                </m.span>
              )}
            </AnimatePresence>
          </button>
        </nav>
      </div>
    </header>
  );
}
