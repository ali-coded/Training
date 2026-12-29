import { formatHijri } from "./hijri";
import type { Lang } from "./types";

/** Dates are stored as local calendar days: YYYY-MM-DD. */
export function toDay(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

/** The day in Kuwait, so the server and every browser agree. */
export const today = () => new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kuwait", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());

export function addDays(day: string, count: number): string {
  const [y, m, d] = day.split("-").map(Number);
  return toDay(new Date(y, m - 1, d + count));
}

/** Gregorian first, then the Hijri date in brackets. */
export const formatDay = (day: string, lang: Lang) => `${formatGregorian(day, lang)} (${formatHijri(day, lang)})`;

export function formatGregorian(day: string, lang: Lang): string {
  const [y, m, d] = day.split("-").map(Number);
  return new Intl.DateTimeFormat(lang === "ar" ? "ar-KW-u-nu-latn-ca-gregory" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(y, m - 1, d));
}
