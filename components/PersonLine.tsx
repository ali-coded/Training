import type { Person } from "@/lib/types";

export function PersonLine({ person }: { person: Person }) {
  return (
    <div className="person-text">
      {person.name && <strong><bdi>{person.name}</bdi></strong>}
      <bdi className="request-email" dir="ltr">{person.email}</bdi>
    </div>
  );
}
