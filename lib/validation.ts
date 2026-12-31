import { isEmail } from "./auth";
import { OTHER } from "./catalog";
import { today } from "./dates";
import type { CheckId, Decision } from "./types";

export type ErrorKey =
  | "required"
  | "email"
  | "civilId"
  | "phone"
  | "days"
  | "pledge"
  | "signature"
  | "startInPast"
  | "endBeforeStart"
  | "checks";

export type Errors<K extends string> = Partial<Record<K, ErrorKey>>;
export const hasErrors = (errors: object) => Object.keys(errors).length > 0;

/** Accepts Arabic-Indic digits and drops everything that is not a digit. */
export function digitsOnly(value: string, max: number): string {
  return value
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660))
    .replace(/\D/g, "")
    .slice(0, max);
}

const isCivilId = (value: string) => /^\d{12}$/.test(value);
const isPhone = (value: string) => /^\d{8}$/.test(value);
const isDays = (value: string) => /^\d+$/.test(value) && Number(value) >= 1 && Number(value) <= 365;
const isDay = (value: string) => /^\d{4}-\d{2}-\d{2}$/.test(value);
/** Signatures are small PNG drawings made by the signature pad. */
const isSignature = (value: string) => value.length < 200_000 && /^data:image\/png;base64,[A-Za-z0-9+/=]+$/.test(value);

/** What the request form sends. */
export const emptyRequest = {
  name: "",
  email: "",
  civilId: "",
  phone: "",
  category: "",
  department: "",
  specialization: "",
  /** Course id, or "other" together with customCourse. */
  course: "",
  customCourse: "",
  days: "",
  pledge: false,
  employeeSignature: "",
  manager: "",
  managerSignature: "",
};
export type RequestInput = typeof emptyRequest;

/** What the training department's form sends. */
export const emptyDecision = {
  specialization: false,
  forms: false,
  signatures: false,
  venue: "",
  startDate: "",
  endDate: "",
  reason: "",
  officer: "",
  signature: "",
};
export type DecisionInput = typeof emptyDecision;

export const checkIds: CheckId[] = ["specialization", "forms", "signatures"];

export function validateRequest(v: RequestInput): Errors<keyof RequestInput> {
  const errors: Errors<keyof RequestInput> = {};
  for (const key of ["name", "category", "department", "specialization", "course", "manager"] as const) {
    if (!v[key].trim()) errors[key] = "required";
  }
  if (!isEmail(v.email.trim())) errors.email = "email";
  if (!isCivilId(v.civilId)) errors.civilId = "civilId";
  if (!isPhone(v.phone)) errors.phone = "phone";
  if (v.course === OTHER && !v.customCourse.trim()) errors.customCourse = "required";
  if (!isDays(v.days)) errors.days = "days";
  if (!v.pledge) errors.pledge = "pledge";
  if (!isSignature(v.employeeSignature)) errors.employeeSignature = "signature";
  if (!isSignature(v.managerSignature)) errors.managerSignature = "signature";
  return errors;
}

export function validateDecision(v: DecisionInput, outcome: Decision["outcome"]): Errors<keyof DecisionInput> {
  const errors: Errors<keyof DecisionInput> = {};
  if (outcome === "approved") {
    for (const id of checkIds) if (!v[id]) errors[id] = "checks";
    if (!v.venue.trim()) errors.venue = "required";
    if (!isDay(v.startDate)) errors.startDate = "required";
    else if (v.startDate < today()) errors.startDate = "startInPast";
    if (!isDay(v.endDate)) errors.endDate = "required";
    else if (v.endDate < v.startDate) errors.endDate = "endBeforeStart";
  } else if (outcome === "rejected" && !v.reason.trim()) {
    errors.reason = "required";
  }
  if (!v.officer.trim()) errors.officer = "required";
  if (!isSignature(v.signature)) errors.signature = "signature";
  return errors;
}

/** Browsers can send anything to the server: keep only the known fields, in the expected type and length. */
function clean<T extends Record<string, string | boolean>>(empty: T, raw: unknown): T {
  const source = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  const entries = Object.entries(empty).map(([key, fallback]) => {
    const value = source[key];
    if (typeof fallback === "boolean") return [key, value === true];
    if (typeof value !== "string") return [key, ""];
    if (/signature$/i.test(key)) return [key, value];
    return [key, value.trim().slice(0, key === "reason" ? 300 : 100)];
  });
  return Object.fromEntries(entries) as T;
}

export const cleanRequest = (raw: unknown) => clean(emptyRequest, raw);
export const cleanDecision = (raw: unknown) => clean(emptyDecision, raw);
