import type { ExperienceItem } from "@/lib/data";

export default function Timeline({ items }: { items: ExperienceItem[] }) {
  return (
    <ol className="relative space-y-10 border-l border-paper-border pl-8 dark:border-ink-border">
      {items.map((item) => (
        <li key={item.role} className="relative">
          <span
            className="absolute -left-[2.31rem] top-1.5 h-3 w-3 rounded-full border-2 border-paper bg-brass dark:border-ink"
            aria-hidden
          />
          <p className="eyebrow mb-1">{item.type} · {item.duration}</p>
          <h3 className="font-display text-h4 font-semibold">{item.role}</h3>
          <p className="mt-0.5 text-sm text-ash-500 dark:text-ash-400">{item.org}</p>

          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-ash-600 dark:text-ash-300">
            {item.responsibilities.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>

          {item.achievements.length > 0 && (
            <ul className="mt-3 space-y-1.5">
              {item.achievements.map((a) => (
                <li key={a} className="flex gap-2 text-sm text-ash-700 dark:text-ash-200">
                  <span className="text-sage" aria-hidden>▲</span>
                  <span>{a}</span>
                </li>
              ))}
            </ul>
          )}

          <ul className="mt-3 flex flex-wrap gap-2">
            {item.technologies.map((t) => (
              <li
                key={t}
                className="rounded-full bg-ash-100 px-3 py-1 font-mono text-caption text-ash-600 dark:bg-ash-800 dark:text-ash-300"
              >
                {t}
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}
