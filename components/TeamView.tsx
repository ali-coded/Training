"use client";

import type { Person } from "@/lib/types";
import { Avatar } from "./Avatar";
import { useLanguage } from "./LanguageProvider";
import { PageHeading } from "./PageHeading";
import { PersonLine } from "./PersonLine";

export function TeamView({ team }: { team: Person[] }) {
  const { t } = useLanguage();
  return (
    <div className="page page-narrow">
      <PageHeading title={t.team.title} intro={t.team.intro} />
      {team.length === 0 ? <p className="empty">{t.team.empty}</p> : (
        <ul className="team">
          {team.map((person) => (
            <li key={person.id} className="sheet person">
              <Avatar person={person} large />
              <PersonLine person={person} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
