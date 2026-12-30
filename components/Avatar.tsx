"use client";

import Image from "next/image";
import { useState } from "react";
import type { Person } from "@/lib/types";
import emblem from "@/public/csc-emblem.png";

/** Round photo, or the Civil Service Commission emblem when there is no photo. */
export function Avatar({ person, large }: { person: Person; large?: boolean }) {
  const [broken, setBroken] = useState<string>();
  const photo = person.photo !== broken ? person.photo : undefined;
  return (
    <span className={large ? "avatar avatar-large" : "avatar"} aria-hidden="true">
      {/* Unoptimized: private photos must not go through the shared image cache. */}
      <Image key={photo} src={photo ?? emblem} alt="" width={96} height={96} unoptimized loading="eager" onError={() => setBroken(photo)} />
    </span>
  );
}
