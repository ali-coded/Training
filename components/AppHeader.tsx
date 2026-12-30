"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { isTrainingSite, TRAINING_HOME } from "@/lib/site";
import type { Viewer } from "@/lib/types";
import { useLanguage } from "./LanguageProvider";
import { LanguageToggle } from "./LanguageToggle";

export function AppHeader({ viewer }: { viewer: Viewer | null }) {
  const { t } = useLanguage();
  const path = usePathname();
  const calendar = { href: "/calendar", label: t.nav.calendar };
  const training = isTrainingSite(path);
  const employeeLinks = viewer
    ? [{ href: "/", label: t.nav.request }, { href: "/requests", label: t.nav.mine }, calendar]
    : [{ href: "/login", label: t.auth.signIn }, { href: "/signup", label: t.auth.signUp }, calendar];
  const trainingLinks = viewer?.isTraining ? [{ href: TRAINING_HOME, label: t.nav.review }] : [];
  const links = training ? trainingLinks : employeeLinks;
  return (
    <header className="app-header">
      <a className="skip-link" href="#main">{t.skip}</a>
      <div className="app-header-inner">
        <span className="brand">{training ? t.trainingSiteName : t.siteName}</span>
        {links.length > 0 && (
          <nav aria-label={t.nav.label}>
            {links.map((link) => (
              <Link key={link.href} href={link.href} aria-current={path === link.href ? "page" : undefined}>
                {link.label}
              </Link>
            ))}
          </nav>
        )}
        <LanguageToggle />
      </div>
    </header>
  );
}
