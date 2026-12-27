"use client";

import { statusOf } from "@/lib/store";
import type { TrainingRequest } from "@/lib/types";
import { DecisionSummary } from "./DecisionSummary";
import { useLanguage } from "./LanguageProvider";
import { StatusBadge } from "./StatusBadge";
import { useCourseName } from "./useCourseName";

export function RequestCard({ request }: { request: TrainingRequest }) {
  const { t, tx } = useLanguage();
  const courseName = useCourseName();
  return (
    <article className="sheet">
      <header className="sheet-head">
        <div>
          <h2 dir="auto">{courseName(request)}</h2>
          <p className="muted"><bdi>{tx(request.name)}</bdi> · <bdi dir="ltr">{request.id}</bdi></p>
        </div>
        <StatusBadge status={statusOf(request)} />
      </header>
      <div className="card-body">
        {request.decision ? <DecisionSummary request={request} decision={request.decision} audience="employee" /> : <p>{t.mine.pending}</p>}
      </div>
    </article>
  );
}
