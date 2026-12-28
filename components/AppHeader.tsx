"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "./LanguageProvider";
import { LanguageToggle } from "./LanguageToggle";

export function AppHeader() {
  const { t } = useLanguage();
  const path = usePathname();
  const links = [
    { href: "/", label: t.nav.request },
    { href: "/training", label: t.nav.training },
    { href: "/requests", label: t.nav.mine },
    { href: "/calendar", label: t.nav.calendar },
  ];
  return (
    <header className="app-header">
      <a className="skip-link" href="#main">{t.skip}</a>
      <div className="app-header-inner">
        <span className="brand">{t.siteName}</span>
        <nav aria-label={t.nav.label}>
          {links.map((link) => (
            <Link key={link.href} href={link.href} aria-current={path === link.href ? "page" : undefined}>
              {link.label}
            </Link>
          ))}
        </nav>
        <LanguageToggle />
      </div>
    </header>
  );
}
