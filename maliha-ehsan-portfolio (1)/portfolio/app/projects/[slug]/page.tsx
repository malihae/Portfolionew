import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Container from "@/components/Container";
import { projects } from "@/lib/data";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const project = projects.find((p) => p.slug === params.slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.tagline,
  };
}

export default function ProjectDetailPage({ params }: { params: { slug: string } }) {
  const project = projects.find((p) => p.slug === params.slug);
  if (!project) notFound();

  return (
    <Container className="py-20">
      <Link href="/projects" className="text-sm font-semibold text-brass-dark hover:underline">
        ← All projects
      </Link>

      <p className="eyebrow mb-4 mt-8">{project.category} · {project.year}</p>
      <h1 className="max-w-3xl font-display text-h1 font-semibold tracking-tight">
        {project.title}
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-ash-600 dark:text-ash-300">{project.tagline}</p>

      <div className="mt-6 flex flex-wrap gap-3">
        {project.githubUrl && (
          <a
            href={project.githubUrl}
            className="rounded-md border border-ash-300 px-5 py-2.5 text-sm font-semibold hover:border-brass hover:text-brass-dark dark:border-ash-600"
          >
            View on GitHub
          </a>
        )}
        {project.demoUrl && (
          <a
            href={project.demoUrl}
            className="rounded-md bg-ink px-5 py-2.5 text-sm font-semibold text-paper hover:bg-ash-800 dark:bg-brass dark:text-ink"
          >
            Live demo
          </a>
        )}
      </div>

      {/* [Insert large project hero screenshot/GIF — full width, 16:9, rounded-xl] */}
      <div className="mt-10 flex aspect-video items-center justify-center rounded-xl border border-dashed border-ash-300 text-sm text-ash-400 dark:border-ash-600">
        Hero screenshot / demo capture
      </div>

      <div className="mt-16 grid gap-14 md:grid-cols-[1fr_1.4fr]">
        <aside className="space-y-8">
          <div>
            <h3 className="eyebrow mb-3">Stack</h3>
            <ul className="flex flex-wrap gap-2">
              {project.stack.map((s) => (
                <li
                  key={s}
                  className="rounded-full bg-ash-100 px-3 py-1 font-mono text-caption text-ash-600 dark:bg-ash-800 dark:text-ash-300"
                >
                  {s}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="eyebrow mb-3">Architecture</h3>
            <ol className="space-y-2 text-sm text-ash-600 dark:text-ash-300">
              {project.architecture.map((a, i) => (
                <li key={a} className="flex gap-2">
                  <span className="font-mono text-brass-dark">{String(i + 1).padStart(2, "0")}</span>
                  <span>{a}</span>
                </li>
              ))}
            </ol>
          </div>
        </aside>

        <div className="space-y-10">
          <Section title="Overview" text={project.overview} />
          <Section title="The problem" text={project.problem} />
          <Section title="The solution" text={project.solution} />
          <div>
            <h2 className="font-display text-h4 font-semibold">Key features</h2>
            <ul className="mt-3 space-y-2 text-ash-600 dark:text-ash-300">
              {project.features.map((f) => (
                <li key={f} className="flex gap-2 text-sm">
                  <span className="text-sage">▲</span>
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>
          <Section title="Challenges" text={project.challenges} />
          <Section title="Lessons learned" text={project.lessons} />
          <Section title="Impact" text={project.impact} />
          <Section title="Future improvements" text={project.future} />
        </div>
      </div>
    </Container>
  );
}

function Section({ title, text }: { title: string; text: string }) {
  return (
    <div>
      <h2 className="font-display text-h4 font-semibold">{title}</h2>
      <p className="mt-3 text-ash-600 dark:text-ash-300">{text}</p>
    </div>
  );
}
