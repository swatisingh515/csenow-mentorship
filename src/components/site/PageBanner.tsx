export function PageBanner({
  chip,
  title,
  subtitle,
}: {
  chip: string;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="pbanner">
      <div className="wrap" style={{ position: "relative" }}>
        <div className="chip chip-dk" style={{ marginBottom: ".82rem" }}>
          {chip}
        </div>
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>
    </div>
  );
}
