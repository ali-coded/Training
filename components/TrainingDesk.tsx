"use client";

import { useState } from "react";
import { categories } from "@/lib/catalog";
import type { TrainingRequest } from "@/lib/types";
import { Button } from "./Button";
import { CategoryTabs } from "./CategoryTabs";
import { DeskSummary } from "./DeskSummary";
import { useLanguage } from "./LanguageProvider";
import { PageHeading } from "./PageHeading";
import { RequestReview } from "./RequestReview";
import { RequestsByDay } from "./RequestsByDay";

export function TrainingDesk({ requests: all }: { requests: TrainingRequest[] }) {
  const { t } = useLanguage();
  const [category, setCategory] = useState(categories[0].id);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  function select(id: string | null) {
    setSelectedId(id);
    window.scrollTo(0, 0);
  }

  function chooseCategory(id: string) {
    setCategory(id);
    setSelectedId(null);
  }

  // Each category stands alone, with its own numbers and its own queue.
  const requests = all.filter((r) => r.category === category);
  const selected = requests.find((r) => r.id === selectedId);
  // First come, first served: the oldest waiting request is number 1.
  const waiting = requests.filter((r) => !r.decision).reverse();
  const decided = requests.filter((r) => r.decision);

  return (
    <div className="page">
      <PageHeading title={t.training.title} intro={t.training.intro} />
      <CategoryTabs requests={all} current={category} onChoose={chooseCategory} />
      <DeskSummary requests={requests} />
      <div className="desk" data-open={Boolean(selected)}>
        <aside className="desk-list">
          {waiting.length === 0 && requests.length > 0 && <p className="muted">{t.training.noneWaiting}</p>}
          <RequestsByDay title={t.training.queue} requests={waiting} numbered selectedId={selectedId} onSelect={select} />
          <RequestsByDay title={t.training.decided} requests={decided} selectedId={selectedId} onSelect={select} />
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
            <p className="empty">{requests.length ? t.training.pick : t.training.emptyCategory}</p>
          )}
        </div>
      </div>
    </div>
  );
}
