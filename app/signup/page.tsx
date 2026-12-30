import { redirect } from "next/navigation";
import { AuthForm } from "@/components/AuthForm";
import { EMPLOYEE_HOME } from "@/lib/site";
import { getViewer } from "@/lib/viewer";

export default async function SignUpPage() {
  if (await getViewer()) redirect(EMPLOYEE_HOME);
  return <AuthForm key="signup" mode="signup" next={EMPLOYEE_HOME} />;
}
