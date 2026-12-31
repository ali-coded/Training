import type { TrainingRequest } from "./types";

type Option = { id: string; ar: string; en: string };

export const departments: Option[] = [
  { id: "it", ar: "إدارة نظم المعلومات", en: "Information Systems" },
  { id: "hr", ar: "إدارة الموارد البشرية", en: "Human Resources" },
  { id: "finance", ar: "إدارة الشؤون المالية", en: "Finance" },
  { id: "service", ar: "إدارة خدمة الجمهور", en: "Public Service" },
  { id: "engineering", ar: "الإدارة الهندسية", en: "Engineering" },
];

/** Job categories. The training department reviews each one separately. */
export const categories: Option[] = [
  { id: "senior", ar: "عليا", en: "Senior" },
  { id: "middle", ar: "وسطى", en: "Middle" },
  { id: "supervisory", ar: "إشرافية", en: "Supervisory" },
  { id: "specialist", ar: "تخصصية", en: "Specialist" },
  { id: "development", ar: "كوادر تطوير", en: "Development cadres" },
];

export const specializations: Option[] = [
  { id: "computing", ar: "حاسوب وتقنية معلومات", en: "Computing and IT" },
  { id: "administration", ar: "إدارة وأعمال", en: "Administration and business" },
  { id: "accounting", ar: "محاسبة ومالية", en: "Accounting and finance" },
  { id: "engineering", ar: "هندسة", en: "Engineering" },
];

/** Chosen when the course is not in the courses table. */
export const OTHER = "other";

export const findOption = (list: Option[], id: string) => list.find((o) => o.id === id);

export type Match = "match" | "mismatch" | "unknown";

export function specializationMatch(request: TrainingRequest): Match {
  if (!request.courseFields) return "unknown";
  return request.courseFields.includes(request.specialization) ? "match" : "mismatch";
}
