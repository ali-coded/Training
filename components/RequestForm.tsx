"use client";

import { useRef, useState, useTransition } from "react";
import { flushSync } from "react-dom";
import { submitRequest } from "@/app/actions";
import { categories, departments, OTHER, specializations } from "@/lib/catalog";
import type { Course } from "@/lib/types";
import { digitsOnly, emptyRequest, hasErrors, validateRequest, type Errors, type RequestInput } from "@/lib/validation";
import { Button } from "./Button";
import { CheckField, SelectField, TextField } from "./Field";
import { focusFirstError } from "./focusFirstError";
import { useLanguage } from "./LanguageProvider";
import { Notice } from "./Notice";
import { PageHeading } from "./PageHeading";
import { RequestSent } from "./RequestSent";
import { Section } from "./Section";
import { SignaturePad } from "./SignaturePad";

type Values = RequestInput;
type Key = keyof Values;

export function RequestForm({ courses }: { courses: Course[] }) {
  const { t, lang } = useLanguage();
  const f = t.form;
  const form = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState<Values>(emptyRequest);
  const [errors, setErrors] = useState<Errors<Key>>({});
  const [saveFailed, setSaveFailed] = useState(false);
  const [sentId, setSentId] = useState<string | null>(null);
  const [saving, startSaving] = useTransition();

  function set(change: Partial<Values>) {
    setValues((old) => ({ ...old, ...change }));
    setErrors((old) => {
      const next = { ...old };
      for (const key of Object.keys(change) as Key[]) delete next[key];
      return next;
    });
  }

  function chooseCourse(id: string) {
    const course = courses.find((c) => c.id === id);
    set(course ? { course: id, customCourse: "", days: String(course.days) } : { course: id });
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const found = validateRequest(values);
    if (hasErrors(found)) {
      flushSync(() => setErrors(found));
      focusFirstError(form.current);
      return;
    }
    startSaving(async () => {
      const id = await submitRequest(values).catch(() => null);
      setSaveFailed(!id);
      if (id) {
        setSentId(id);
        window.scrollTo(0, 0);
      }
    });
  }

  if (sentId) {
    return (
      <RequestSent
        id={sentId}
        onAnother={() => {
          setValues(emptyRequest);
          setSentId(null);
        }}
      />
    );
  }

  const localized = (list: { id: string; ar: string; en: string }[]) => list.map((o) => ({ id: o.id, label: o[lang] }));

  return (
    <div className="page page-narrow">
      <PageHeading title={f.title} intro={f.intro} />
      <Notice>{t.demoNote}</Notice>
      <form ref={form} className="sheet" onSubmit={submit} noValidate>
        <Section title={f.employee}>
          <TextField wide label={f.name} placeholder={f.namePlaceholder} value={values.name} error={errors.name} onValue={(name) => set({ name })} maxLength={80} autoComplete="off" />
          <TextField wide label={t.auth.email} hint={f.emailHint} type="email" value={values.email} error={errors.email} onValue={(email) => set({ email })} maxLength={100} autoComplete="off" dir="ltr" />
          <TextField label={f.civilId} hint={f.civilIdHint} value={values.civilId} error={errors.civilId} onValue={(v) => set({ civilId: digitsOnly(v, 12) })} inputMode="numeric" autoComplete="off" dir="ltr" />
          <TextField label={f.phone} hint={f.phoneHint} value={values.phone} error={errors.phone} onValue={(v) => set({ phone: digitsOnly(v, 8) })} type="tel" autoComplete="off" dir="ltr" />
          <SelectField wide label={f.category} value={values.category} error={errors.category} options={localized(categories)} onValue={(category) => set({ category })} />
          <SelectField label={f.department} value={values.department} error={errors.department} options={localized(departments)} onValue={(department) => set({ department })} />
          <SelectField label={f.specialization} value={values.specialization} error={errors.specialization} options={localized(specializations)} onValue={(specialization) => set({ specialization })} />
        </Section>

        <Section title={f.course}>
          <SelectField label={f.courseName} value={values.course} error={errors.course} options={[...localized(courses), { id: OTHER, label: f.other }]} onValue={chooseCourse} />
          <TextField label={f.duration} value={values.days} error={errors.days} onValue={(v) => set({ days: digitsOnly(v, 3) })} inputMode="numeric" autoComplete="off" dir="ltr" />
          {values.course === OTHER && (
            <TextField wide label={f.customCourse} value={values.customCourse} error={errors.customCourse} onValue={(customCourse) => set({ customCourse })} maxLength={100} autoComplete="off" />
          )}
        </Section>

        <Section title={f.pledge}>
          <p className="pledge">{f.pledgeText}</p>
          <CheckField label={f.pledgeAgree} checked={values.pledge} error={errors.pledge} onValue={(pledge) => set({ pledge })} />
          <SignaturePad label={f.employeeSignature} value={values.employeeSignature} typedName={values.name} error={errors.employeeSignature} onValue={(employeeSignature) => set({ employeeSignature })} />
        </Section>

        <Section title={f.manager} hint={f.managerText}>
          <TextField wide label={f.managerName} value={values.manager} error={errors.manager} onValue={(manager) => set({ manager })} maxLength={80} autoComplete="off" />
          <SignaturePad label={f.managerSignature} value={values.managerSignature} typedName={values.manager} error={errors.managerSignature} onValue={(managerSignature) => set({ managerSignature })} />
        </Section>

        <div className="sheet-foot">
          {hasErrors(errors) && <Notice tone="bad" alert>{f.fix}</Notice>}
          {saveFailed && <Notice tone="bad" alert>{t.saveError}</Notice>}
          <Button type="submit" disabled={saving}>{saving ? t.saving : f.submit}</Button>
        </div>
      </form>
    </div>
  );
}
