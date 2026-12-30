import "server-only";
import { supabase } from "./supabase";
import type { Person, PersonWithManager } from "./types";

// Access rules in Supabase: a photo opens only for its owner and their manager; only training staff choose managers.

const BUCKET = "profile-photos";
const COLUMNS = "user_id, email, full_name, photo_path";
type ProfileRow = { user_id: string; email: string; full_name: string | null; photo_path: string | null };

export const toPerson = (row: ProfileRow): Person => ({
  id: row.user_id,
  email: row.email,
  name: row.full_name ?? "",
  photo: row.photo_path ? `/photo/${row.photo_path}` : undefined,
});

/** Runs one database step; logs the reason on the server and returns null when it fails. */
async function attempt<T>(action: string, run: (client: Awaited<ReturnType<typeof supabase>>) => Promise<T>): Promise<T | null> {
  try {
    return await run(await supabase());
  } catch (error) {
    const { code, message } = error as { code?: string; message?: string };
    console.error(`Supabase: ${action} failed`, code || message);
    return null;
  }
}

export const readProfile = (id: string) =>
  attempt("read profile", async (client) => {
    const { data } = await client.from("profiles").select(COLUMNS).eq("user_id", id).maybeSingle().throwOnError();
    return data ? toPerson(data as ProfileRow) : null;
  });

export const hasTeam = (id: string) =>
  attempt("read team size", async (client) => {
    const { data } = await client.from("employee_managers").select("employee_id").eq("manager_id", id).limit(1).throwOnError();
    return data.length > 0;
  });

/** Undefined when nobody has been chosen yet. */
export const findManager = (id: string) =>
  attempt("read manager", async (client): Promise<{ manager?: Person }> => {
    const { data } = await client.from("employee_managers").select("manager_id").eq("employee_id", id).maybeSingle().throwOnError();
    if (!data) return {};
    const found = await client.from("profiles").select(COLUMNS).eq("user_id", data.manager_id).maybeSingle().throwOnError();
    return { manager: found.data ? toPerson(found.data as ProfileRow) : undefined };
  });

export const listTeam = (id: string) =>
  attempt("list team", async (client) => {
    const links = await client.from("employee_managers").select("employee_id").eq("manager_id", id).throwOnError();
    const { data } = await client.from("profiles").select(COLUMNS).in("user_id", links.data.map((l) => l.employee_id)).order("full_name").throwOnError();
    return (data as ProfileRow[]).map(toPerson);
  });

/** For the training department. Photos are left out: only the owner and their manager may see them. */
export const listPeople = () =>
  attempt("list people", async (client) => {
    const [people, links] = await Promise.all([
      client.from("profiles").select(COLUMNS).order("email").throwOnError(),
      client.from("employee_managers").select("employee_id, manager_id").throwOnError(),
    ]);
    const managerOf = new Map(links.data.map((l) => [l.employee_id, l.manager_id as string]));
    return (people.data as ProfileRow[]).map((row): PersonWithManager => ({ ...toPerson(row), photo: undefined, managerId: managerOf.get(row.user_id) }));
  });

export async function saveManager(employeeId: string, managerId: string | null): Promise<boolean> {
  return Boolean(await attempt("save manager", async (client) => {
    const table = client.from("employee_managers");
    if (!managerId) {
      await table.delete().eq("employee_id", employeeId).throwOnError();
      return true;
    }
    const changed = await table.update({ manager_id: managerId }).eq("employee_id", employeeId).select("employee_id").throwOnError();
    if (changed.data.length === 0) await client.from("employee_managers").insert({ employee_id: employeeId, manager_id: managerId }).throwOnError();
    return true;
  }));
}

export async function saveName(id: string, name: string): Promise<boolean> {
  return Boolean(await attempt("save name", async (client) => {
    const { data } = await client.from("profiles").update({ full_name: name }).eq("user_id", id).select("user_id").throwOnError();
    return data.length === 1;
  }));
}

/** Replaces the photo, or removes it when there is no new one. */
export async function savePhoto(id: string, photo: Blob | null): Promise<boolean> {
  return Boolean(await attempt("save photo", async (client) => {
    const files = client.storage.from(BUCKET);
    const path = photo && `${id}/${crypto.randomUUID()}.jpg`;
    if (photo && path) {
      const { error } = await files.upload(path, photo, { contentType: "image/jpeg", cacheControl: "0" });
      if (error) throw error;
    }
    const { data, error } = await client.from("profiles").update({ photo_path: path }).eq("user_id", id).select("user_id");
    if (error || data.length !== 1) {
      if (path) await files.remove([path]);
      throw error ?? new Error("no profile");
    }
    // Clear every older picture, including any left behind by an earlier failure.
    const { data: stored } = await files.list(id);
    const old = (stored ?? []).map((f) => `${id}/${f.name}`).filter((p) => p !== path);
    if (old.length > 0) {
      const removed = await files.remove(old);
      if (removed.error) console.error("Supabase: remove old photo failed", removed.error.message);
    }
    return true;
  }));
}

/** Null when there is no such photo, or when this person may not see it. */
export async function openPhoto(path: string): Promise<Blob | null> {
  try {
    // Always ask storage itself, never a saved copy, so a removed photo or a changed manager counts at once.
    const options = { cacheNonce: crypto.randomUUID() };
    return (await (await supabase()).storage.from(BUCKET).download(path, options, { cache: "no-store" })).data;
  } catch {
    return null;
  }
}
