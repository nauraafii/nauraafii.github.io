"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, m } from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";
import { usePreferences } from "@/components/providers/AppProviders";
import {
  EDITORIAL_EASE,
  ScrollProgress,
} from "@/components/motion/MotionPrimitives";
import { Button } from "@/components/ui/button";
import { profile } from "@/data/profile";
import type { Locale } from "@/data/i18n";

type SectionId = "projects" | "about" | "contact";

export function SiteHeader() {
  const { theme, toggleTheme, locale, setLocale, copy } = usePreferences();
  const pathname = usePathname();
  const isHome = pathname === "/";
  const isProjectPage = pathname.startsWith("/projects");

  const [menuOpen, setMenuOpen] = useState(false);
  const [observedSection, setObservedSection] = useState<SectionId | null>(
    null,
  );

  useEffect(() => {
    if (!isHome) return;

    const sectionIds: SectionId[] = ["projects", "about", "contact"];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              a.boundingClientRect.top - b.boundingClientRect.top,
          );
        if (visible.length > 0) {
          setObservedSection(visible[0].target.id as SectionId);
        } else if (window.scrollY < 240) {
          setObservedSection(null);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: 0,
      },
    );

    elements.forEach((el) => observer.observe(el));

    const handleScrollTop = () => {
      if (window.scrollY < 240) {
        setObservedSection(null);
      }
    };
    window.addEventListener("scroll", handleScrollTop, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScrollTop);
    };
  }, [isHome]);

  const activeSection: SectionId | null = isProjectPage
    ? "projects"
    : isHome
      ? observedSection
      : null;

  const navItems: { id: SectionId; href: string; label: string }[] = [
    { id: "projects", href: "/#projects", label: copy.nav.projects },
    { id: "about", href: "/#about", label: copy.nav.about },
    { id: "contact", href: "/#contact", label: copy.nav.contact },
  ];

  const locales: Locale[] = ["id", "en"];

  return (
    <>
      <ScrollProgress />
      <header className="sticky top-0 z-40 border-b border-border bg-bg">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            aria-label={copy.nav.homeLabel}
            className="group inline-flex min-h-11 items-center gap-2.5 rounded-[8px] pr-2 text-sm font-medium text-fg-primary transition-colors duration-150 hover:text-accent-ink"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 18 18"
              fill="none"
              aria-hidden="true"
              className="shrink-0 text-fg-primary transition-colors duration-150 group-hover:text-accent-ink"
            >
              <rect
                x="1"
                y="1"
                width="16"
                height="16"
                rx="3"
                stroke="currentColor"
                strokeOpacity="0.35"
                strokeWidth="1.25"
              />
              <path
                d="M5.5 13V5H7.1L10.9 10.6V5H12.5V13H10.9L7.1 7.4V13H5.5Z"
                fill="currentColor"
              />
              <rect
                x="11.25"
                y="11.75"
                width="2.5"
                height="1.25"
                fill="var(--accent)"
              />
            </svg>
            <span className="tracking-[-0.01em]">{profile.shortName}</span>
          </Link>

          <nav
            aria-label={copy.nav.primaryLabel}
            className="hidden items-center gap-1 md:flex"
          >
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  className="relative inline-flex min-h-11 items-center rounded-[8px] px-3.5 text-sm font-medium text-fg-secondary transition-colors duration-150 hover:text-fg-primary"
                >
                  <span className={isActive ? "text-fg-primary" : undefined}>
                    {item.label}
                  </span>
                  {isActive && (
                    <m.span
                      layoutId="header-nav-underline"
                      transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
                      className="absolute right-3.5 bottom-1.5 left-3.5 h-[1.5px] bg-accent"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <div
              role="group"
              aria-label={copy.nav.switchLocale}
              className="inline-flex items-center rounded-[10px] border border-border bg-surface p-1"
            >
              {locales.map((item) => {
                const active = locale === item;
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setLocale(item)}
                    aria-pressed={active}
                    className="relative inline-flex min-h-8 min-w-9 cursor-pointer items-center justify-center rounded-[6px] px-2 font-mono text-xs font-medium tracking-[0.01em] transition-colors duration-150"
                  >
                    {active && (
                      <m.span
                        layoutId="header-locale-pill"
                        transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
                        className="absolute inset-0 rounded-[6px] border border-border-strong bg-surface-raised"
                      />
                    )}
                    <span
                      className={
                        active
                          ? "relative z-10 text-fg-primary"
                          : "relative z-10 text-fg-muted hover:text-fg-secondary"
                      }
                    >
                      {item.toUpperCase()}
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
                theme === "dark"
                  ? copy.nav.switchToLight
                  : copy.nav.switchToDark
              }
            >
              <AnimatePresence mode="wait" initial={false}>
                {theme === "dark" ? (
                  <m.span
                    key="sun"
                    initial={{ opacity: 0, rotate: -30, scale: 0.8 }}
                    animate={{ opacity: 1, rotate: 0, scale: 1 }}
                    exit={{ opacity: 0, rotate: 30, scale: 0.8 }}
                    transition={{ duration: 0.18, ease: EDITORIAL_EASE }}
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
                    transition={{ duration: 0.18, ease: EDITORIAL_EASE }}
                    className="inline-flex items-center justify-center"
                  >
                    <Moon className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                  </m.span>
                )}
              </AnimatePresence>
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
              transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
              className="border-t border-border bg-bg px-4 py-3 md:hidden"
            >
              <div className="flex flex-col gap-1">
                {navItems.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <Link
                      key={item.id}
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className={
                        isActive
                          ? "inline-flex min-h-11 items-center rounded-[8px] bg-surface-raised px-3 text-sm font-medium text-fg-primary"
                          : "inline-flex min-h-11 items-center rounded-[8px] px-3 text-sm text-fg-secondary transition-colors hover:bg-surface-raised hover:text-fg-primary"
                      }
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </div>
            </m.nav>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
