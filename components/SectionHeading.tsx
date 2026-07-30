type SectionHeadingProps = {
  label: string;
  title: string;
  titleId?: string;
  description?: string;
  inverted?: boolean;
};

export function SectionHeading({ label, title, titleId, description, inverted = false }: SectionHeadingProps) {
  return (
    <header className={`section-heading ${inverted ? "is-inverted" : ""}`}>
      <div className="section-label">
        <span className="label-line" aria-hidden="true" />
        <span className="label-square" aria-hidden="true" />
        <span>{label}</span>
      </div>
      <h2 id={titleId}>{title}</h2>
      {description ? <p>{description}</p> : null}
    </header>
  );
}
