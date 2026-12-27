import type { TrainingRequest } from "./types";

type Option = { id: string; ar: string; en: string };
type Course = Option & { days: number; fields: string[] };

export const departments: Option[] = [
  { id: "it", ar: "إدارة نظم المعلومات", en: "Information Systems" },
  { id: "hr", ar: "إدارة الموارد البشرية", en: "Human Resources" },
  { id: "finance", ar: "إدارة الشؤون المالية", en: "Finance" },
  { id: "service", ar: "إدارة خدمة الجمهور", en: "Public Service" },
  { id: "engineering", ar: "الإدارة الهندسية", en: "Engineering" },
];

export const specializations: Option[] = [
  { id: "computing", ar: "حاسوب وتقنية معلومات", en: "Computing and IT" },
  { id: "administration", ar: "إدارة وأعمال", en: "Administration and business" },
  { id: "accounting", ar: "محاسبة ومالية", en: "Accounting and finance" },
  { id: "engineering", ar: "هندسة", en: "Engineering" },
];

export const OTHER = "other";

export const courses: Course[] = [
  { id: "security", ar: "أساسيات الأمن السيبراني", en: "Cybersecurity fundamentals", days: 5, fields: ["computing", "engineering"] },
  { id: "data", ar: "تحليل البيانات", en: "Data analysis", days: 4, fields: ["computing", "accounting", "engineering"] },
  { id: "projects", ar: "إدارة المشاريع", en: "Project management", days: 5, fields: ["administration", "engineering", "computing"] },
  { id: "budget", ar: "إعداد الميزانيات", en: "Budget preparation", days: 3, fields: ["accounting", "administration"] },
  { id: "service", ar: "مهارات خدمة المراجعين", en: "Customer service skills", days: 2, fields: ["administration"] },
];

export const findOption = (list: Option[], id: string) => list.find((o) => o.id === id);

export type Match = "match" | "mismatch" | "unknown";

export function specializationMatch(request: TrainingRequest): Match {
  const course = courses.find((c) => c.id === request.course);
  if (!course) return "unknown";
  return course.fields.includes(request.specialization) ? "match" : "mismatch";
}
