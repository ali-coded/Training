"use client";

import { EMPLOYEE_HOME, TRAINING_HOME } from "@/lib/site";
import { ChoiceCard } from "./ChoiceCard";
import { useLanguage } from "./LanguageProvider";
import { PageHeading } from "./PageHeading";
import { ThankYou } from "./ThankYou";

/** The first screen: applicants and the training department each pick their own site. */
export function StartPage() {
  const { t } = useLanguage();
  return (
    <div className="page page-narrow">
      <PageHeading title={t.start.title} intro={t.start.intro} />
      <div className="choices">
        <ChoiceCard href={EMPLOYEE_HOME} title={t.start.applicant} text={t.start.applicantText} />
        <ChoiceCard href={TRAINING_HOME} title={t.start.training} text={t.start.trainingText} variant="secondary" />
      </div>
      <ThankYou />
    </div>
  );
}
