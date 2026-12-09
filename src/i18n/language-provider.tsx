import { type ReactNode, useEffect, useState } from "react";
import { getStored, setStored } from "@/lib/config";
import { basePath } from "@/lib/site";
import { LanguageContext, type Language } from "./language-context";
import { chinese, english } from "./messages";

const storageKey = `language:${basePath}`;
const catalogs = { en: english, "zh-CN": chinese };

function readLanguage(): Language {
  return getStored(storageKey) === "zh-CN" ? "zh-CN" : "en";
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState(readLanguage);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  function selectLanguage(next: Language) {
    setLanguage(next);
    setStored(storageKey, next);
  }

  return (
    <LanguageContext
      value={{
        language,
        setLanguage: selectLanguage,
        t: (key) => catalogs[language][key],
      }}
    >
      {children}
    </LanguageContext>
  );
}
