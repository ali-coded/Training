import { redirect } from "next/navigation";
import { AuthForm } from "@/components/AuthForm";
import { getViewer } from "@/lib/viewer";

export default async function SignUpPage() {
  if (await getViewer()) redirect("/");
  return <AuthForm key="signup" mode="signup" next="/" />;
}
