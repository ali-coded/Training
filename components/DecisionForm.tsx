"use client";

import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import { specializationMatch } from "@/lib/catalog";
import { addDays, today } from "@/lib/dates";
import { formatHijri } from "@/lib/hijri";
import { decideRequest } from "@/lib/store";
import type { CheckId, Decision, TrainingRequest } from "@/lib/types";
import type { Errors } from "@/lib/validation";
import { Button } from "./Button";
import { CheckField, TextAreaField, TextField } from "./Field";
import { focusFirstError } from "./focusFirstError";
import { useLanguage } from "./LanguageProvider";
import { Notice } from "./Notice";
import { Section } from "./Section";
import { SignaturePad } from "./SignaturePad";

const checkIds: CheckId[] = ["specialization", "forms", "signatures"];
const empty = { venue: "", startDate: "", endDate: "", reason: "", officer: "", signature: "" };
type Values = typeof empty;
type Key = keyof Values | CheckId;

export function DecisionForm({ request }: { request: TrainingRequest }) {
  const { t, lang } = useLanguage();
  const d = t.training;
  const form = useRef<HTMLDivElement>(null);
  const [checks, setChecks] = useState<Record<CheckId, boolean>>({ specialization: false, forms: false, signatures: false });
  const [values, setValues] = useState<Values>(empty);
  const [errors, setErrors] = useState<Errors<Key>>({});
  const [saveFailed, setSaveFailed] = useState(false);

  function clearErrors(keys: string[]) {
    setErrors((old) => Object.fromEntries(Object.entries(old).filter(([key]) => !keys.includes(key))));
  }

  function set(change: Partial<Values>) {
    setValues((old) => ({ ...old, ...change }));
    clearErrors(Object.keys(change));
  }

  function chooseStart(startDate: string) {
    set(startDate ? { startDate, endDate: addDays(startDate, request.days - 1) } : { startDate });
  }

  function validate(outcome: Decision["outcome"]): Errors<Key> {
    const found: Errors<Key> = {};
    if (outcome === "approved") {
      for (const id of checkIds) if (!checks[id]) found[id] = "checks";
      for (const key of ["venue", "startDate", "endDate"] as const) if (!values[key].trim()) found[key] = "required";
      if (values.startDate && values.startDate < today()) found.startDate = "startInPast";
      if (values.startDate && values.endDate && values.endDate < values.startDate) found.endDate = "endBeforeStart";
    } else if (!values.reason.trim()) {
      found.reason = "required";
    }
    if (!values.officer.trim()) found.officer = "required";
    if (!values.signature) found.signature = "signature";
    return found;
  }

  function decide(outcome: Decision["outcome"]) {
    const found = validate(outcome);
    flushSync(() => setErrors(found));
    if (Object.keys(found).length) {
      focusFirstError(form.current);
      return;
    }
    const signed = { outcome, officer: values.officer.trim(), signature: values.signature, decidedOn: today() };
    const saved = decideRequest(
      request.id,
      outcome === "approved"
        ? { ...signed, venue: values.venue.trim(), startDate: values.startDate, endDate: values.endDate }
        : { ...signed, reason: values.reason.trim() },
    );
    setSaveFailed(!saved);
    if (saved) window.scrollTo(0, 0);
  }

  const match = specializationMatch(request);

  return (
    <div ref={form}>
      <Section title={d.review}>
        <Notice tone={match === "match" ? "good" : "warn"}>{d.match[match]}</Notice>
        <div className="stack">
          {checkIds.map((id) => (
            <CheckField
              key={id}
              label={d.checks[id]}
              checked={checks[id]}
              error={errors[id]}
              onValue={(checked) => {
                setChecks((old) => ({ ...old, [id]: checked }));
                clearErrors([id]);
              }}
            />
          ))}
        </div>
      </Section>

      <Section title={d.schedule} hint={d.scheduleHint}>
        <TextField wide label={d.venue} placeholder={d.venuePlaceholder} value={values.venue} error={errors.venue} onValue={(venue) => set({ venue })} maxLength={100} autoComplete="off" />
        <TextField type="date" label={d.start} hint={values.startDate && formatHijri(values.startDate, lang)} value={values.startDate} min={today()} error={errors.startDate} onValue={chooseStart} />
        <TextField type="date" label={d.end} hint={values.endDate && formatHijri(values.endDate, lang)} value={values.endDate} min={values.startDate || undefined} error={errors.endDate} onValue={(endDate) => set({ endDate })} />
      </Section>

      <Section title={d.decision}>
        <TextAreaField wide label={d.reason} hint={d.reasonHint} value={values.reason} error={errors.reason} onValue={(reason) => set({ reason })} maxLength={300} />
        <TextField wide label={d.officer} value={values.officer} error={errors.officer} onValue={(officer) => set({ officer })} maxLength={80} autoComplete="off" />
        <SignaturePad label={d.officerSignature} value={values.signature} typedName={values.officer} error={errors.signature} onValue={(signature) => set({ signature })} />
      </Section>

      <div className="sheet-foot">
        {Object.keys(errors).length > 0 && <Notice tone="bad" alert>{d.fix}</Notice>}
        {saveFailed && <Notice tone="bad" alert>{t.saveError}</Notice>}
        <div className="button-row">
          <Button onClick={() => decide("approved")}>{d.approve}</Button>
          <Button variant="danger" onClick={() => decide("rejected")}>{d.reject}</Button>
        </div>
      </div>
    </div>
  );
}
