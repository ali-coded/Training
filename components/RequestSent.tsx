"use client";

import { Button, ButtonLink } from "./Button";
import { useLanguage } from "./LanguageProvider";

export function RequestSent({ id, onAnother }: { id: string; onAnother: () => void }) {
  const { t } = useLanguage();
  return (
    <div className="page page-narrow">
      <div className="sheet sent" role="status">
        <h1>{t.form.sentTitle}</h1>
        <p>{t.form.sentText}: <strong><bdi dir="ltr">{id}</bdi></strong></p>
        <div className="button-row">
          <ButtonLink href="/requests">{t.form.follow}</ButtonLink>
          <Button variant="secondary" onClick={onAnother}>{t.form.another}</Button>
        </div>
      </div>
    </div>
  );
}
