export type ErrorKey =
  | "required"
  | "civilId"
  | "phone"
  | "days"
  | "pledge"
  | "signature"
  | "startInPast"
  | "endBeforeStart"
  | "checks";

export type Errors<K extends string> = Partial<Record<K, ErrorKey>>;

/** Accepts Arabic-Indic digits and drops everything that is not a digit. */
export function digitsOnly(value: string, max: number): string {
  return value
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660))
    .replace(/\D/g, "")
    .slice(0, max);
}

export const isCivilId = (value: string) => /^\d{12}$/.test(value);
export const isPhone = (value: string) => /^\d{8}$/.test(value);
export const isDays = (value: string) => Number(value) >= 1 && Number(value) <= 365;
