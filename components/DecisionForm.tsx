"use client";

import { useRef, useState, useTransition } from "react";
import { flushSync } from "react-dom";
import { decideRequest } from "@/app/actions";
import { specializationMatch } from "@/lib/catalog";
import { addDays, today } from "@/lib/dates";
import { formatHijri } from "@/lib/hijri";
import type { Decision, TrainingRequest } from "@/lib/types";
import { checkIds, emptyDecision, hasErrors, validateDecision, type DecisionInput, type Errors } from "@/lib/validation";
import { Button } from "./Button";
import { CheckField, TextAreaField, TextField } from "./Field";
import { focusFirstError } from "./focusFirstError";
import { useLanguage } from "./LanguageProvider";
import { Notice } from "./Notice";
import { Section } from "./Section";
import { SignaturePad } from "./SignaturePad";

type Values = DecisionInput;
type Key = keyof Values;

export function DecisionForm({ request }: { request: TrainingRequest }) {
  const { t, lang } = useLanguage();
  const d = t.training;
  const form = useRef<HTMLDivElement>(null);
  const [values, setValues] = useState<Values>(emptyDecision);
  const [errors, setErrors] = useState<Errors<Key>>({});
  const [saveFailed, setSaveFailed] = useState(false);
  const [saving, startSaving] = useTransition();

  function set(change: Partial<Values>) {
    setValues((old) => ({ ...old, ...change }));
    setErrors((old) => Object.fromEntries(Object.entries(old).filter(([key]) => !(key in change))));
  }

  function chooseStart(startDate: string) {
    set(startDate ? { startDate, endDate: addDays(startDate, request.days - 1) } : { startDate });
  }

  function decide(outcome: Decision["outcome"]) {
    const found = validateDecision(values, outcome);
    flushSync(() => setErrors(found));
    if (hasErrors(found)) {
      focusFirstError(form.current);
      return;
    }
    startSaving(async () => {
      const saved = await decideRequest(request.id, outcome, values).catch(() => false);
      setSaveFailed(!saved);
      if (saved) window.scrollTo(0, 0);
    });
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
              checked={values[id]}
              error={errors[id]}
              onValue={(checked) => set({ [id]: checked })}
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
        {hasErrors(errors) && <Notice tone="bad" alert>{d.fix}</Notice>}
        {saveFailed && <Notice tone="bad" alert>{t.saveError}</Notice>}
        <p className="field-hint">{d.fullHint}</p>
        <div className="button-row">
          <Button disabled={saving} onClick={() => decide("approved")}>{saving ? t.saving : d.approve}</Button>
          <Button variant="danger" disabled={saving} onClick={() => decide("rejected")}>{d.reject}</Button>
          <Button variant="secondary" disabled={saving} onClick={() => decide("full")}>{d.full}</Button>
        </div>
      </div>
    </div>
  );
}
