import { redirect } from "next/navigation";
import { AuthForm } from "@/components/AuthForm";
import { TRAINING_HOME } from "@/lib/site";
import { getViewer } from "@/lib/viewer";

export default async function TrainingLoginPage() {
  if (await getViewer()) redirect(TRAINING_HOME);
  return <AuthForm key="training" mode="training" next={TRAINING_HOME} />;
}
