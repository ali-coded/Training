"use client";

import { useLanguage } from "./LanguageProvider";
import { Notice } from "./Notice";

export function LoadError() {
  const { t } = useLanguage();
  return (
    <div className="page page-narrow">
      <Notice tone="bad" alert>{t.loadError}</Notice>
    </div>
  );
}
