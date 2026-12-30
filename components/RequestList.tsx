"use client";

import { statusOf } from "@/lib/status";
import type { TrainingRequest } from "@/lib/types";
import { useLanguage } from "./LanguageProvider";
import { StatusBadge } from "./StatusBadge";

export function RequestList({ requests, firstNumber, selectedId, onSelect }: {
  requests: TrainingRequest[];
  /** Place in the queue of the first request; left out when the order does not matter. */
  firstNumber?: number;
  selectedId: string | null;
  onSelect: (id: string) => void;
}) {
  const { tx } = useLanguage();
  return (
    <ul className="request-list">
      {requests.map((r, i) => (
        <li key={r.id}>
          <button type="button" aria-pressed={r.id === selectedId} onClick={() => onSelect(r.id)}>
            <span className="request-list-top">
              <strong>{firstNumber !== undefined && <span className="queue-number">{firstNumber + i}</span>}<bdi>{r.name}</bdi></strong>
              <StatusBadge status={statusOf(r)} />
            </span>
            <bdi className="request-email" dir="ltr">{r.email}</bdi>
            <span dir="auto">{tx(r.course)}</span>
            <bdi className="request-id" dir="ltr">{r.id}</bdi>
          </button>
        </li>
      ))}
    </ul>
  );
}
