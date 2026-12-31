"use client";

import type { CourseProgress, Person } from "@/lib/types";
import { useLanguage } from "./LanguageProvider";
import { MyCourses } from "./MyCourses";
import { NameForm } from "./NameForm";
import { Notice } from "./Notice";
import { PageHeading } from "./PageHeading";
import { PasswordForm } from "./PasswordForm";
import { PersonLine } from "./PersonLine";
import { PhotoPicker } from "./PhotoPicker";
import { Section } from "./Section";

export function ProfileView({ viewer, manager, courses }: { viewer: Person; manager?: Person; courses?: CourseProgress[] }) {
  const { t } = useLanguage();
  return (
    <div className="page page-narrow">
      <PageHeading title={t.profile.title} intro={t.profile.intro} />
      <div className="sheet">
        <Section title={t.auth.email}><p><bdi className="account-email" dir="ltr">{viewer.email}</bdi></p></Section>
        <Section title={t.profile.courses} hint={t.profile.coursesHint}>
          {courses ? <MyCourses courses={courses} /> : <Notice tone="bad">{t.loadError}</Notice>}
        </Section>
        <Section title={t.profile.photo} hint={t.profile.privacy}><PhotoPicker person={viewer} /></Section>
        <Section title={t.auth.name}><NameForm name={viewer.name} /></Section>
        <Section title={t.password.title} hint={t.password.hint}><PasswordForm email={viewer.email} /></Section>
        <Section title={t.profile.manager} hint={t.profile.managerHint}>
          {manager ? <PersonLine person={manager} /> : <p>{t.profile.noManager}</p>}
        </Section>
      </div>
    </div>
  );
}
