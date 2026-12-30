"use client";

import { useState, useTransition } from "react";
import { changeName } from "@/app/profile/actions";
import { cleanName, MAX_NAME } from "@/lib/auth";
import { Button } from "./Button";
import { TextField } from "./Field";
import { useLanguage } from "./LanguageProvider";
import { Notice } from "./Notice";

export function NameForm({ name }: { name: string }) {
  const { t } = useLanguage();
  const [value, setValue] = useState(name);
  const [result, setResult] = useState<"saved" | "failed" | "empty">();
  const [busy, start] = useTransition();

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!cleanName(value)) return setResult("empty");
    start(async () => setResult((await changeName(value).catch(() => false)) ? "saved" : "failed"));
  }

  return (
    <form className="stack" onSubmit={submit} noValidate>
      <TextField
        label={t.auth.name} name="name" autoComplete="name" dir="auto" maxLength={MAX_NAME} value={value}
        error={result === "empty" ? "required" : undefined} onValue={(v) => { setValue(v); setResult(undefined); }}
      />
      <Button type="submit" disabled={busy}>{busy ? t.saving : t.profile.saveName}</Button>
      <div role="status">{result === "saved" && <Notice tone="good">{t.profile.saved}</Notice>}</div>
      {result === "failed" && <Notice tone="bad" alert>{t.saveError}</Notice>}
    </form>
  );
}
