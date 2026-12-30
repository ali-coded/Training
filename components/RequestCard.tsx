"use client";

import { statusOf } from "@/lib/status";
import type { TrainingRequest } from "@/lib/types";
import { DecisionSummary } from "./DecisionSummary";
import { useLanguage } from "./LanguageProvider";
import { StatusBadge } from "./StatusBadge";

export function RequestCard({ request }: { request: TrainingRequest }) {
  const { t, tx } = useLanguage();
  return (
    <article className="sheet">
      <header className="sheet-head">
        <div>
          <h2 dir="auto">{tx(request.course)}</h2>
          <p className="muted"><bdi>{request.name}</bdi> · <bdi dir="ltr">{request.id}</bdi></p>
          <bdi className="request-email" dir="ltr">{request.email}</bdi>
        </div>
        <StatusBadge status={statusOf(request)} />
      </header>
      <div className="card-body">
        {request.decision ? <DecisionSummary request={request} decision={request.decision} audience="employee" /> : <p>{t.mine.pending}</p>}
      </div>
    </article>
  );
}
