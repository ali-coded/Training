import Image from "next/image";
import logo from "@/public/csc-logo.png";

/** The Civil Service Commission logo, faint and centred on every page. Decoration only. */
export function Watermark() {
  return (
    <div className="watermark" aria-hidden="true">
      <Image src={logo} alt="" unoptimized loading="eager" />
    </div>
  );
}
