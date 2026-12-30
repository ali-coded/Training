"use client";

import { useState, useTransition } from "react";
import { chooseManager } from "@/app/profile/actions";
import type { Person, PersonWithManager } from "@/lib/types";
import { Button } from "./Button";
import { SelectField } from "./Field";
import { useLanguage } from "./LanguageProvider";
import { Notice } from "./Notice";
import { PersonLine } from "./PersonLine";

const NONE = "none";

export function ManagerRow({ person, people }: { person: PersonWithManager; people: Person[] }) {
  const { t } = useLanguage();
  const saved = person.managerId ?? NONE;
  const [choice, setChoice] = useState(saved);
  const [result, setResult] = useState<boolean>();
  const [busy, start] = useTransition();
  const options = [
    { id: NONE, label: t.people.none },
    ...people.filter((p) => p.id !== person.id).map((p) => ({ id: p.id, label: p.name ? `${p.name} (${p.email})` : p.email })),
  ];
  const save = () => start(async () => setResult(await chooseManager(person.id, choice === NONE ? null : choice).catch(() => false)));

  return (
    <li className="sheet manager-row">
      <PersonLine person={person} />
      <SelectField label={t.people.manager} value={choice} options={options} onValue={(v) => { setChoice(v); setResult(undefined); }} />
      <Button variant="secondary" disabled={busy || choice === saved} onClick={save}>{busy ? t.saving : t.people.save}</Button>
      <div role="status">{result && <Notice tone="good">{t.profile.saved}</Notice>}</div>
      {result === false && <Notice tone="bad" alert>{t.saveError}</Notice>}
    </li>
  );
}
