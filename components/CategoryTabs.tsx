"use client";

import { categories } from "@/lib/catalog";
import type { TrainingRequest } from "@/lib/types";
import { useLanguage } from "./LanguageProvider";

/** One button for each job category, with the number of requests waiting in it. */
export function CategoryTabs({ requests, current, onChoose }: {
  requests: TrainingRequest[];
  current: string;
  onChoose: (id: string) => void;
}) {
  const { t, lang } = useLanguage();
  const tabs = categories.map((c) => ({ id: c.id, label: c[lang] }));
  // Requests sent before the category field existed.
  if (requests.some((r) => !r.category)) tabs.push({ id: "", label: t.training.noCategory });
  return (
    <div className="category-tabs" role="group" aria-label={t.form.category}>
      {tabs.map(({ id, label }) => {
        const waiting = requests.filter((r) => r.category === id && !r.decision).length;
        return (
          <button key={id} type="button" aria-pressed={id === current} onClick={() => onChoose(id)}>
            <span>{label}</span>
            <span className="category-count" aria-label={`${t.training.summary.waiting}: ${waiting}`}>{waiting}</span>
          </button>
        );
      })}
    </div>
  );
}
