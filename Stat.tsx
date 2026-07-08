export default function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="max-w-2xl">
      <p className="eyebrow mb-3">{eyebrow}</p>
      <h2 className="font-display text-h2 font-semibold tracking-tight">{title}</h2>
      {description && (
        <p className="mt-4 text-ash-600 dark:text-ash-300">{description}</p>
      )}
    </div>
  );
}
