"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useSyncExternalStore,
} from "react";
import {
  LANGUAGE_OPTIONS,
  SOURCE_CONTENT,
  TranslationContent,
} from "@/lib/i18n";

interface LanguageContextValue {
  locale: string;
  setLocale: (locale: string) => void;
  t: TranslationContent;
  isTranslating: boolean;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(
  undefined
);

const STORAGE_KEY = "veseli-sourcing-locale";
const CACHE_PREFIX = "veseli-sourcing-t-v1-";
const LOCALE_EVENT = "veseli-locale-change";

function getLocaleSnapshot(): string {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved && saved.trim().length > 0) {
      return saved;
    }
  } catch {
    // Ignore storage access errors
  }
  return "en";
}

function getServerLocaleSnapshot(): string {
  return "en";
}

function subscribeLocale(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(LOCALE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(LOCALE_EVENT, callback);
  };
}

function readCachedTranslation(lang: string): TranslationContent | null {
  if (lang === "en" || typeof window === "undefined") return SOURCE_CONTENT;
  try {
    const raw = window.localStorage.getItem(`${CACHE_PREFIX}${lang}`);
    if (!raw) return null;
    return JSON.parse(raw) as TranslationContent;
  } catch {
    return null;
  }
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const locale = useSyncExternalStore(
    subscribeLocale,
    getLocaleSnapshot,
    getServerLocaleSnapshot
  );

  const [translationsMap, setTranslationsMap] = useState<
    Record<string, TranslationContent>
  >({ en: SOURCE_CONTENT });
  const [translatingLang, setTranslatingLang] = useState<string | null>(null);

  const cachedForLocale =
    translationsMap[locale] ?? readCachedTranslation(locale);

  useEffect(() => {
    const langOption = LANGUAGE_OPTIONS.find((l) => l.code === locale);
    document.documentElement.lang = locale;
    document.documentElement.dir = langOption?.rtl ? "rtl" : "ltr";

    if (locale === "en" || translationsMap[locale] || readCachedTranslation(locale)) {
      return;
    }

    let cancelled = false;

    fetch(`/api/translate?lang=${encodeURIComponent(locale)}`)
      .then((res) => res.json())
      .then((data) => {
        if (cancelled) return;
        if (data.ok && data.content) {
          setTranslationsMap((prev) => ({ ...prev, [locale]: data.content }));
          try {
            window.localStorage.setItem(
              `${CACHE_PREFIX}${locale}`,
              JSON.stringify(data.content)
            );
          } catch {
            // Ignore quota errors
          }
        }
      })
      .catch(() => {
        // Fallback to English if translation request fails
      })
      .finally(() => {
        if (!cancelled) {
          setTranslatingLang((curr) => (curr === locale ? null : curr));
        }
      });

    return () => {
      cancelled = true;
    };
  }, [locale, translationsMap]);

  const setLocale = (next: string) => {
    if (
      next !== "en" &&
      !translationsMap[next] &&
      !readCachedTranslation(next)
    ) {
      setTranslatingLang(next);
    } else {
      setTranslatingLang(null);
    }

    try {
      window.localStorage.setItem(STORAGE_KEY, next);
      window.dispatchEvent(new Event(LOCALE_EVENT));
    } catch {
      // Ignore storage access errors
    }
  };

  return (
    <LanguageContext.Provider
      value={{
        locale,
        setLocale,
        t: cachedForLocale ?? SOURCE_CONTENT,
        isTranslating: translatingLang === locale && !cachedForLocale,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return ctx;
}
