export default function Stat({
  value,
  suffix,
  label,
}: {
  value: string;
  suffix: string;
  label: string;
}) {
  return (
    <div>
      <p className="font-display text-3xl font-semibold text-ink dark:text-paper md:text-4xl">
        {value}
        <span className="text-brass">{suffix}</span>
      </p>
      <p className="mt-1 text-sm text-ash-500 dark:text-ash-400">{label}</p>
    </div>
  );
}
