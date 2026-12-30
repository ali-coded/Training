import { redirect } from "next/navigation";
import { LoadError } from "@/components/LoadError";
import { NoAccess } from "@/components/NoAccess";
import { TrainingDesk } from "@/components/TrainingDesk";
import { listAllRequests } from "@/lib/db";
import { TRAINING_LOGIN } from "@/lib/site";
import { getViewer } from "@/lib/viewer";

export default async function TrainingPage() {
  const viewer = (await getViewer()) ?? redirect(TRAINING_LOGIN);
  if (!viewer.isTraining) return <NoAccess />;
  const requests = await listAllRequests();
  return requests ? <TrainingDesk requests={requests} /> : <LoadError />;
}
