import { createContext, use } from "react";
import { english, type TranslationKey } from "./messages";

export const languages = { en: "English", "zh-CN": "简体中文" };
export type Language = keyof typeof languages;

export const LanguageContext = createContext<{
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: TranslationKey) => string;
}>({ language: "en", setLanguage: () => {}, t: (key) => english[key] });

export function useLanguage() {
  return use(LanguageContext);
}
