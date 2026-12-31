"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useTransition } from "react";
import { signOut } from "@/app/auth/actions";
import { isTrainingSite, START, TRAINING_LOGIN } from "@/lib/site";
import type { Viewer } from "@/lib/types";
import { Avatar } from "./Avatar";
import { Button } from "./Button";
import { useLanguage } from "./LanguageProvider";

export function AccountBar({ viewer }: { viewer: Viewer }) {
  const { t } = useLanguage();
  const router = useRouter();
  const path = usePathname();
  const [busy, start] = useTransition();
  const leave = () => start(async () => {
    await signOut().catch(() => undefined);
    router.replace(path === START ? START : isTrainingSite(path) ? TRAINING_LOGIN : "/login");
  });
  return (
    <div className="account-bar no-print">
      <Link className="account-link" href="/profile" aria-label={viewer.name ? `${t.profile.title}: ${viewer.name}` : t.profile.title}>
        <Avatar person={viewer} />
        <span className="person-text">
          <span>{t.profile.title}</span>
          {viewer.name && <bdi className="request-id">{viewer.name}</bdi>}
        </span>
      </Link>
      <Button variant="quiet" disabled={busy} onClick={leave}>{t.auth.signOut}</Button>
    </div>
  );
}
