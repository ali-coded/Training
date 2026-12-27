"use client";

import { useState } from "react";
import { statusOf, useRequests } from "@/lib/store";
import { Button } from "./Button";
import { useLanguage } from "./LanguageProvider";
import { PageHeading } from "./PageHeading";
import { RequestList } from "./RequestList";
import { RequestReview } from "./RequestReview";

export function TrainingDesk() {
  const { t } = useLanguage();
  const requests = useRequests();
  const [selectedId, setSelectedId] = useState<string | null>(null);

  function select(id: string | null) {
    setSelectedId(id);
    window.scrollTo(0, 0);
  }

  if (!requests) return <p className="page">{t.loading}</p>;
  const selected = requests.find((r) => r.id === selectedId);
  const waiting = requests.filter((r) => statusOf(r) === "pending").length;

  return (
    <div className="page">
      <PageHeading title={t.training.title} intro={t.training.intro} />
      <div className="desk" data-open={Boolean(selected)}>
        <aside className="desk-list">
          <h2>{t.training.list}</h2>
          <p className="muted">{t.training.waiting(waiting)}</p>
          <RequestList requests={requests} selectedId={selectedId} onSelect={select} />
        </aside>
        <div className="desk-detail">
          {selected ? (
            <>
              <div className="desk-back">
                <Button variant="quiet" onClick={() => select(null)}>{t.training.back}</Button>
              </div>
              <RequestReview key={selected.id} request={selected} />
            </>
          ) : (
            <p className="empty">{t.training.pick}</p>
          )}
        </div>
      </div>
    </div>
  );
}
