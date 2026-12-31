export type Lang = "ar" | "en";

/** Course names are bilingual; anything a person types is a plain string. */
export type Text = string | { ar: string; en: string };

export type Status = "pending" | "approved" | "rejected" | "full" | "completed";

export type CheckId = "specialization" | "forms" | "signatures";

export type Decision = {
  /** "full": the course has no places left. */
  outcome: "approved" | "rejected" | "full";
  officer: string;
  signature: string;
  decidedOn: string;
  reason?: string;
  venue?: string;
  startDate?: string;
  endDate?: string;
};

export type TrainingRequest = {
  id: string;
  submittedOn: string;
  name: string;
  /** Typed by the person in the request form; not verified. */
  email: string;
  civilId: string;
  phone: string;
  /** Job category; empty in requests sent before the field existed. */
  category: string;
  department: string;
  specialization: string;
  course: Text;
  /** Specializations that suit the course; null when the course was typed by hand. */
  courseFields: string[] | null;
  days: number;
  employeeSignature: string;
  manager: string;
  managerSignature: string;
  decision?: Decision;
  completedOn?: string;
};

/** The name is empty until the person writes one. The photo address opens only for the person and their manager. */
export type Person = { id: string; email: string; name: string; photo?: string };

export type PersonWithManager = Person & { managerId?: string };

export type Viewer = Person & { isTraining: boolean; hasTeam: boolean };

export type Course = { id: string; ar: string; en: string; days: number };

/** One line in the "my courses" list of the personal account. */
export type CourseProgress = Pick<TrainingRequest, "id" | "course" | "submittedOn"> & {
  status: Status;
  startDate?: string;
  endDate?: string;
};
