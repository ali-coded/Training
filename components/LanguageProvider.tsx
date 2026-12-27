"use client";

import { useRouter } from "next/navigation";
import { createContext, useContext, useEffect, useState } from "react";
import { dictionaries, dirOf, LANG_COOKIE, type Dictionary } from "@/lib/i18n";
import type { Lang, Text } from "@/lib/types";

type LanguageValue = {
  lang: Lang;
  t: Dictionary;
  /** Picks the right language from bilingual data. */
  tx: (text: Text) => string;
  toggle: () => void;
};

const LanguageContext = createContext<LanguageValue | null>(null);

export function LanguageProvider({ initialLang, children }: { initialLang: Lang; children: React.ReactNode }) {
  const [lang, setLang] = useState(initialLang);
  const router = useRouter();

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dirOf(lang);
  }, [lang]);

  function toggle() {
    const next: Lang = lang === "ar" ? "en" : "ar";
    document.cookie = `${LANG_COOKIE}=${next}; path=/; max-age=31536000; samesite=lax`;
    setLang(next);
    router.refresh();
  }

  const tx = (text: Text) => (typeof text === "string" ? text : text[lang]);

  return (
    <LanguageContext.Provider value={{ lang, t: dictionaries[lang], tx, toggle }}>{children}</LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageValue {
  const value = useContext(LanguageContext);
  if (!value) throw new Error("useLanguage must be used inside LanguageProvider");
  return value;
}
