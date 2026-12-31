import { EMPLOYEE_HOME } from "./site";

export type AuthError = "name" | "email" | "password" | "wrong" | "unconfirmed" | "tooMany" | "link" | "stale" | "failed";

/** "in": signed in. "check": a confirmation email is on its way. */
export type AuthResult = { done: "in" | "check" } | { error: AuthError };

export const MIN_PASSWORD = 8;

export const MAX_NAME = 80;

export const cleanName = (value: unknown) => String(value ?? "").trim().slice(0, MAX_NAME).trim();

export const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

export function checkCredentials(email: string, password: string, isNew: boolean): AuthError | null {
  if (!isEmail(email)) return "email";
  if (password.length < (isNew ? MIN_PASSWORD : 1)) return "password";
  return null;
}

export type PasswordError = "current" | "wrong" | "short" | "same" | "mismatch" | "tooMany" | "stale" | "failed";

export function checkNewPassword(current: string, next: string): PasswordError | null {
  if (!current) return "current";
  if (next.length < MIN_PASSWORD) return "short";
  return next === current ? "same" : null;
}

/** Only pages of this site may follow a sign-in. */
export const safeNext = (value: unknown) => (typeof value === "string" && /^\/(?!\/)[A-Za-z0-9/-]*$/.test(value) ? value : EMPLOYEE_HOME);
