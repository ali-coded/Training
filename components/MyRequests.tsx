"use client";

import type { TrainingRequest } from "@/lib/types";
import { ButtonLink } from "./Button";
import { useLanguage } from "./LanguageProvider";
import { PageHeading } from "./PageHeading";
import { RequestCard } from "./RequestCard";

export function MyRequests({ requests }: { requests: TrainingRequest[] }) {
  const { t } = useLanguage();
  return (
    <div className="page page-narrow">
      <PageHeading title={t.mine.title} intro={t.mine.intro} />
      {requests.length === 0 && (
        <div className="empty">
          <p>{t.mine.empty}</p>
          <ButtonLink href="/request">{t.nav.request}</ButtonLink>
        </div>
      )}
      {requests.map((r) => <RequestCard key={r.id} request={r} />)}
    </div>
  );
}
