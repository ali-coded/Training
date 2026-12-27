"use client";

import { statusOf } from "@/lib/store";
import type { TrainingRequest } from "@/lib/types";
import { useLanguage } from "./LanguageProvider";
import { StatusBadge } from "./StatusBadge";
import { useCourseName } from "./useCourseName";

export function RequestList({ requests, selectedId, onSelect }: {
  requests: TrainingRequest[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}) {
  const { tx } = useLanguage();
  const courseName = useCourseName();
  return (
    <ul className="request-list">
      {requests.map((r) => (
        <li key={r.id}>
          <button type="button" aria-pressed={r.id === selectedId} onClick={() => onSelect(r.id)}>
            <span className="request-list-top">
              <strong dir="auto">{tx(r.name)}</strong>
              <StatusBadge status={statusOf(r)} />
            </span>
            <span dir="auto">{courseName(r)}</span>
            <bdi className="request-id" dir="ltr">{r.id}</bdi>
          </button>
        </li>
      ))}
    </ul>
  );
}
