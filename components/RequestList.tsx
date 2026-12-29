"use client";

import { statusOf } from "@/lib/status";
import type { TrainingRequest } from "@/lib/types";
import { useLanguage } from "./LanguageProvider";
import { StatusBadge } from "./StatusBadge";

export function RequestList({ requests, selectedId, onSelect }: {
  requests: TrainingRequest[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}) {
  const { tx } = useLanguage();
  return (
    <ul className="request-list">
      {requests.map((r) => (
        <li key={r.id}>
          <button type="button" aria-pressed={r.id === selectedId} onClick={() => onSelect(r.id)}>
            <span className="request-list-top">
              <strong dir="auto">{r.name}</strong>
              <StatusBadge status={statusOf(r)} />
            </span>
            <span dir="auto">{tx(r.course)}</span>
            <bdi className="request-id" dir="ltr">{r.id}</bdi>
          </button>
        </li>
      ))}
    </ul>
  );
}
