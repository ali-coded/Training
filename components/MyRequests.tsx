"use client";

import { useRequests } from "@/lib/store";
import { ButtonLink } from "./Button";
import { useLanguage } from "./LanguageProvider";
import { Notice } from "./Notice";
import { PageHeading } from "./PageHeading";
import { RequestCard } from "./RequestCard";

export function MyRequests() {
  const { t } = useLanguage();
  const requests = useRequests();
  return (
    <div className="page page-narrow">
      <PageHeading title={t.mine.title} intro={t.mine.intro} />
      <Notice>{t.mine.noLogin}</Notice>
      {!requests && <p>{t.loading}</p>}
      {requests?.length === 0 && (
        <div className="empty">
          <p>{t.mine.empty}</p>
          <ButtonLink href="/">{t.nav.request}</ButtonLink>
        </div>
      )}
      {requests?.map((r) => <RequestCard key={r.id} request={r} />)}
    </div>
  );
}
