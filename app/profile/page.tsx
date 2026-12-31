import { ProfileView } from "@/components/ProfileView";
import { listOwnRequests } from "@/lib/db";
import { findManager } from "@/lib/profiles";
import { statusOf } from "@/lib/status";
import { requireViewer } from "@/lib/viewer";

export default async function ProfilePage() {
  const viewer = await requireViewer("/profile");
  const [found, requests] = await Promise.all([findManager(viewer.id), listOwnRequests(viewer.id)]);
  // Only what the list shows: signatures and civil IDs stay out of this page.
  const courses = requests?.map((r) => ({
    id: r.id,
    course: r.course,
    submittedOn: r.submittedOn,
    status: statusOf(r),
    startDate: r.decision?.startDate,
    endDate: r.decision?.endDate,
  }));
  return <ProfileView viewer={viewer} manager={found?.manager} courses={courses} />;
}
