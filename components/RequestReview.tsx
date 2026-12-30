"use client";

import { categories, departments, findOption, specializations } from "@/lib/catalog";
import { formatDay } from "@/lib/dates";
import { statusOf } from "@/lib/status";
import type { TrainingRequest } from "@/lib/types";
import { DecisionForm } from "./DecisionForm";
import { DecisionSummary } from "./DecisionSummary";
import { DetailList } from "./DetailList";
import { FinishCourse } from "./FinishCourse";
import { useLanguage } from "./LanguageProvider";
import { Section } from "./Section";
import { SignatureImage } from "./SignatureImage";
import { StatusBadge } from "./StatusBadge";

export function RequestReview({ request }: { request: TrainingRequest }) {
  const { t, tx, lang } = useLanguage();
  const status = statusOf(request);
  return (
    <article className="sheet">
      <header className="sheet-head">
        <h2 dir="auto">{request.name}</h2>
        <StatusBadge status={status} />
      </header>
      <Section title={t.training.details}>
        <DetailList
          items={[
            { label: t.auth.email, value: request.email, numeric: true },
            { label: t.form.civilId, value: request.civilId, numeric: true },
            { label: t.form.phone, value: request.phone, numeric: true },
            { label: t.form.category, value: findOption(categories, request.category)?.[lang] ?? t.training.noCategory },
            { label: t.form.department, value: findOption(departments, request.department)?.[lang] ?? "" },
            { label: t.form.specialization, value: findOption(specializations, request.specialization)?.[lang] ?? "" },
            { label: t.form.courseName, value: tx(request.course) },
            { label: t.form.duration, value: t.days(request.days) },
            { label: t.form.sentText, value: request.id, numeric: true },
            { label: t.training.submittedOn, value: formatDay(request.submittedOn, lang) },
          ]}
        />
        <div className="signature-images">
          <SignatureImage label={t.form.employeeSignature} name={request.name} src={request.employeeSignature} />
          <SignatureImage label={t.form.managerSignature} name={request.manager} src={request.managerSignature} />
        </div>
      </Section>
      {request.decision ? (
        <Section title={t.training.decision}>
          <DecisionSummary request={request} decision={request.decision} audience="officer" />
          {status === "approved" && request.decision.endDate && <FinishCourse id={request.id} endDate={request.decision.endDate} />}
        </Section>
      ) : (
        <DecisionForm request={request} />
      )}
    </article>
  );
}
