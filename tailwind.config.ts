export default function SkillBar({ name, level }: { name: string; level: number }) {
  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between text-sm">
        <span className="font-medium">{name}</span>
        <span className="font-mono text-caption text-ash-400">{level}%</span>
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-ash-100 dark:bg-ash-800">
        <div
          className="h-full rounded-full bg-gradient-to-r from-parse to-brass transition-[width] duration-700 ease-out"
          style={{ width: `${level}%` }}
        />
      </div>
    </div>
  );
}
