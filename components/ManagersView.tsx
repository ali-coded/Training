"use client";

import type { PersonWithManager } from "@/lib/types";
import { useLanguage } from "./LanguageProvider";
import { ManagerRow } from "./ManagerRow";
import { PageHeading } from "./PageHeading";

export function ManagersView({ people }: { people: PersonWithManager[] }) {
  const { t } = useLanguage();
  return (
    <div className="page page-narrow">
      <PageHeading title={t.people.title} intro={t.people.intro} />
      {people.length < 2 && <p className="empty">{t.people.alone}</p>}
      <ul className="team">
        {people.map((person) => <ManagerRow key={person.id} person={person} people={people} />)}
      </ul>
    </div>
  );
}
