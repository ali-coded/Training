"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { EMPLOYEE_HOME, isTrainingSite, START, TRAINING_HOME } from "@/lib/site";
import type { Viewer } from "@/lib/types";
import { Brand } from "./Brand";
import { useLanguage } from "./LanguageProvider";
import { LanguageToggle } from "./LanguageToggle";

export function AppHeader({ viewer }: { viewer: Viewer | null }) {
  const { t } = useLanguage();
  const path = usePathname();
  const calendar = { href: "/calendar", label: t.nav.calendar };
  const training = isTrainingSite(path);
  const employeeLinks = viewer
    ? [{ href: EMPLOYEE_HOME, label: t.nav.request }, { href: "/requests", label: t.nav.mine }, ...(viewer.hasTeam ? [{ href: "/team", label: t.nav.team }] : []), calendar]
    : [{ href: "/login", label: t.auth.signIn }, { href: "/signup", label: t.auth.signUp }, calendar];
  const trainingLinks = viewer?.isTraining ? [{ href: TRAINING_HOME, label: t.nav.review }, { href: "/training/people", label: t.nav.people }] : [];
  const links = path === START ? [] : training ? trainingLinks : employeeLinks;
  return (
    <header className="app-header">
      <a className="skip-link" href="#main">{t.skip}</a>
      <div className="app-header-inner">
        <Brand name={t.organization} note={training ? t.trainingSiteName : undefined} />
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
