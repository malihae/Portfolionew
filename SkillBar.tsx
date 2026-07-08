import Link from "next/link";
import type { Project } from "@/lib/data";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group block rounded-lg border border-paper-border bg-paper-soft p-6 shadow-low transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-raised dark:border-ink-border dark:bg-ink-soft"
    >
      {/* [Insert project hero screenshot — 16:9, rounded-md, object-cover] */}
      <div className="mb-5 flex aspect-video items-center justify-center rounded-md border border-dashed border-ash-300 text-xs text-ash-400 dark:border-ash-600">
        Project preview
      </div>

      <p className="eyebrow mb-2">{project.category} · {project.year}</p>
      <h3 className="font-display text-h4 font-semibold group-hover:text-brass-dark">
        {project.title}
      </h3>
      <p className="mt-2 text-sm text-ash-600 dark:text-ash-300">{project.tagline}</p>

      <ul className="mt-4 flex flex-wrap gap-2">
        {project.stack.slice(0, 4).map((s) => (
          <li
            key={s}
            className="rounded-full bg-ash-100 px-3 py-1 font-mono text-caption text-ash-600 dark:bg-ash-800 dark:text-ash-300"
          >
            {s}
          </li>
        ))}
      </ul>
    </Link>
  );
}
