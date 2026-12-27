"use client";

import { formatDay } from "@/lib/dates";
import type { Decision, TrainingRequest } from "@/lib/types";
import { useLanguage } from "./LanguageProvider";
import { SignatureImage } from "./SignatureImage";
import { useCourseName } from "./useCourseName";

export function Certificate({ request, decision, issuedOn }: { request: TrainingRequest; decision: Decision; issuedOn: string }) {
  const { t, tx, lang } = useLanguage();
  const courseName = useCourseName();
  const c = t.certificate;
  return (
    <article className="certificate">
      <span className="certificate-sample">{c.sample}</span>
      <h1>{c.title}</h1>
      <p>{c.certifies}</p>
      <p className="certificate-name" dir="auto">{tx(request.name)}</p>
      <p>{c.completed}</p>
      <p className="certificate-course" dir="auto">{courseName(request)}</p>
      <p>
        {decision.startDate && decision.endDate && t.dateRange(formatDay(decision.startDate, lang), formatDay(decision.endDate, lang))}
        {" · "}
        {t.days(request.days)}
      </p>
      <footer>
        <dl>
          <div><dt>{c.number}</dt><dd><bdi dir="ltr">{request.id}</bdi></dd></div>
          <div><dt>{c.issued}</dt><dd>{formatDay(issuedOn, lang)}</dd></div>
        </dl>
        <SignatureImage label={t.training.officerSignature} name={tx(decision.officer)} src={decision.signature} />
      </footer>
    </article>
  );
}
