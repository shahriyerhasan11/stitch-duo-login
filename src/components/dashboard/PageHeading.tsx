interface Props {
  eyebrow?: string;
  titleEn: string;
  titleBn: string;
  subtitle?: string;
}

export function PageHeading({ eyebrow, titleEn, titleBn, subtitle }: Props) {
  return (
    <div className="mb-10 border-l-4 border-primary pl-5">
      {eyebrow && (
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
          {eyebrow}
        </p>
      )}
      <h1 className="font-serif text-4xl text-foreground sm:text-5xl">
        {titleEn} <span className="text-primary">/ {titleBn}</span>
      </h1>
      {subtitle && <p className="mt-3 text-base text-muted-foreground">{subtitle}</p>}
    </div>
  );
}
