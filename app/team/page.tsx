import { LoadError } from "@/components/LoadError";
import { TeamView } from "@/components/TeamView";
import { listTeam } from "@/lib/profiles";
import { requireViewer } from "@/lib/viewer";

export default async function TeamPage() {
  const viewer = await requireViewer("/team");
  const team = await listTeam(viewer.id);
  return team ? <TeamView team={team} /> : <LoadError />;
}
