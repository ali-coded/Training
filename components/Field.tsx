"use client";

import { useId } from "react";
import type { ErrorKey } from "@/lib/validation";
import { useLanguage } from "./LanguageProvider";

type Shared = { label: string; hint?: string; error?: ErrorKey; wide?: boolean };

/** Label, control, hint and error message, wired together for screen readers. */
function useField({ hint, error }: Pick<Shared, "hint" | "error">) {
  const id = useId();
  const noteId = `${id}-note`;
  return {
    id,
    noteId,
    control: { id, "aria-invalid": Boolean(error), "aria-describedby": hint || error ? noteId : undefined },
  };
}

function Frame({ id, noteId, label, hint, error, wide, children }: Shared & { id: string; noteId: string; children: React.ReactNode }) {
  const { t } = useLanguage();
  return (
    <div className={wide ? "field field-wide" : "field"}>
      <label htmlFor={id}>{label}</label>
      {children}
      {error ? <p id={noteId} className="field-error">{t.errors[error]}</p> : hint && <p id={noteId} className="field-hint">{hint}</p>}
    </div>
  );
}

export function TextField({ label, hint, error, wide, onValue, ...input }: Shared & { onValue: (value: string) => void } & Omit<React.ComponentProps<"input">, "onChange">) {
  const { control, ...ids } = useField({ hint, error });
  return (
    <Frame {...ids} {...{ label, hint, error, wide }}>
      <input {...input} {...control} onChange={(e) => onValue(e.target.value)} />
    </Frame>
  );
}

export function TextAreaField({ label, hint, error, wide, onValue, ...input }: Shared & { onValue: (value: string) => void } & Omit<React.ComponentProps<"textarea">, "onChange">) {
  const { control, ...ids } = useField({ hint, error });
  return (
    <Frame {...ids} {...{ label, hint, error, wide }}>
      <textarea rows={3} dir="auto" {...input} {...control} onChange={(e) => onValue(e.target.value)} />
    </Frame>
  );
}

export function SelectField({ label, hint, error, wide, value, options, onValue }: Shared & {
  value: string;
  options: { id: string; label: string }[];
  onValue: (value: string) => void;
}) {
  const { t } = useLanguage();
  const { control, ...ids } = useField({ hint, error });
  return (
    <Frame {...ids} {...{ label, hint, error, wide }}>
      <select {...control} value={value} onChange={(e) => onValue(e.target.value)}>
        <option value="" disabled>{t.form.choose}</option>
        {options.map((o) => <option key={o.id} value={o.id}>{o.label}</option>)}
      </select>
    </Frame>
  );
}

export function CheckField({ label, checked, error, onValue }: { label: string; checked: boolean; error?: ErrorKey; onValue: (checked: boolean) => void }) {
  const { t } = useLanguage();
  const { control, noteId } = useField({ error });
  return (
    <div className="check-field">
      <label>
        <input type="checkbox" {...control} checked={checked} onChange={(e) => onValue(e.target.checked)} />
        <span>{label}</span>
      </label>
      {error && <p id={noteId} className="field-error">{t.errors[error]}</p>}
    </div>
  );
}
