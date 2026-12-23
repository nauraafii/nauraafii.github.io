"use client";

import { useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";
import { usePreferences } from "@/components/providers/AppProviders";
import { PORTFOLIO_EASE } from "@/components/layout/Reveal";
import { Button } from "@/components/ui/button";
import { profile } from "@/data/profile";
import type { Locale } from "@/data/i18n";

export function SiteHeader() {
  const { theme, toggleTheme, locale, setLocale, copy } = usePreferences();
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { href: "#projects", label: copy.nav.projects },
    { href: "#focus", label: copy.nav.focus },
    { href: "#contact", label: copy.nav.contact },
  ];

  const locales: Locale[] = ["id", "en"];

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="inline-flex min-h-11 items-center gap-2 rounded-[10px] font-mono text-sm font-medium text-fg-primary transition-colors hover:text-accent-ink"
        >
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full bg-accent"
          />
          <span>{profile.handle}</span>
        </a>

        <nav
          aria-label={copy.nav.primaryLabel}
          className="hidden items-center gap-1 md:flex"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="inline-flex min-h-11 items-center rounded-[10px] px-3 text-sm text-fg-secondary transition-colors hover:bg-surface-raised hover:text-fg-primary"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div
            role="group"
            aria-label={copy.nav.switchLocale}
            className="inline-flex items-center rounded-[10px] border border-border bg-surface p-0.5"
          >
            {locales.map((item) => {
              const active = locale === item;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setLocale(item)}
                  aria-pressed={active}
                  className="relative inline-flex min-h-9 min-w-10 cursor-pointer items-center justify-center rounded-[8px] px-2 font-mono text-xs font-medium uppercase transition-colors"
                >
                  {active && (
                    <m.span
                      layoutId="header-locale-pill"
                      transition={{ duration: 0.24, ease: PORTFOLIO_EASE }}
                      className="absolute inset-0 rounded-[8px] border border-border-strong bg-surface-raised"
                    />
                  )}
                  <span
                    className={
                      active
                        ? "relative z-10 text-fg-primary"
                        : "relative z-10 text-fg-muted hover:text-fg-secondary"
                    }
                  >
                    {item}
                  </span>
                </button>
              );
            })}
          </div>

          <Button
            variant="icon"
            size="icon"
            onClick={toggleTheme}
            aria-label={
              theme === "dark" ? copy.nav.switchToLight : copy.nav.switchToDark
            }
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            )}
          </Button>

          <Button
            variant="icon"
            size="icon"
            className="md:hidden"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? copy.nav.closeMenu : copy.nav.openMenu}
          >
            {menuOpen ? (
              <X className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            )}
          </Button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <m.nav
            aria-label={copy.nav.primaryLabel}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: PORTFOLIO_EASE }}
            className="border-t border-border bg-bg px-4 py-3 md:hidden"
          >
            <div className="flex flex-col gap-1">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex min-h-11 items-center rounded-[10px] px-3 text-sm text-fg-secondary transition-colors hover:bg-surface-raised hover:text-fg-primary"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </m.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
