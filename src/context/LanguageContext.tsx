"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useSyncExternalStore,
} from "react";

export type Lang = "en" | "ar";

interface LanguageContextValue {
  lang: Lang;
  isRtl: boolean;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
  formatPrice: (amountEgp: number) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

const STORAGE_KEY = "moomoo_lang_v1";
const LANG_EVENT = "moomoo_lang_updated";

function readLangSnapshot(): Lang {
  if (typeof window === "undefined") return "en";
  try {
    const val = window.localStorage.getItem(STORAGE_KEY);
    return val === "ar" ? "ar" : "en";
  } catch {
    return "en";
  }
}

function writeLangSnapshot(next: Lang) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, next);
    window.dispatchEvent(new Event(LANG_EVENT));
  } catch {
    // Ignore storage errors
  }
}

function subscribeLang(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  const handler = () => callback();
  window.addEventListener("storage", handler);
  window.addEventListener(LANG_EVENT, handler);
  return () => {
    window.removeEventListener("storage", handler);
    window.removeEventListener(LANG_EVENT, handler);
  };
}

function getServerLangSnapshot(): Lang {
  return "en";
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const lang = useSyncExternalStore(
    subscribeLang,
    readLangSnapshot,
    getServerLangSnapshot
  );

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);

  const setLang = (next: Lang) => writeLangSnapshot(next);
  const toggleLang = () => writeLangSnapshot(lang === "en" ? "ar" : "en");

  const formatPrice = (amountEgp: number) => {
    const formatted = amountEgp.toLocaleString("en-US");
    return lang === "ar" ? `${formatted} ج.م` : `${formatted} EGP`;
  };

  return (
    <LanguageContext.Provider
      value={{
        lang,
        isRtl: lang === "ar",
        setLang,
        toggleLang,
        formatPrice,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return ctx;
}
