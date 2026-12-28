import saved from "./hijri-2027.json";
import type { Lang } from "./types";

export type HijriDay = { day: number; month: number; year: number };

const LAST_SAVED_DAY = "2027-12-31";
const names = new Map(saved.map((m) => [m.month, m]));
const utc = (day: string) => Date.parse(`${day}T00:00:00Z`);

const ummAlQura = new Intl.DateTimeFormat("en-u-ca-islamic-umalqura-nu-latn", { day: "numeric", month: "numeric", year: "numeric", timeZone: "UTC" });

/** 2027 comes from the saved Islamic Network data; other years use the browser's Umm al-Qura calendar. */
export function toHijri(day: string): HijriDay {
  const month = day <= LAST_SAVED_DAY ? saved.findLast((m) => m.start <= day) : undefined;
  if (month) return { day: (utc(day) - utc(month.start)) / 86_400_000 + 1, month: month.month, year: month.year };
  const parts = ummAlQura.formatToParts(utc(day));
  const read = (type: string) => parseInt(parts.find((p) => p.type === type)?.value ?? "", 10);
  return { day: read("day"), month: read("month"), year: read("year") };
}

export const hijriMonthName = (month: number, lang: Lang) => names.get(month)?.[lang] ?? "";

export const hijriEra = (lang: Lang) => (lang === "ar" ? "هـ" : "AH");

export function formatHijri(day: string, lang: Lang): string {
  const h = toHijri(day);
  return `${h.day} ${hijriMonthName(h.month, lang)} ${h.year} ${hijriEra(lang)}`;
}
