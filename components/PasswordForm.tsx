"use client";

import { unstable_isUnrecognizedActionError as isOldPage } from "next/navigation";
import { useState, useTransition } from "react";
import { changePassword } from "@/app/auth/actions";
import { checkNewPassword, type PasswordError } from "@/lib/auth";
import { Button } from "./Button";
import { TextField } from "./Field";
import { useLanguage } from "./LanguageProvider";
import { Notice } from "./Notice";

const EMPTY = { current: "", next: "", again: "" };

export function PasswordForm({ email }: { email: string }) {
  const { t } = useLanguage();
  const p = t.password;
  const [values, setValues] = useState(EMPTY);
  const [result, setResult] = useState<"saved" | PasswordError>();
  const [busy, start] = useTransition();

  function set(change: Partial<typeof EMPTY>) {
    setValues((old) => ({ ...old, ...change }));
    setResult(undefined);
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const problem = checkNewPassword(values.current, values.next) ?? (values.next === values.again ? null : "mismatch");
    if (problem) return setResult(problem);
    start(async () => {
      const error = await changePassword(values.current, values.next).catch((e: unknown) => (isOldPage(e) ? ("stale" as const) : ("failed" as const)));
      if (!error) setValues(EMPTY);
      setResult(error ?? "saved");
    });
  }

  const field = { type: "password", dir: "ltr", maxLength: 72 } as const;
  return (
    <form className="stack" onSubmit={submit} noValidate>
      {/* Tells password managers which account this is. */}
      <input type="email" name="username" autoComplete="username" value={email} readOnly hidden />
      <TextField {...field} label={p.current} name="current-password" autoComplete="current-password" value={values.current} onValue={(current) => set({ current })} />
      <TextField {...field} label={p.next} hint={t.auth.passwordHint} name="new-password" autoComplete="new-password" value={values.next} onValue={(next) => set({ next })} />
      <TextField {...field} label={p.again} name="new-password-again" autoComplete="new-password" value={values.again} onValue={(again) => set({ again })} />
      {result && result !== "saved" && <Notice tone="bad" alert>{p.errors[result]}</Notice>}
      <Button type="submit" disabled={busy}>{busy ? t.saving : p.save}</Button>
      <div role="status">{result === "saved" && <Notice tone="good">{p.saved}</Notice>}</div>
    </form>
  );
}
