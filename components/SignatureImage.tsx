import Image from "next/image";

export function SignatureImage({ label, name, src }: { label: string; name: string; src: string }) {
  return (
    <figure className="signature-image">
      <Image src={src} alt={`${label}: ${name}`} width={600} height={180} unoptimized />
      <figcaption>
        <span>{label}</span>
        <strong dir="auto">{name}</strong>
      </figcaption>
    </figure>
  );
}
