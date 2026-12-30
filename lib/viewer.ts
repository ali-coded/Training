import "server-only";
import { redirect } from "next/navigation";
import { cache } from "react";
import { hasTeam, readProfile } from "./profiles";
import { supabase } from "./supabase";
import type { Viewer } from "./types";

/** The signed-in person, or null. Read once per page. */
export const getViewer = cache(async (): Promise<Viewer | null> => {
  try {
    const client = await supabase();
    const { data } = await client.auth.getClaims();
    if (!data) return null;
    const { sub: id, email } = data.claims;
    const [staff, profile, team] = await Promise.all([
      client.from("training_staff").select("user_id").eq("user_id", id).maybeSingle(),
      readProfile(id),
      hasTeam(id),
    ]);
    if (staff.error) console.error("Supabase: read role failed", staff.error.code);
    return { id, email: email ?? "", name: profile?.name ?? "", photo: profile?.photo, isTraining: Boolean(staff.data), hasTeam: Boolean(team) };
  } catch (error) {
    // Next.js uses thrown signals to mark a page as dynamic; let those through.
    if (error && typeof error === "object" && "digest" in error) throw error;
    console.error("Supabase: read session failed", (error as Error).message);
    return null;
  }
});

/** Sends visitors to the sign-in page and brings them back afterwards. */
export async function requireViewer(path: string): Promise<Viewer> {
  return (await getViewer()) ?? redirect(`/login?next=${encodeURIComponent(path)}`);
}
