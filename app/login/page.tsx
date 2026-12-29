import { redirect } from "next/navigation";
import { AuthForm } from "@/components/AuthForm";
import { safeNext } from "@/lib/auth";
import { getViewer } from "@/lib/viewer";

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string | string[]; error?: string | string[] }> }) {
  const { next, error } = await searchParams;
  if (await getViewer()) redirect(safeNext(next));
  return <AuthForm key="login" mode="login" next={safeNext(next)} firstError={error === "link" ? "link" : undefined} />;
}
