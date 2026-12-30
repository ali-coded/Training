import { openPhoto } from "@/lib/profiles";

/** Photos have no public address: each one is read as the signed-in person, so the access rules apply every time. */
export async function GET(_: Request, { params }: { params: Promise<{ id: string; file: string }> }) {
  const { id, file } = await params;
  const known = /^[0-9a-f-]{36}$/.test(id) && /^[0-9a-f-]{36}\.jpg$/.test(file);
  const photo = known ? await openPhoto(`${id}/${file}`) : null;
  const headers = { "Cache-Control": "private, no-store", "X-Content-Type-Options": "nosniff" };
  if (!photo) return new Response(null, { status: 404, headers });
  return new Response(photo, { headers: { ...headers, "Content-Type": "image/jpeg" } });
}
