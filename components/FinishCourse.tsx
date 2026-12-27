"use client";

import { useState } from "react";
import { today } from "@/lib/dates";
import { completeCourse } from "@/lib/store";
import { Button } from "./Button";
import { useLanguage } from "./LanguageProvider";
import { Notice } from "./Notice";

/** The certificate can only be sent by hand from the last day of the course. */
export function FinishCourse({ id, endDate }: { id: string; endDate: string }) {
  const { t } = useLanguage();
  const [failed, setFailed] = useState(false);
  if (today() < endDate) return <p className="muted">{t.training.autoCertificate}</p>;
  return (
    <div className="stack">
      <p className="muted">{t.training.finishHint}</p>
      {failed && <Notice tone="bad" alert>{t.saveError}</Notice>}
      <Button variant="secondary" onClick={() => setFailed(!completeCourse(id))}>{t.training.finish}</Button>
    </div>
  );
}
