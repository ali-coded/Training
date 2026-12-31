"use client";

import { today } from "@/lib/dates";
import type { TrainingRequest } from "@/lib/types";
import { useLanguage } from "./LanguageProvider";

/** The numbers at the top of the training department page. */
export function DeskSummary({ requests }: { requests: TrainingRequest[] }) {
  const { t } = useLanguage();
  const s = t.training.summary;
  const items = [
    { label: s.waiting, value: requests.filter((r) => !r.decision).length },
    { label: s.today, value: requests.filter((r) => r.submittedOn === today()).length },
    { label: s.approved, value: requests.filter((r) => r.decision?.outcome === "approved").length },
    { label: s.rejected, value: requests.filter((r) => r.decision?.outcome === "rejected").length },
    { label: t.status.full, value: requests.filter((r) => r.decision?.outcome === "full").length },
  ];
  return (
    <dl className="desk-summary">
      {items.map(({ label, value }) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
