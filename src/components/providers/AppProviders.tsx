"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { domMax, LazyMotion, MotionConfig } from "framer-motion";
import { dictionary, type Locale, type UiCopy } from "@/data/i18n";

export type Theme = "dark" | "light";

interface AppPreferencesContextValue {
  theme: Theme;
  toggleTheme: () => void;
  locale: Locale;
  setLocale: (locale: Locale) => void;
  copy: UiCopy;
}

const AppPreferencesContext = createContext<AppPreferencesContextValue | null>(
  null,
);

const listeners = new Set<() => void>();

function subscribe(callback: () => void) {
  listeners.add(callback);
  const handleStorage = (event: StorageEvent) => {
    if (event.key === "theme" || event.key === "locale") {
      callback();
    }
  };
  window.addEventListener("storage", handleStorage);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", handleStorage);
  };
}

function notify() {
  listeners.forEach((listener) => listener());
}

function getThemeSnapshot(): Theme {
  try {
    const saved = window.localStorage.getItem("theme");
    return saved === "light" || saved === "dark" ? saved : "dark";
  } catch {
    return "dark";
  }
}

function getLocaleSnapshot(): Locale {
  try {
    const saved = window.localStorage.getItem("locale");
    return saved === "en" || saved === "id" ? saved : "id";
  } catch {
    return "id";
  }
}

const getServerThemeSnapshot = (): Theme => "dark";
const getServerLocaleSnapshot = (): Locale => "id";

export function AppProviders({ children }: { children: ReactNode }) {
  const theme = useSyncExternalStore(
    subscribe,
    getThemeSnapshot,
    getServerThemeSnapshot,
  );
  const locale = useSyncExternalStore(
    subscribe,
    getLocaleSnapshot,
    getServerLocaleSnapshot,
  );

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const toggleTheme = useCallback(() => {
    const next: Theme = getThemeSnapshot() === "dark" ? "light" : "dark";

    const applyTheme = () => {
      try {
        window.localStorage.setItem("theme", next);
      } catch {
        // Ignore storage write errors.
      }
      document.documentElement.dataset.theme = next;
      notify();
    };

    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => unknown;
    };
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (typeof doc.startViewTransition === "function" && !prefersReducedMotion) {
      doc.startViewTransition(applyTheme);
    } else {
      applyTheme();
    }
  }, []);

  const setLocale = useCallback((next: Locale) => {
    try {
      window.localStorage.setItem("locale", next);
    } catch {
      // Ignore storage write errors.
    }
    document.documentElement.lang = next;
    notify();
  }, []);

  const value = useMemo(
    () => ({
      theme,
      toggleTheme,
      locale,
      setLocale,
      copy: dictionary[locale],
    }),
    [theme, toggleTheme, locale, setLocale],
  );

  return (
    <AppPreferencesContext.Provider value={value}>
      <LazyMotion features={domMax}>
        <MotionConfig reducedMotion="user">{children}</MotionConfig>
      </LazyMotion>
    </AppPreferencesContext.Provider>
  );
}

export function usePreferences() {
  const ctx = useContext(AppPreferencesContext);
  if (!ctx) {
    throw new Error("usePreferences must be used within AppProviders");
  }
  return ctx;
}
