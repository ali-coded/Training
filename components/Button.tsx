import Link from "next/link";

type Variant = "primary" | "secondary" | "danger" | "quiet";

export function Button({ variant = "primary", type = "button", ...rest }: { variant?: Variant } & React.ComponentProps<"button">) {
  return <button type={type} className={`button button-${variant}`} {...rest} />;
}

export function ButtonLink({ variant = "primary", ...rest }: { variant?: Variant } & React.ComponentProps<typeof Link>) {
  return <Link className={`button button-${variant}`} {...rest} />;
}
