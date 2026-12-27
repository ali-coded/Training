export type Detail = { label: string; value: string; numeric?: boolean };

export function DetailList({ items }: { items: Detail[] }) {
  return (
    <dl className="details">
      {items.map((item) => (
        <div key={item.label}>
          <dt>{item.label}</dt>
          <dd>{item.numeric ? <bdi dir="ltr">{item.value}</bdi> : <bdi>{item.value}</bdi>}</dd>
        </div>
      ))}
    </dl>
  );
}
