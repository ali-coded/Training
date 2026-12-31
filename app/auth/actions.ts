"use server";

import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { checkCredentials, checkNewPassword, cleanName, type AuthError, type AuthResult, type PasswordError } from "@/lib/auth";
import { supabase } from "@/lib/supabase";
import { getViewer } from "@/lib/viewer";

function explain(code: string | undefined): AuthError {
  switch (code) {
    case "invalid_credentials": return "wrong";
    case "email_not_confirmed": return "unconfirmed";
    case "email_address_invalid": case "email_address_not_authorized": case "validation_failed": return "email";
    case "weak_password": return "password";
    case "over_email_send_rate_limit": case "over_request_rate_limit": return "tooMany";
    default:
      console.error("Supabase: sign-in failed", code);
      return "failed";
  }
}

export async function signIn(rawEmail: string, rawPassword: string): Promise<AuthResult> {
  const email = String(rawEmail).trim();
  const password = String(rawPassword);
  const problem = checkCredentials(email, password, false);
  if (problem) return { error: problem };
  const { error } = await (await supabase()).auth.signInWithPassword({ email, password });
  if (error) return { error: explain(error.code) };
  revalidatePath("/", "layout");
  return { done: "in" };
}

export async function signUp(rawEmail: string, rawPassword: string, rawName: string): Promise<AuthResult> {
  const name = cleanName(rawName);
  if (!name) return { error: "name" };
  const email = String(rawEmail).trim();
  const password = String(rawPassword);
  const problem = checkCredentials(email, password, true);
  if (problem) return { error: problem };
  const origin = (await headers()).get("origin") ?? "http://localhost:3000";
  const { data, error } = await (await supabase()).auth.signUp({ email, password, options: { data: { full_name: name }, emailRedirectTo: `${origin}/auth/callback` } });
  if (error) return { error: explain(error.code) };
  if (!data.session) return { done: "check" };
  revalidatePath("/", "layout");
  return { done: "in" };
}

/** Null when the password was changed. */
export async function changePassword(rawCurrent: string, rawNext: string): Promise<PasswordError | null> {
  const viewer = await getViewer();
  if (!viewer) return "failed";
  const current = String(rawCurrent);
  const password = String(rawNext);
  const problem = checkNewPassword(current, password);
  if (problem) return problem;
  const { auth } = await supabase();
  // An open page is not proof enough: ask for the current password again.
  const check = await auth.signInWithPassword({ email: viewer.email, password: current });
  if (check.error) {
    const reason = explain(check.error.code);
    return reason === "wrong" || reason === "tooMany" ? reason : "failed";
  }
  const { error } = await auth.updateUser({ password });
  if (error) {
    if (error.code === "same_password") return "same";
    const reason = explain(error.code);
    return reason === "password" ? "short" : reason === "tooMany" ? reason : "failed";
  }
  // Anyone still signed in with the old password has to sign in again.
  const others = await auth.signOut({ scope: "others" });
  if (others.error) console.error("Supabase: sign out other devices failed", others.error.code);
  return null;
}

export async function signOut(): Promise<void> {
  await (await supabase()).auth.signOut({ scope: "local" });
  revalidatePath("/", "layout");
}
