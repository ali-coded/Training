import { LoadError } from "@/components/LoadError";
import { RequestForm } from "@/components/RequestForm";
import { listCourses } from "@/lib/db";
import { requireViewer } from "@/lib/viewer";

export default async function RequestPage() {
  await requireViewer("/");
  const courses = await listCourses();
  return courses ? <RequestForm courses={courses} /> : <LoadError />;
}
