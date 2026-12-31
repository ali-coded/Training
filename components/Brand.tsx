import Image from "next/image";
import Link from "next/link";
import { START } from "@/lib/site";
import emblem from "@/public/csc-emblem.png";

/** Emblem and organization name; leads back to the start page. The note names the department's own site. */
export function Brand({ name, note }: { name: string; note?: string }) {
  return (
    <Link className="brand" href={START}>
      <Image src={emblem} alt="" width={48} height={48} unoptimized loading="eager" />
      <span>
        {name}
        {note && <small>{note}</small>}
      </span>
    </Link>
  );
}
