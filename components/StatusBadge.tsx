"use client";

import type { Status } from "@/lib/types";
import { useLanguage } from "./LanguageProvider";

export function StatusBadge({ status }: { status: Status }) {
  const { t } = useLanguage();
  return <span className={`badge badge-${status}`}>{t.status[status]}</span>;
}
