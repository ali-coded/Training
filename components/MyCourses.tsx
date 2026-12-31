"use client";

import { formatDay } from "@/lib/dates";
import type { CourseProgress } from "@/lib/types";
import { ButtonLink } from "./Button";
import { useLanguage } from "./LanguageProvider";
import { StatusBadge } from "./StatusBadge";

/** The person's courses in short, each with its status. The full details stay on the requests page. */
export function MyCourses({ courses }: { courses: CourseProgress[] }) {
  const { t, tx, lang } = useLanguage();
  if (courses.length === 0) {
    return (
      <div className="stack">
        <p>{t.profile.noCourses}</p>
        <ButtonLink href="/request">{t.nav.request}</ButtonLink>
      </div>
    );
  }
  return (
    <div className="stack">
      <ul className="course-list">
        {courses.map((c) => (
          <li key={c.id}>
            <div className="course-line">
              <strong>{tx(c.course)}</strong>
              <StatusBadge status={c.status} />
            </div>
            <span className="request-id">
              {c.startDate && c.endDate ? t.dateRange(formatDay(c.startDate, lang), formatDay(c.endDate, lang)) : `${t.training.submittedOn}: ${formatDay(c.submittedOn, lang)}`}
            </span>
            <span className="request-id"><bdi>{c.id}</bdi></span>
            {c.status === "completed" && <ButtonLink variant="secondary" href={`/certificate/${c.id}`}>{t.mine.certificate}</ButtonLink>}
          </li>
        ))}
      </ul>
      <ButtonLink href="/requests">{t.profile.followCourses}</ButtonLink>
    </div>
  );
}
