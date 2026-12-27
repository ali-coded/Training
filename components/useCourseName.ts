"use client";

import { courses, findOption } from "@/lib/catalog";
import type { TrainingRequest } from "@/lib/types";
import { useLanguage } from "./LanguageProvider";

/** The course title in the current language, including courses typed by hand. */
export function useCourseName() {
  const { lang } = useLanguage();
  return (request: TrainingRequest) => findOption(courses, request.course)?.[lang] ?? request.customCourse ?? "";
}
