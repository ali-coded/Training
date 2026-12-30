"use client";

import { useRef, useState, useTransition } from "react";
import { removePhoto, uploadPhoto } from "@/app/profile/actions";
import { shrinkPhoto } from "@/lib/photo";
import type { Person } from "@/lib/types";
import { Avatar } from "./Avatar";
import { Button } from "./Button";
import { useLanguage } from "./LanguageProvider";
import { Notice } from "./Notice";

export function PhotoPicker({ person }: { person: Person }) {
  const { t } = useLanguage();
  const input = useRef<HTMLInputElement>(null);
  const [error, setError] = useState<"badPhoto" | "saveError">();
  const [busy, start] = useTransition();

  function upload(file: File | undefined) {
    if (!file) return;
    setError(undefined);
    start(async () => {
      const photo = await shrinkPhoto(file);
      if (!photo) return setError("badPhoto");
      const form = new FormData();
      form.set("photo", photo, "photo.jpg");
      if (!(await uploadPhoto(form).catch(() => false))) setError("saveError");
    });
  }

  function remove() {
    setError(undefined);
    start(async () => {
      if (!(await removePhoto().catch(() => false))) setError("saveError");
    });
  }

  return (
    <div className="photo-picker field-wide">
      <Avatar person={person} large />
      <div className="photo-actions">
        <input
          ref={input} type="file" accept="image/*" hidden aria-label={t.profile.photo}
          onChange={(e) => { upload(e.target.files?.[0]); e.target.value = ""; }}
        />
        <div className="button-row">
          <Button variant="secondary" disabled={busy} onClick={() => input.current?.click()}>
            {busy ? t.saving : person.photo ? t.profile.change : t.profile.upload}
          </Button>
          {person.photo && <Button variant="quiet" disabled={busy} onClick={remove}>{t.profile.remove}</Button>}
        </div>
        <p className="field-hint">{t.profile.photoHint}</p>
      </div>
      {error && <Notice tone="bad" alert>{error === "badPhoto" ? t.profile.badPhoto : t.saveError}</Notice>}
    </div>
  );
}
