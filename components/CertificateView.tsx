"use client";

import { completionDay, useRequests } from "@/lib/store";
import { Button, ButtonLink } from "./Button";
import { Certificate } from "./Certificate";
import { useLanguage } from "./LanguageProvider";

export function CertificateView({ id }: { id: string }) {
  const { t } = useLanguage();
  const requests = useRequests();
  if (!requests) return <p className="page">{t.loading}</p>;
  const request = requests.find((r) => r.id === id);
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
