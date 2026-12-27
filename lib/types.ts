export type Lang = "ar" | "en";

/** Sample data is bilingual; anything a person types is a plain string. */
export type Text = string | { ar: string; en: string };

export type Status = "pending" | "approved" | "rejected" | "completed";

export type CheckId = "specialization" | "forms" | "signatures";

export type Decision = {
  outcome: "approved" | "rejected";
  officer: Text;
  signature: string;
  decidedOn: string;
  reason?: Text;
  venue?: Text;
  startDate?: string;
  endDate?: string;
};

export type TrainingRequest = {
  id: string;
  submittedOn: string;
  name: Text;
  civilId: string;
  phone: string;
  department: string;
  specialization: string;
  /** Catalogue id, or "other" together with customCourse. */
  course: string;
  customCourse?: string;
  days: number;
  employeeSignature: string;
  manager: Text;
  managerSignature: string;
  decision?: Decision;
  completedOn?: string;
};

export type NewRequest = Omit<TrainingRequest, "id" | "submittedOn" | "decision" | "completedOn">;
