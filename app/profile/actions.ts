"use server";

import { revalidatePath } from "next/cache";
import { cleanName } from "@/lib/auth";
import { MAX_PHOTO_BYTES } from "@/lib/photo";
import { saveManager, saveName, savePhoto } from "@/lib/profiles";
import { getViewer } from "@/lib/viewer";

const isId = (value: unknown): value is string => typeof value === "string" && /^[0-9a-f-]{36}$/.test(value);

function finish(saved: boolean): boolean {
  if (saved) revalidatePath("/", "layout");
  return saved;
}

export async function changeName(raw: string): Promise<boolean> {
  const viewer = await getViewer();
  const name = cleanName(raw);
  return viewer && name ? finish(await saveName(viewer.id, name)) : false;
}

export async function uploadPhoto(form: FormData): Promise<boolean> {
  const viewer = await getViewer();
  const photo = form.get("photo");
  if (!viewer || !(photo instanceof Blob) || photo.size > MAX_PHOTO_BYTES) return false;
  const start = new Uint8Array(await photo.slice(0, 3).arrayBuffer());
  if (start[0] !== 0xff || start[1] !== 0xd8 || start[2] !== 0xff) return false; // Not a JPEG.
  return finish(await savePhoto(viewer.id, photo));
}

export async function removePhoto(): Promise<boolean> {
  const viewer = await getViewer();
  return viewer ? finish(await savePhoto(viewer.id, null)) : false;
}

export async function chooseManager(employeeId: string, managerId: string | null): Promise<boolean> {
  const viewer = await getViewer();
  if (!viewer?.isTraining || !isId(employeeId) || (managerId !== null && !isId(managerId)) || employeeId === managerId) return false;
  return finish(await saveManager(employeeId, managerId));
}
