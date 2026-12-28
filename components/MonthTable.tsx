"use client";

import { CalendarDay } from "./CalendarDay";
import { useLanguage } from "./LanguageProvider";

/** One Gregorian month, with weeks starting on Sunday. */
export function MonthTable({ days, caption, today }: { days: string[]; caption: string; today: string | null }) {
  const { lang } = useLanguage();
  const lead = new Date(`${days[0]}T00:00:00Z`).getUTCDay();
  const cells: (string | null)[] = [...Array<null>(lead).fill(null), ...days];
  while (cells.length % 7) cells.push(null);
  const weeks = Array.from({ length: cells.length / 7 }, (_, i) => cells.slice(i * 7, i * 7 + 7));
  // 3 January 2027 is a Sunday.
  const weekdays = Array.from({ length: 7 }, (_, i) => new Date(Date.UTC(2027, 0, 3 + i)));
  const name = (date: Date, weekday: "long" | "short") => new Intl.DateTimeFormat(lang, { weekday, timeZone: "UTC" }).format(date);
  return (
    <table className="calendar" aria-label={caption}>
      <thead>
        <tr>
          {weekdays.map((d) => <th key={d.getTime()} scope="col" abbr={name(d, "long")}>{lang === "ar" ? name(d, "long").replace(/^ال/, "") : name(d, "short")}</th>)}
        </tr>
      </thead>
      <tbody>
        {weeks.map((week, w) => (
          <tr key={w}>
            {week.map((day, i) => (day ? <CalendarDay key={day} day={day} isToday={day === today} /> : <td key={i} />))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
