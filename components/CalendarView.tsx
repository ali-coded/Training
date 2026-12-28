"use client";

import { useState, useSyncExternalStore } from "react";
import { addDays, today } from "@/lib/dates";
import { hijriEra, hijriMonthName, toHijri } from "@/lib/hijri";
import type { Lang } from "@/lib/types";
import { Button } from "./Button";
import { SelectField } from "./Field";
import { useLanguage } from "./LanguageProvider";
import { MonthTable } from "./MonthTable";
import { PageHeading } from "./PageHeading";

const YEAR = 2027;

function daysOf(month: number): string[] {
  const first = `${YEAR}-${String(month + 1).padStart(2, "0")}-01`;
  const count = new Date(Date.UTC(YEAR, month + 1, 0)).getUTCDate();
  return Array.from({ length: count }, (_, i) => addDays(first, i));
}

const monthName = (month: number, lang: Lang) =>
  new Intl.DateTimeFormat(lang === "ar" ? "ar-KW" : "en-GB", { month: "long", timeZone: "UTC" }).format(Date.UTC(YEAR, month, 1));

/** For example: Rajab – Sha'ban 1448 AH, or both years when the Hijri year changes. */
function hijriSpan(days: string[], lang: Lang): string {
  const months = days.map(toHijri).filter((h, i, all) => i === 0 || h.month !== all[i - 1].month);
  return months
    .map((h, i) => hijriMonthName(h.month, lang) + (h.year !== months[i + 1]?.year ? ` ${h.year} ${hijriEra(lang)}` : ""))
    .join(" – ");
}

const never = () => () => {};

export function CalendarView() {
  const { t, lang } = useLanguage();
  const c = t.calendar;
  // The server does not know the visitor's day, so it is filled in by the browser.
  const now = useSyncExternalStore<string | null>(never, today, () => null);
  const [chosen, setChosen] = useState<number | null>(null);
  const month = chosen ?? (now?.startsWith(`${YEAR}-`) ? Number(now.slice(5, 7)) - 1 : 0);
  const days = daysOf(month);
  const title = `${monthName(month, lang)} ${YEAR}`;
  const options = Array.from({ length: 12 }, (_, i) => ({ id: String(i), label: `${i + 1} – ${monthName(i, lang)}` }));

  return (
    <div className="page page-narrow">
      <PageHeading title={c.title} intro={c.intro} />
      <section className="sheet">
        <div className="calendar-bar">
          <Button variant="secondary" disabled={month === 0} onClick={() => setChosen(month - 1)}>{c.previous}</Button>
          <SelectField label={c.month} value={String(month)} options={options} onValue={(id) => setChosen(Number(id))} />
          <Button variant="secondary" disabled={month === 11} onClick={() => setChosen(month + 1)}>{c.next}</Button>
        </div>
        <div className="calendar-title" aria-live="polite">
          <h2>{title}</h2>
          <p>{hijriSpan(days, lang)}</p>
        </div>
        <MonthTable days={days} caption={title} today={now} />
        <div className="calendar-legend muted">
          <p><span className="calendar-key calendar-new" aria-hidden="true" />{c.newMonth}</p>
          <p>{c.note}</p>
          <p><a href="https://islamic.network/api/" target="_blank" rel="noreferrer">{c.source}</a></p>
        </div>
      </section>
    </div>
  );
}
