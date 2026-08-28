import { vi } from "./vi";
import { en } from "./en";
import type { TranslationType } from "./en";

export type Locale = "vi" | "en";

export const translations: Record<Locale, TranslationType> = {
  vi,
  en,
};

export function getDictionary(locale: Locale): TranslationType {
  return translations[locale] || translations.vi;
}

export * from "./vi";
export * from "./en";
