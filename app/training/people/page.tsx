import { redirect } from "next/navigation";
import { LoadError } from "@/components/LoadError";
import { ManagersView } from "@/components/ManagersView";
import { NoAccess } from "@/components/NoAccess";
import { listPeople } from "@/lib/profiles";
import { TRAINING_LOGIN } from "@/lib/site";
import { getViewer } from "@/lib/viewer";

export default async function PeoplePage() {
  const viewer = (await getViewer()) ?? redirect(TRAINING_LOGIN);
  if (!viewer.isTraining) return <NoAccess />;
  const people = await listPeople();
  return people ? <ManagersView people={people} /> : <LoadError />;
}
