"use client";

import { formatDay } from "@/lib/dates";
import { statusOf } from "@/lib/status";
import type { Decision, TrainingRequest } from "@/lib/types";
import { ButtonLink } from "./Button";
import { DetailList, type Detail } from "./DetailList";
import { useLanguage } from "./LanguageProvider";
import { Notice } from "./Notice";
import { SignatureImage } from "./SignatureImage";

export function DecisionSummary({ request, decision, audience }: {
  request: TrainingRequest;
  decision: Decision;
  audience: "employee" | "officer";
}) {
  const { t, lang } = useLanguage();
  const status = statusOf(request);
  const start = decision.startDate ? formatDay(decision.startDate, lang) : "";
  const end = decision.endDate ? formatDay(decision.endDate, lang) : "";

  const items: Detail[] = [{ label: t.decisionInfo.decidedOn, value: formatDay(decision.decidedOn, lang) }];
  if (decision.outcome === "approved") {
    items.push(
      { label: t.training.venue, value: decision.venue ?? "" },
      { label: t.decisionInfo.dates, value: t.dateRange(start, end) },
      { label: t.form.duration, value: t.days(request.days) },
    );
  } else if (decision.outcome === "rejected") {
    items.push({ label: t.training.reason, value: decision.reason ?? "" });
  }

  return (
    <div className="stack">
      {status === "approved" && (
        <Notice tone="good" title={t.exemption.title}>
          {audience === "employee" ? t.exemption.text(start, end) : t.exemption.officerText(start, end)}
        </Notice>
      )}
      {status === "full" && (
        <Notice tone="warn" title={t.status.full}>{audience === "employee" ? t.mine.full : t.training.fullNote}</Notice>
      )}
      {status === "completed" && (
        <Notice tone="good" title={audience === "employee" ? t.mine.certificateReady : t.status.completed}>
          <ButtonLink href={`/certificate/${request.id}`} target={audience === "officer" ? "_blank" : undefined}>{t.mine.certificate}</ButtonLink>
        </Notice>
      )}
      <DetailList items={items} />
      <SignatureImage label={t.training.officerSignature} name={decision.officer} src={decision.signature} />
    </div>
  );
}
