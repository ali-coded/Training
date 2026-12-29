import { LoadError } from "@/components/LoadError";
import { NoAccess } from "@/components/NoAccess";
import { TrainingDesk } from "@/components/TrainingDesk";
import { listAllRequests } from "@/lib/db";
import { requireViewer } from "@/lib/viewer";

export default async function TrainingPage() {
  const viewer = await requireViewer("/training");
  if (!viewer.isTraining) return <NoAccess />;
  const requests = await listAllRequests();
  return requests ? <TrainingDesk requests={requests} /> : <LoadError />;
}
