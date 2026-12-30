import { ButtonLink } from "./Button";

type Props = { href: string; title: string; text: string; variant?: "primary" | "secondary" };

export function ChoiceCard({ href, title, text, variant }: Props) {
  return (
    <div className="sheet choice">
      <p>{text}</p>
      <ButtonLink href={href} variant={variant}>{title}</ButtonLink>
    </div>
  );
}
