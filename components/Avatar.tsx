"use client";

import { useState } from "react";
import type { Person } from "@/lib/types";

/** Round photo, or the first letter of the name when there is no photo. */
export function Avatar({ person, large }: { person: Person; large?: boolean }) {
  const [broken, setBroken] = useState<string>();
  const letter = Array.from(person.name || person.email)[0]?.toLocaleUpperCase() ?? "?";
  return (
    <span className={large ? "avatar avatar-large" : "avatar"} aria-hidden="true">
      {person.photo && person.photo !== broken ? (
        // eslint-disable-next-line @next/next/no-img-element -- private photo, must not go through the shared image cache
        <img src={person.photo} alt="" onError={() => setBroken(person.photo)} />
      ) : letter}
    </span>
  );
}
