"use client";

import { completionDay } from "@/lib/status";
import type { TrainingRequest } from "@/lib/types";
import { Button, ButtonLink } from "./Button";
import { Certificate } from "./Certificate";
import { useLanguage } from "./LanguageProvider";

export function CertificateView({ request }: { request?: TrainingRequest }) {
  const { t } = useLanguage();
  const issuedOn = request && completionDay(request);
  return (
    <div className="page certificate-page">
      <div className="button-row no-print">
        {issuedOn && <Button onClick={() => window.print()}>{t.certificate.print}</Button>}
        <ButtonLink variant="secondary" href="/requests">{t.certificate.back}</ButtonLink>
      </div>
      {request?.decision && issuedOn ? (
        <Certificate request={request} decision={request.decision} issuedOn={issuedOn} />
      ) : (
        <p className="empty">{t.certificate.missing}</p>
      )}
    </div>
  );
}
