"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  useSyncExternalStore,
} from "react";
import { Language, translations } from "@/i18n/translations";

interface QuoteDefaults {
  service?: string;
  vehicle?: string;
}

interface LanguageContextValue {
  lang: Language;
  dir: "ltr" | "rtl";
  t: (typeof translations)[Language];
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  quoteOpen: boolean;
  quoteDefaults: QuoteDefaults;
  openQuoteModal: (defaults?: QuoteDefaults) => void;
  closeQuoteModal: () => void;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(
  undefined
);

const STORAGE_KEY = "mam-lang";
const listeners = new Set<() => void>();

function subscribe(callback: () => void) {
  listeners.add(callback);
  return () => listeners.delete(callback);
}

function getSnapshot(): Language {
  try {
    const val = window.localStorage.getItem(STORAGE_KEY);
    return val === "ar" ? "ar" : "en";
  } catch {
    return "en";
  }
}

function getServerSnapshot(): Language {
  return "en";
}

function writeLang(next: Language) {
  try {
    window.localStorage.setItem(STORAGE_KEY, next);
  } catch {
    // Ignore storage errors
  }
  listeners.forEach((cb) => cb());
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const lang = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [quoteDefaults, setQuoteDefaults] = useState<QuoteDefaults>({});

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);

  const setLang = useCallback((next: Language) => {
    writeLang(next);
  }, []);

  const toggleLang = useCallback(() => {
    writeLang(lang === "en" ? "ar" : "en");
  }, [lang]);

  const openQuoteModal = useCallback((defaults?: QuoteDefaults) => {
    setQuoteDefaults(defaults ?? {});
    setQuoteOpen(true);
  }, []);

  const closeQuoteModal = useCallback(() => {
    setQuoteOpen(false);
  }, []);

  return (
    <LanguageContext.Provider
      value={{
        lang,
        dir: lang === "ar" ? "rtl" : "ltr",
        t: translations[lang],
        setLang,
        toggleLang,
        quoteOpen,
        quoteDefaults,
        openQuoteModal,
        closeQuoteModal,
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
