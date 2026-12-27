type Tone = "info" | "good" | "warn" | "bad";

export function Notice({ tone = "info", title, alert, children }: {
  tone?: Tone;
  title?: string;
  alert?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <div className={`notice notice-${tone}`} role={alert ? "alert" : undefined}>
      {title && <strong>{title}</strong>}
      {children && <div>{children}</div>}
    </div>
  );
}
