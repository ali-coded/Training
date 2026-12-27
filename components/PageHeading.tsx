export function PageHeading({ title, intro }: { title: string; intro: string }) {
  return (
    <div className="page-heading">
      <h1>{title}</h1>
      <p>{intro}</p>
    </div>
  );
}
