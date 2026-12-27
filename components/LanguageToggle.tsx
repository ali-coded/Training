"use client";

import { useLanguage } from "./LanguageProvider";

export function LanguageToggle() {
  const { lang, toggle } = useLanguage();
  const next = lang === "ar" ? "en" : "ar";
  return (
    <button type="button" className="lang-toggle" onClick={toggle} lang={next}>
      {next === "ar" ? "العربية" : "English"}
    </button>
  );
}
