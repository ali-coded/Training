"use client";

import type { Person } from "@/lib/types";
import { useLanguage } from "./LanguageProvider";
import { NameForm } from "./NameForm";
import { PageHeading } from "./PageHeading";
import { PersonLine } from "./PersonLine";
import { PhotoPicker } from "./PhotoPicker";
import { Section } from "./Section";

export function ProfileView({ viewer, manager }: { viewer: Person; manager?: Person }) {
  const { t } = useLanguage();
  return (
    <div className="page page-narrow">
      <PageHeading title={t.profile.title} intro={t.profile.intro} />
      <div className="sheet">
        <Section title={t.profile.photo} hint={t.profile.privacy}><PhotoPicker person={viewer} /></Section>
        <Section title={t.auth.name}><NameForm name={viewer.name} /></Section>
        <Section title={t.profile.manager} hint={t.profile.managerHint}>
          {manager ? <PersonLine person={manager} /> : <p>{t.profile.noManager}</p>}
        </Section>
      </div>
    </div>
  );
}
