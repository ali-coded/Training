import "server-only";
import { OTHER } from "./catalog";
import { today } from "./dates";
import { supabase } from "./supabase";
import type { Course, Decision, TrainingRequest } from "./types";
import type { DecisionInput, RequestInput } from "./validation";

type CourseRow = { id: number; name_ar: string; name_en: string; days: number; specializations: string[] };

type RequestRow = {
  id: number;
  submitted_on: string;
  employee_name: string;
  employee_email: string;
  civil_id: string;
  phone: string;
  job_category: string | null;
  department: string;
  specialization: string;
  custom_course: string | null;
  days: number;
  employee_signature: string;
  manager_name: string;
  manager_signature: string;
  decision: Decision["outcome"] | null;
  decided_on: string | null;
  officer_name: string | null;
  officer_signature: string | null;
  venue: string | null;
  start_date: string | null;
  end_date: string | null;
  rejection_reason: string | null;
  completed_on: string | null;
  courses: Pick<CourseRow, "name_ar" | "name_en" | "specializations"> | null;
};

const REQUEST_COLUMNS = "*, courses (name_ar, name_en, specializations)";

const toId = (id: number) => `TR-${id}`;
const fromId = (id: string) => (/^TR-\d{1,15}$/.test(id) ? Number(id.slice(3)) : null);

function toRequest(row: RequestRow): TrainingRequest {
  return {
    id: toId(row.id),
    submittedOn: row.submitted_on,
    name: row.employee_name,
    email: row.employee_email,
    civilId: row.civil_id,
    phone: row.phone,
    category: row.job_category ?? "",
    department: row.department,
    specialization: row.specialization,
    course: row.courses ? { ar: row.courses.name_ar, en: row.courses.name_en } : (row.custom_course ?? ""),
    courseFields: row.courses?.specializations ?? null,
    days: row.days,
    employeeSignature: row.employee_signature,
    manager: row.manager_name,
    managerSignature: row.manager_signature,
    decision: row.decision
      ? {
          outcome: row.decision,
          officer: row.officer_name ?? "",
          signature: row.officer_signature ?? "",
          decidedOn: row.decided_on ?? "",
          reason: row.rejection_reason ?? undefined,
          venue: row.venue ?? undefined,
          startDate: row.start_date ?? undefined,
          endDate: row.end_date ?? undefined,
        }
      : undefined,
    completedOn: row.completed_on ?? undefined,
  };
}

/** Logs the reason on the server only; error details can contain what a person typed. */
function failed(action: string, error: unknown): null {
  const { code, message } = error as { code?: string; message?: string };
  console.error(`Supabase: ${action} failed`, code || message);
  return null;
}

/** Every reader returns null when the database cannot be reached. */
export async function listCourses(): Promise<Course[] | null> {
  try {
    const { data, error } = await (await supabase()).from("courses").select("id, name_ar, name_en, days").eq("is_active", true).order("id");
    if (error) return failed("list courses", error);
    return (data as CourseRow[]).map((c) => ({ id: String(c.id), ar: c.name_ar, en: c.name_en, days: c.days }));
  } catch (error) {
    return failed("list courses", error);
  }
}

/** For the training department, newest first. */
export const listAllRequests = () => listRequests();

export const listOwnRequests = (userId: string) => listRequests(userId);

async function listRequests(userId?: string): Promise<TrainingRequest[] | null> {
  try {
    const query = (await supabase()).from("requests").select(REQUEST_COLUMNS);
    const { data, error } = await (userId ? query.eq("user_id", userId) : query).order("id", { ascending: false });
    if (error) return failed("list requests", error);
    return (data as RequestRow[]).map(toRequest);
  } catch (error) {
    return failed("list requests", error);
  }
}

/** Undefined when there is no such request. */
export async function findRequest(id: string): Promise<TrainingRequest | undefined | null> {
  const number = fromId(id);
  if (number === null) return undefined;
  try {
    const { data, error } = await (await supabase()).from("requests").select(REQUEST_COLUMNS).eq("id", number).maybeSingle();
    if (error) return failed("find request", error);
    return data ? toRequest(data as RequestRow) : undefined;
  } catch (error) {
    return failed("find request", error);
  }
}

export async function insertRequest(input: RequestInput): Promise<string | null> {
  const other = input.course === OTHER;
  try {
    const { data, error } = await (await supabase())
      .from("requests")
      .insert({
        employee_name: input.name,
        employee_email: input.email,
        civil_id: input.civilId,
        phone: input.phone,
        job_category: input.category,
        department: input.department,
        specialization: input.specialization,
        course_id: other ? null : Number(input.course),
        custom_course: other ? input.customCourse : null,
        days: Number(input.days),
        employee_signature: input.employeeSignature,
        manager_name: input.manager,
        manager_signature: input.managerSignature,
      })
      .select("id")
      .single();
    if (error) return failed("save request", error);
    return toId((data as { id: number }).id);
  } catch (error) {
    return failed("save request", error);
  }
}

/** Only a request that has no decision yet can be decided. The database adds the date. */
export async function saveDecision(id: string, outcome: Decision["outcome"], input: DecisionInput): Promise<boolean> {
  const number = fromId(id);
  if (number === null) return false;
  const signed = { decision: outcome, officer_name: input.officer, officer_signature: input.signature };
  const rest = {
    approved: { venue: input.venue, start_date: input.startDate, end_date: input.endDate },
    rejected: { rejection_reason: input.reason },
    full: {},
  }[outcome];
  try {
    const { data, error } = await (await supabase()).from("requests").update({ ...signed, ...rest }).eq("id", number).is("decision", null).select("id");
    if (error) return Boolean(failed("save decision", error));
    return data.length === 1;
  } catch (error) {
    return Boolean(failed("save decision", error));
  }
}

/** The certificate can only be sent by hand once the last day of the course has come. */
export async function saveCompletion(id: string): Promise<boolean> {
  const number = fromId(id);
  if (number === null) return false;
  const day = today();
  try {
    const { data, error } = await (await supabase())
      .from("requests")
      .update({ completed_on: day })
      .eq("id", number)
      .eq("decision", "approved")
      .is("completed_on", null)
      .lte("end_date", day)
      .select("id");
    if (error) return Boolean(failed("finish course", error));
    return data.length === 1;
  } catch (error) {
    return Boolean(failed("finish course", error));
  }
}
