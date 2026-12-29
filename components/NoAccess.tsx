"use client";

import { useLanguage } from "./LanguageProvider";
import { Notice } from "./Notice";

export function NoAccess() {
  const { t } = useLanguage();
  return (
    <div className="page page-narrow">
      <Notice tone="warn">{t.auth.trainingOnly}</Notice>
    </div>
  );
}
