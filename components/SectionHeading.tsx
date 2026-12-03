export function SectionHeading({
  id,
  eyebrow,
  title,
  center = false,
  className = "",
}: {
  id?: string;
  eyebrow?: string;
  title: string;
  center?: boolean;
  className?: string;
}) {
  if (center) {
    return (
      <h2
        id={id}
        className={`flex items-center justify-center gap-4 text-center font-serif text-2xl font-black text-navy sm:text-3xl ${className}`}
      >
        <span className="tricolor-line hidden sm:inline-block" aria-hidden="true" />
        {title}
        <span className="tricolor-line hidden sm:inline-block" aria-hidden="true" />
      </h2>
    );
  }
  return (
    <div className={className}>
      {eyebrow && (
        <p className="flex items-center gap-3 text-sm font-bold uppercase tracking-wide text-maroon">
          {eyebrow} <span className="tricolor-line" aria-hidden="true" />
        </p>
      )}
      <h2 id={id} className="mt-2 font-serif text-2xl font-black leading-snug text-navy sm:text-3xl">
        {title}
      </h2>
    </div>
  );
}
