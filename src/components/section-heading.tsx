type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className="mb-10 max-w-3xl space-y-4">
      <p className="text-sm uppercase tracking-[0.28em] text-neutral-500">
        {eyebrow}
      </p>
      <h2 className="font-serif text-4xl tracking-tight text-balance text-neutral-950 md:text-5xl">
        {title}
      </h2>
      <p className="max-w-2xl text-lg leading-8 text-neutral-600">
        {description}
      </p>
    </div>
  );
}
