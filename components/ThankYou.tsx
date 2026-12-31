"use client";

import { useLanguage } from "./LanguageProvider";

/** The closing greeting under the two choices on the start page. */
export function ThankYou() {
  const { t } = useLanguage();
  return (
    <div className="thank-you">
      <p>{t.start.thanks}</p>
      <p>{t.start.regards}</p>
    </div>
  );
}
