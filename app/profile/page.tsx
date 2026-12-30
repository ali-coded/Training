import { ProfileView } from "@/components/ProfileView";
import { findManager } from "@/lib/profiles";
import { requireViewer } from "@/lib/viewer";

export default async function ProfilePage() {
  const viewer = await requireViewer("/profile");
  const found = await findManager(viewer.id);
  return <ProfileView viewer={viewer} manager={found?.manager} />;
}
