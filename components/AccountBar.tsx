"use client";

import { usePathname, useRouter } from "next/navigation";
import { useTransition } from "react";
import { signOut } from "@/app/auth/actions";
import { isTrainingSite, START, TRAINING_LOGIN } from "@/lib/site";
import type { Viewer } from "@/lib/types";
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
      <p>
        <bdi dir="ltr">{viewer.email}</bdi>
      </p>
      <Button variant="quiet" disabled={busy} onClick={leave}>{t.auth.signOut}</Button>
    </div>
  );
}
