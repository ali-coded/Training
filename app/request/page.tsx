import { LoadError } from "@/components/LoadError";
import { RequestForm } from "@/components/RequestForm";
import { listCourses } from "@/lib/db";
import { EMPLOYEE_HOME } from "@/lib/site";
import { requireViewer } from "@/lib/viewer";

export default async function RequestPage() {
  await requireViewer(EMPLOYEE_HOME);
  const courses = await listCourses();
  return courses ? <RequestForm courses={courses} /> : <LoadError />;
}
