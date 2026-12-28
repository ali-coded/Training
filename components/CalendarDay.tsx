"use client";

import { formatDay } from "@/lib/dates";
import { hijriMonthName, toHijri } from "@/lib/hijri";
import { useLanguage } from "./LanguageProvider";

export function CalendarDay({ day, isToday }: { day: string; isToday: boolean }) {
  const { t, lang } = useLanguage();
  const hijri = toHijri(day);
  const isNew = hijri.day === 1;
  const className = [isNew && "calendar-new", isToday && "calendar-today"].filter(Boolean).join(" ");
  return (
    <td className={className || undefined} aria-current={isToday ? "date" : undefined} title={formatDay(day, lang) + (isToday ? ` · ${t.calendar.today}` : "")}>
      <time dateTime={day}>
        <span className="calendar-day">{Number(day.slice(8))}</span>
        <span className="calendar-hijri">
          {hijri.day}
          {isNew && <span className="calendar-month"> {hijriMonthName(hijri.month, lang)}</span>}
        </span>
      </time>
    </td>
  );
}
