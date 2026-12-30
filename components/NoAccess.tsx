"use client";

import { ButtonLink } from "./Button";
import { useLanguage } from "./LanguageProvider";
import { Notice } from "./Notice";

export function NoAccess() {
  const { t } = useLanguage();
  return (
    <div className="page page-narrow">
      <Notice tone="warn">{t.auth.trainingOnly}</Notice>
      <div className="button-row"><ButtonLink href="/request">{t.auth.employeeSite}</ButtonLink></div>
    </div>
  );
}
