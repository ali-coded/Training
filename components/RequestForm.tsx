"use client";

import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import { courses, departments, OTHER, specializations } from "@/lib/catalog";
import { addRequest } from "@/lib/store";
import { digitsOnly, isCivilId, isDays, isPhone, type Errors } from "@/lib/validation";
import { Button } from "./Button";
import { CheckField, SelectField, TextField } from "./Field";
import { focusFirstError } from "./focusFirstError";
import { useLanguage } from "./LanguageProvider";
import { Notice } from "./Notice";
import { PageHeading } from "./PageHeading";
import { RequestSent } from "./RequestSent";
import { Section } from "./Section";
import { SignaturePad } from "./SignaturePad";

const empty = {
  name: "",
  civilId: "",
  phone: "",
  department: "",
  specialization: "",
  course: "",
  customCourse: "",
  days: "",
  pledge: false,
  employeeSignature: "",
  manager: "",
  managerSignature: "",
};

type Values = typeof empty;
type Key = keyof Values;

function validate(v: Values): Errors<Key> {
  const errors: Errors<Key> = {};
  for (const key of ["name", "department", "specialization", "course", "manager"] as const) {
    if (!v[key].trim()) errors[key] = "required";
  }
  if (!isCivilId(v.civilId)) errors.civilId = "civilId";
  if (!isPhone(v.phone)) errors.phone = "phone";
  if (v.course === OTHER && !v.customCourse.trim()) errors.customCourse = "required";
  if (!isDays(v.days)) errors.days = "days";
  if (!v.pledge) errors.pledge = "pledge";
  if (!v.employeeSignature) errors.employeeSignature = "signature";
  if (!v.managerSignature) errors.managerSignature = "signature";
  return errors;
}

export function RequestForm() {
  const { t, lang } = useLanguage();
  const f = t.form;
  const form = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState<Values>(empty);
  const [errors, setErrors] = useState<Errors<Key>>({});
  const [saveFailed, setSaveFailed] = useState(false);
  const [sentId, setSentId] = useState<string | null>(null);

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
    const found = validate(values);
    if (Object.keys(found).length) {
      flushSync(() => setErrors(found));
      focusFirstError(form.current);
      return;
    }
    const id = addRequest({
      name: values.name.trim(),
      civilId: values.civilId,
      phone: values.phone,
      department: values.department,
      specialization: values.specialization,
      course: values.course,
      customCourse: values.course === OTHER ? values.customCourse.trim() : undefined,
      days: Number(values.days),
      employeeSignature: values.employeeSignature,
      manager: values.manager.trim(),
      managerSignature: values.managerSignature,
    });
    setSaveFailed(!id);
    if (id) {
      setSentId(id);
      window.scrollTo(0, 0);
    }
  }

  if (sentId) {
    return (
      <RequestSent
        id={sentId}
        onAnother={() => {
          setValues(empty);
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
          <TextField label={f.civilId} hint={f.civilIdHint} value={values.civilId} error={errors.civilId} onValue={(v) => set({ civilId: digitsOnly(v, 12) })} inputMode="numeric" autoComplete="off" dir="ltr" />
          <TextField label={f.phone} hint={f.phoneHint} value={values.phone} error={errors.phone} onValue={(v) => set({ phone: digitsOnly(v, 8) })} type="tel" autoComplete="off" dir="ltr" />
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
          {Object.keys(errors).length > 0 && <Notice tone="bad" alert>{f.fix}</Notice>}
          {saveFailed && <Notice tone="bad" alert>{t.saveError}</Notice>}
          <Button type="submit">{f.submit}</Button>
        </div>
      </form>
    </div>
  );
}
