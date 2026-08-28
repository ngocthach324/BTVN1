"use client";

import React, { createContext, useContext, useState } from "react";
import { type Locale, type TranslationType, getDictionary } from "@/i18n";

interface LanguageContextType {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: TranslationType;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(() => {
    if (typeof window !== "undefined") {
      try {
        const savedLocale = localStorage.getItem("serene_locale") as Locale;
        if (savedLocale === "vi" || savedLocale === "en") {
          return savedLocale;
        }
      } catch {
        // Ignore localStorage errors
      }
    }
    return "vi";
  });

  const setLocale = (newLocale: Locale) => {
    setLocaleState(newLocale);
    try {
      localStorage.setItem("serene_locale", newLocale);
    } catch {
      // Ignore
    }
  };

  const t = getDictionary(locale);

  return (
    <LanguageContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
