import { LoadError } from "@/components/LoadError";
import { MyRequests } from "@/components/MyRequests";
import { listOwnRequests } from "@/lib/db";
import { requireViewer } from "@/lib/viewer";

export default async function MyRequestsPage() {
  const viewer = await requireViewer("/requests");
  const requests = await listOwnRequests(viewer.id);
  return requests ? <MyRequests requests={requests} /> : <LoadError />;
}
