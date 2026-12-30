"use client";

import { formatDay } from "@/lib/dates";
import type { TrainingRequest } from "@/lib/types";
import { useLanguage } from "./LanguageProvider";
import { RequestList } from "./RequestList";

/** One group for each submission day, in the order the requests are given. */
export function RequestsByDay({ title, requests, numbered, selectedId, onSelect }: {
  title: string;
  requests: TrainingRequest[];
  /** Shows each request's place in the queue. */
  numbered?: boolean;
  selectedId: string | null;
  onSelect: (id: string) => void;
}) {
  const { t, lang } = useLanguage();
  if (requests.length === 0) return null;
  const days = [...new Set(requests.map((r) => r.submittedOn))];
  return (
    <section className="day-groups">
      <h2>{title}</h2>
      {days.map((day) => {
        const group = requests.filter((r) => r.submittedOn === day);
        return (
          <div key={day}>
            <h3 className="day-title">
              <span>{formatDay(day, lang)}</span>
              <span className="muted">{t.training.count(group.length)}</span>
            </h3>
            <RequestList requests={group} firstNumber={numbered ? requests.indexOf(group[0]) + 1 : undefined} selectedId={selectedId} onSelect={onSelect} />
          </div>
        );
      })}
    </section>
  );
}
