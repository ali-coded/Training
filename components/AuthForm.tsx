"use client";

import Link from "next/link";
import { unstable_isUnrecognizedActionError as isOldPage, useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { signIn, signUp } from "@/app/auth/actions";
import { checkCredentials, cleanName, MAX_NAME, type AuthError } from "@/lib/auth";
import { Button } from "./Button";
import { TextField } from "./Field";
import { useLanguage } from "./LanguageProvider";
import { Notice } from "./Notice";
import { PageHeading } from "./PageHeading";

export function AuthForm({ mode, next, firstError }: { mode: "login" | "signup" | "training"; next: string; firstError?: AuthError }) {
  const { t } = useLanguage();
  const a = t.auth;
  const isNew = mode === "signup";
  const isTraining = mode === "training";
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<AuthError | undefined>(firstError);
  const [checkEmail, setCheckEmail] = useState(false);
  const [busy, start] = useTransition();

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const problem = isNew && !cleanName(name) ? "name" : checkCredentials(email.trim(), password, isNew);
    if (problem) return setError(problem);
    start(async () => {
      const result = await (isNew ? signUp(email, password, name) : signIn(email, password)).catch((e: unknown) => ({
        // The site was updated after this page was opened, so the server no longer knows this form.
        error: isOldPage(e) ? ("stale" as const) : ("failed" as const),
      }));
      if ("error" in result) return setError(result.error);
      setError(undefined);
      setPassword("");
      if (result.done === "check") setCheckEmail(true);
      else router.replace(next);
    });
  }

  if (checkEmail) {
    return (
      <div className="page page-form">
        <div className="sheet sent" role="status">
          <h1>{a.checkTitle}</h1>
          <p>{a.checkText} <strong><bdi dir="ltr">{email.trim()}</bdi></strong></p>
          <p className="muted">{a.checkHint}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page page-form">
      <PageHeading title={isNew ? a.signUpTitle : a.signInTitle} intro={isNew ? a.signUpIntro : isTraining ? a.trainingIntro : a.signInIntro} />
      <form className="sheet auth-form" onSubmit={submit} noValidate>
        {error && <Notice tone="bad" alert>{a.errors[error]}</Notice>}
        {isNew && <TextField label={a.name} name="name" dir="auto" autoComplete="name" maxLength={MAX_NAME} value={name} onValue={setName} />}
        <TextField label={a.email} type="email" name="email" dir="ltr" autoComplete="email" maxLength={200} value={email} onValue={setEmail} />
        <TextField label={a.password} hint={isNew ? a.passwordHint : undefined} type="password" name="password" dir="ltr" autoComplete={isNew ? "new-password" : "current-password"} maxLength={72} value={password} onValue={setPassword} />
        <Button type="submit" disabled={busy}>{busy ? a.wait : isNew ? a.signUp : a.signIn}</Button>
        {!isTraining && (
          <p>
            {isNew ? a.haveAccount : a.noAccount} <Link href={isNew ? "/login" : "/signup"}>{isNew ? a.signIn : a.signUp}</Link>
          </p>
        )}
      </form>
    </div>
  );
}
